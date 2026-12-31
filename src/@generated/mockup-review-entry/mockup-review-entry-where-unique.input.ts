import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { MockupReviewEntryWhereInput } from './mockup-review-entry-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class MockupReviewEntryWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: bigint | number;

    @Field(() => [MockupReviewEntryWhereInput], {nullable:true})
    AND?: Array<MockupReviewEntryWhereInput>;

    @Field(() => [MockupReviewEntryWhereInput], {nullable:true})
    OR?: Array<MockupReviewEntryWhereInput>;

    @Field(() => [MockupReviewEntryWhereInput], {nullable:true})
    NOT?: Array<MockupReviewEntryWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    kind?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    line?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    created_at?: DateTimeFilter;
}
