import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { MockupReviewEntryUpdateManyMutationInput } from './mockup-review-entry-update-many-mutation.input';
import { Type } from 'class-transformer';
import { MockupReviewEntryWhereInput } from './mockup-review-entry-where.input';
import { Int } from '@nestjs/graphql';

@ArgsType()
export class UpdateManyMockupReviewEntryArgs {

    @Field(() => MockupReviewEntryUpdateManyMutationInput, {nullable:false})
    @Type(() => MockupReviewEntryUpdateManyMutationInput)
    data!: MockupReviewEntryUpdateManyMutationInput;

    @Field(() => MockupReviewEntryWhereInput, {nullable:true})
    @Type(() => MockupReviewEntryWhereInput)
    where?: MockupReviewEntryWhereInput;

    @Field(() => Int, {nullable:true})
    limit?: number;
}
