import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { MockupReviewEntryWhereInput } from './mockup-review-entry-where.input';
import { Type } from 'class-transformer';
import { Int } from '@nestjs/graphql';

@ArgsType()
export class DeleteManyMockupReviewEntryArgs {

    @Field(() => MockupReviewEntryWhereInput, {nullable:true})
    @Type(() => MockupReviewEntryWhereInput)
    where?: MockupReviewEntryWhereInput;

    @Field(() => Int, {nullable:true})
    limit?: number;
}
