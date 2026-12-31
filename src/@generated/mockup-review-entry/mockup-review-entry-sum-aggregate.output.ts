import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';

@ObjectType()
export class MockupReviewEntrySumAggregate {

    @Field(() => String, {nullable:true})
    id?: bigint | number;
}
