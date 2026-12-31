import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';

/**
 * Comentários do mockup em revisão pelo cliente. Só acrescenta linhas; sem ligação a nenhuma outra tabela.
 * kind: "log" (uma ação da revisão, em JSON) ou "try" (tentativa de código, para travar abusos).
 */
@ObjectType({description:'Comentários do mockup em revisão pelo cliente. Só acrescenta linhas; sem ligação a nenhuma outra tabela.\nkind: "log" (uma ação da revisão, em JSON) ou "try" (tentativa de código, para travar abusos).'})
export class MockupReviewEntry {

    @Field(() => ID, {nullable:false})
    id!: bigint;

    @Field(() => String, {nullable:false})
    kind!: string;

    @Field(() => String, {nullable:false})
    line!: string;

    @Field(() => Date, {nullable:false})
    created_at!: Date;
}
