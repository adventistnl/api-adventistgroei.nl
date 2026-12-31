import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { MockupReviewEntryWhereUniqueInput } from './mockup-review-entry-where-unique.input';
import { Type } from 'class-transformer';
import { MockupReviewEntryCreateInput } from './mockup-review-entry-create.input';
import { MockupReviewEntryUpdateInput } from './mockup-review-entry-update.input';

@ArgsType()
export class UpsertOneMockupReviewEntryArgs {

    @Field(() => MockupReviewEntryWhereUniqueInput, {nullable:false})
    @Type(() => MockupReviewEntryWhereUniqueInput)
    where!: Prisma.AtLeast<MockupReviewEntryWhereUniqueInput, 'id'>;

    @Field(() => MockupReviewEntryCreateInput, {nullable:false})
    @Type(() => MockupReviewEntryCreateInput)
    create!: MockupReviewEntryCreateInput;

    @Field(() => MockupReviewEntryUpdateInput, {nullable:false})
    @Type(() => MockupReviewEntryUpdateInput)
    update!: MockupReviewEntryUpdateInput;
}
