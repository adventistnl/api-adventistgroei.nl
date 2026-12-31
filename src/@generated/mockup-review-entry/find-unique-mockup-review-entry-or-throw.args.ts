import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { MockupReviewEntryWhereUniqueInput } from './mockup-review-entry-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueMockupReviewEntryOrThrowArgs {

    @Field(() => MockupReviewEntryWhereUniqueInput, {nullable:false})
    @Type(() => MockupReviewEntryWhereUniqueInput)
    where!: Prisma.AtLeast<MockupReviewEntryWhereUniqueInput, 'id'>;
}
