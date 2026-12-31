import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  Post,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { SkipThrottle } from '@nestjs/throttler';
import { createPublicKey, verify } from 'crypto';
import { PrismaService } from '../services/prisma.service';

/**
 * Guarda os comentários do mockup que o cliente está a rever.
 * Só o servidor do mockup fala com esta rota: cada pedido vem assinado (Ed25519). A chave privada está no
 * Vercel do mockup; a pública pode estar aqui. Não lê nem altera mais nenhuma tabela.
 */
const PUBLIC_KEY = createPublicKey({
  key: Buffer.from('MCowBQYDK2VwAyEAXK8bEVvtRZOOQawF45CzjheZr9HBoaKnciY7CcJWca4=', 'base64'),
  format: 'der',
  type: 'spki',
});
const MAX_AGE_MS = 2 * 60 * 1000;
const MAX_LINE = 20000;
const TRY_WINDOW_MS = 15 * 60 * 1000;

type Command = { time: number; op: 'read' | 'add' | 'try'; line?: string };

@Controller('mockup-review')
@SkipThrottle()
export class MockupReviewController {
  constructor(private readonly prisma: PrismaService) {}

  @Post()
  @HttpCode(200)
  async run(@Body() body: { payload?: unknown; sign?: unknown }) {
    const cmd = this.open(body);
    try {
      if (cmd.op === 'read') return { lines: await this.lines() };
      const line = cmd.line as string;
      if (cmd.op === 'add') {
        await this.prisma.mockupReviewEntry.create({ data: { kind: 'log', line } });
        return { ok: true };
      }
      const since = new Date(Date.now() - TRY_WINDOW_MS);
      await this.prisma.mockupReviewEntry.deleteMany({ where: { kind: 'try', created_at: { lt: since } } });
      await this.prisma.mockupReviewEntry.create({ data: { kind: 'try', line } });
      return { count: await this.prisma.mockupReviewEntry.count({ where: { kind: 'try', line } }) };
    } catch {
      throw new ServiceUnavailableException('Mockup review storage unavailable');
    }
  }

  private async lines(): Promise<string[]> {
    const rows = await this.prisma.mockupReviewEntry.findMany({
      where: { kind: 'log' },
      orderBy: { id: 'asc' },
      select: { line: true },
    });
    return rows.map((row) => row.line);
  }

  private open(body?: { payload?: unknown; sign?: unknown }): Command {
    const { payload, sign } = body ?? {};
    if (typeof payload !== 'string' || typeof sign !== 'string') throw new UnauthorizedException();
    if (!verify(null, Buffer.from(payload), PUBLIC_KEY, Buffer.from(sign, 'base64'))) throw new UnauthorizedException();
    const cmd = JSON.parse(payload) as Command;
    if (!(Math.abs(Date.now() - cmd.time) < MAX_AGE_MS)) throw new UnauthorizedException();
    if (!['read', 'add', 'try'].includes(cmd.op)) throw new BadRequestException();
    if (cmd.op !== 'read' && (typeof cmd.line !== 'string' || !cmd.line || cmd.line.length > MAX_LINE)) {
      throw new BadRequestException();
    }
    return cmd;
  }
}
