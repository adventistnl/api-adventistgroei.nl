import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { MockupReviewEntryCreateInput } from './mockup-review-entry-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneMockupReviewEntryArgs {

    @Field(() => MockupReviewEntryCreateInput, {nullable:false})
    @Type(() => MockupReviewEntryCreateInput)
    data!: MockupReviewEntryCreateInput;
}
