import { registerEnumType } from '@nestjs/graphql';

export enum MockupReviewEntryScalarFieldEnum {
    id = "id",
    kind = "kind",
    line = "line",
    created_at = "created_at"
}


registerEnumType(MockupReviewEntryScalarFieldEnum, { name: 'MockupReviewEntryScalarFieldEnum', description: undefined })
