import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class MockupReviewEntryUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: bigint | number;

    @Field(() => String, {nullable:false})
    kind!: string;

    @Field(() => String, {nullable:false})
    line!: string;

    @Field(() => Date, {nullable:true})
    created_at?: Date | string;
}
