import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { MockupReviewEntryCountOrderByAggregateInput } from './mockup-review-entry-count-order-by-aggregate.input';
import { MockupReviewEntryAvgOrderByAggregateInput } from './mockup-review-entry-avg-order-by-aggregate.input';
import { MockupReviewEntryMaxOrderByAggregateInput } from './mockup-review-entry-max-order-by-aggregate.input';
import { MockupReviewEntryMinOrderByAggregateInput } from './mockup-review-entry-min-order-by-aggregate.input';
import { MockupReviewEntrySumOrderByAggregateInput } from './mockup-review-entry-sum-order-by-aggregate.input';

@InputType()
export class MockupReviewEntryOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: `${SortOrder}`;

    @Field(() => SortOrder, {nullable:true})
    kind?: `${SortOrder}`;

    @Field(() => SortOrder, {nullable:true})
    line?: `${SortOrder}`;

    @Field(() => SortOrder, {nullable:true})
    created_at?: `${SortOrder}`;

    @Field(() => MockupReviewEntryCountOrderByAggregateInput, {nullable:true})
    _count?: MockupReviewEntryCountOrderByAggregateInput;

    @Field(() => MockupReviewEntryAvgOrderByAggregateInput, {nullable:true})
    _avg?: MockupReviewEntryAvgOrderByAggregateInput;

    @Field(() => MockupReviewEntryMaxOrderByAggregateInput, {nullable:true})
    _max?: MockupReviewEntryMaxOrderByAggregateInput;

    @Field(() => MockupReviewEntryMinOrderByAggregateInput, {nullable:true})
    _min?: MockupReviewEntryMinOrderByAggregateInput;

    @Field(() => MockupReviewEntrySumOrderByAggregateInput, {nullable:true})
    _sum?: MockupReviewEntrySumOrderByAggregateInput;
}
