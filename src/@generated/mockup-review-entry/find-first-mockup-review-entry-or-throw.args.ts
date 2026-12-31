import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { MockupReviewEntryWhereInput } from './mockup-review-entry-where.input';
import { Type } from 'class-transformer';
import { MockupReviewEntryOrderByWithRelationInput } from './mockup-review-entry-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { MockupReviewEntryWhereUniqueInput } from './mockup-review-entry-where-unique.input';
import { Int } from '@nestjs/graphql';
import { MockupReviewEntryScalarFieldEnum } from './mockup-review-entry-scalar-field.enum';

@ArgsType()
export class FindFirstMockupReviewEntryOrThrowArgs {

    @Field(() => MockupReviewEntryWhereInput, {nullable:true})
    @Type(() => MockupReviewEntryWhereInput)
    where?: MockupReviewEntryWhereInput;

    @Field(() => [MockupReviewEntryOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<MockupReviewEntryOrderByWithRelationInput>;

    @Field(() => MockupReviewEntryWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<MockupReviewEntryWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [MockupReviewEntryScalarFieldEnum], {nullable:true})
    distinct?: Array<`${MockupReviewEntryScalarFieldEnum}`>;
}
