import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateEntryUseCase } from './use-cases/create-entry/create-entry.use-case';
import { FindEntriesUseCase } from './use-cases/find-entries/find-entries.use-case';
import { CreateEntryDto } from './dto/create-entry.dto';
import { FindEntryByIdUseCase } from './use-cases/find-entry-by-id/find-entry-by-id.use-case';
import { UpdateEntryUseCase } from './use-cases/update-entry/updarte-entry.use-case';
import { UpdateEntryDto } from './dto/update-entry.dto';
import { DeleteEntryUseCase } from './use-cases/delete-entry/delete-entry.use-case';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Role } from '../auth/enum/role.enum';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Registros')
@Roles(Role.Patient)
@Controller('entries')
export class EntriesController {
  constructor(
    private createEntryUseCase: CreateEntryUseCase,
    private findEntriesUseCase: FindEntriesUseCase,
    private findEntryByIdUseCase: FindEntryByIdUseCase,
    private updateEntryUseCase: UpdateEntryUseCase,
    private deleteEntryUseCase: DeleteEntryUseCase,
  ) {}

  @Post()
  async create(
    @Body() createEntryDto: CreateEntryDto,
    @CurrentUser('id') userId: number,
  ) {
    return this.createEntryUseCase.execute(createEntryDto, userId);
  }

  @Get()
  async findAll(@CurrentUser('id') userId: number) {
    return this.findEntriesUseCase.execute(userId);
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
  ) {
    return this.findEntryByIdUseCase.execute(id, userId);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEntryDto: UpdateEntryDto,
    @CurrentUser('id') userId: number,
  ) {
    return this.updateEntryUseCase.execute(id, userId, updateEntryDto);
  }

  @Delete(':id')
  @HttpCode(204)
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
  ) {
    await this.deleteEntryUseCase.execute(id, userId);
  }
}
