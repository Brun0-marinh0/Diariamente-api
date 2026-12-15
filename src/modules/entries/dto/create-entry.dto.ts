import { EntriesEntity } from "../entity/entries.entity";
import { PickType } from '@nestjs/swagger';

export class CreateEntryDto extends PickType(EntriesEntity, [
    'title',
    'content',
    'entryDate',
    'emotionLevel',
    'feelings',
    'tags',
] as const) {}