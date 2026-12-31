import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { MockupReviewEntryWhereInput } from './mockup-review-entry-where.input';
import { Type } from 'class-transformer';
import { MockupReviewEntryOrderByWithAggregationInput } from './mockup-review-entry-order-by-with-aggregation.input';
import { MockupReviewEntryScalarFieldEnum } from './mockup-review-entry-scalar-field.enum';
import { MockupReviewEntryScalarWhereWithAggregatesInput } from './mockup-review-entry-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { MockupReviewEntryCountAggregateInput } from './mockup-review-entry-count-aggregate.input';
import { MockupReviewEntryAvgAggregateInput } from './mockup-review-entry-avg-aggregate.input';
import { MockupReviewEntrySumAggregateInput } from './mockup-review-entry-sum-aggregate.input';
import { MockupReviewEntryMinAggregateInput } from './mockup-review-entry-min-aggregate.input';
import { MockupReviewEntryMaxAggregateInput } from './mockup-review-entry-max-aggregate.input';

@ArgsType()
export class MockupReviewEntryGroupByArgs {

    @Field(() => MockupReviewEntryWhereInput, {nullable:true})
    @Type(() => MockupReviewEntryWhereInput)
    where?: MockupReviewEntryWhereInput;

    @Field(() => [MockupReviewEntryOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<MockupReviewEntryOrderByWithAggregationInput>;

    @Field(() => [MockupReviewEntryScalarFieldEnum], {nullable:false})
    by!: Array<`${MockupReviewEntryScalarFieldEnum}`>;

    @Field(() => MockupReviewEntryScalarWhereWithAggregatesInput, {nullable:true})
    having?: MockupReviewEntryScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => MockupReviewEntryCountAggregateInput, {nullable:true})
    _count?: MockupReviewEntryCountAggregateInput;

    @Field(() => MockupReviewEntryAvgAggregateInput, {nullable:true})
    _avg?: MockupReviewEntryAvgAggregateInput;

    @Field(() => MockupReviewEntrySumAggregateInput, {nullable:true})
    _sum?: MockupReviewEntrySumAggregateInput;

    @Field(() => MockupReviewEntryMinAggregateInput, {nullable:true})
    _min?: MockupReviewEntryMinAggregateInput;

    @Field(() => MockupReviewEntryMaxAggregateInput, {nullable:true})
    _max?: MockupReviewEntryMaxAggregateInput;
}
