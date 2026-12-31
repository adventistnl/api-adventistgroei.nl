import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { MockupReviewEntryUpdateInput } from './mockup-review-entry-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { MockupReviewEntryWhereUniqueInput } from './mockup-review-entry-where-unique.input';

@ArgsType()
export class UpdateOneMockupReviewEntryArgs {

    @Field(() => MockupReviewEntryUpdateInput, {nullable:false})
    @Type(() => MockupReviewEntryUpdateInput)
    data!: MockupReviewEntryUpdateInput;

    @Field(() => MockupReviewEntryWhereUniqueInput, {nullable:false})
    @Type(() => MockupReviewEntryWhereUniqueInput)
    where!: Prisma.AtLeast<MockupReviewEntryWhereUniqueInput, 'id'>;
}
