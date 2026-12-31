import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BigIntFilter } from '../prisma/big-int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class MockupReviewEntryWhereInput {

    @Field(() => [MockupReviewEntryWhereInput], {nullable:true})
    AND?: Array<MockupReviewEntryWhereInput>;

    @Field(() => [MockupReviewEntryWhereInput], {nullable:true})
    OR?: Array<MockupReviewEntryWhereInput>;

    @Field(() => [MockupReviewEntryWhereInput], {nullable:true})
    NOT?: Array<MockupReviewEntryWhereInput>;

    @Field(() => BigIntFilter, {nullable:true})
    id?: BigIntFilter;

    @Field(() => StringFilter, {nullable:true})
    kind?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    line?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    created_at?: DateTimeFilter;
}
