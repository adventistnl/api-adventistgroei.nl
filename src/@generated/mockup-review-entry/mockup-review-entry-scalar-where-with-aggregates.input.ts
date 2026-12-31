import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BigIntWithAggregatesFilter } from '../prisma/big-int-with-aggregates-filter.input';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class MockupReviewEntryScalarWhereWithAggregatesInput {

    @Field(() => [MockupReviewEntryScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<MockupReviewEntryScalarWhereWithAggregatesInput>;

    @Field(() => [MockupReviewEntryScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<MockupReviewEntryScalarWhereWithAggregatesInput>;

    @Field(() => [MockupReviewEntryScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<MockupReviewEntryScalarWhereWithAggregatesInput>;

    @Field(() => BigIntWithAggregatesFilter, {nullable:true})
    id?: BigIntWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    kind?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    line?: StringWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    created_at?: DateTimeWithAggregatesFilter;
}
