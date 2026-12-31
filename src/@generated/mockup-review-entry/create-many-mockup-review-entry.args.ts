import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { MockupReviewEntryCreateManyInput } from './mockup-review-entry-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyMockupReviewEntryArgs {

    @Field(() => [MockupReviewEntryCreateManyInput], {nullable:false})
    @Type(() => MockupReviewEntryCreateManyInput)
    data!: Array<MockupReviewEntryCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
