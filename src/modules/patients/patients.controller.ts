import { Controller, Get, Param, ParseIntPipe, Req } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import express from 'express';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/enum/role.enum';
import { FindPatientsUseCase } from './use-cases/find-patients/find-patients.use-case';
import { FindPatientEntriesUseCase } from './use-cases/find-patient-entries/find-patient-entries.use-case';
import { ReturnPatientDto } from './dto/return-patient.dto';
import { ReturnEntryDto } from '../entries/dto/return-entry.dto';

@ApiTags('Pacientes')
@Roles(Role.Psychologist)
@Controller('patients')
export class PatientsController {
  constructor(
    private readonly findPatientsUseCase: FindPatientsUseCase,
    private readonly findPatientEntriesUseCase: FindPatientEntriesUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Lista os pacientes do psicólogo logado' })
  async findAll(@Req() req: express.Request): Promise<ReturnPatientDto[]> {
    const psychologistId = (req as any).user.id;
    return await this.findPatientsUseCase.execute(psychologistId);
  }

  @Get(':id/entries')
  @ApiOperation({ summary: 'Lista os registros de um paciente do psicólogo' })
  async findEntries(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: express.Request,
  ): Promise<ReturnEntryDto[]> {
    const psychologistId = (req as any).user.id;
    return await this.findPatientEntriesUseCase.execute(id, psychologistId);
  }
}
