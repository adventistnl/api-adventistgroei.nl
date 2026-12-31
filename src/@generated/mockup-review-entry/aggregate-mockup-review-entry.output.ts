import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { MockupReviewEntryCountAggregate } from './mockup-review-entry-count-aggregate.output';
import { MockupReviewEntryAvgAggregate } from './mockup-review-entry-avg-aggregate.output';
import { MockupReviewEntrySumAggregate } from './mockup-review-entry-sum-aggregate.output';
import { MockupReviewEntryMinAggregate } from './mockup-review-entry-min-aggregate.output';
import { MockupReviewEntryMaxAggregate } from './mockup-review-entry-max-aggregate.output';

@ObjectType()
export class AggregateMockupReviewEntry {

    @Field(() => MockupReviewEntryCountAggregate, {nullable:true})
    _count?: MockupReviewEntryCountAggregate;

    @Field(() => MockupReviewEntryAvgAggregate, {nullable:true})
    _avg?: MockupReviewEntryAvgAggregate;

    @Field(() => MockupReviewEntrySumAggregate, {nullable:true})
    _sum?: MockupReviewEntrySumAggregate;

    @Field(() => MockupReviewEntryMinAggregate, {nullable:true})
    _min?: MockupReviewEntryMinAggregate;

    @Field(() => MockupReviewEntryMaxAggregate, {nullable:true})
    _max?: MockupReviewEntryMaxAggregate;
}
