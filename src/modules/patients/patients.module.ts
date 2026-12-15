import { Module } from '@nestjs/common';
import { EntriesModule } from '../entries/entries.module';
import { PatientsController } from './patients.controller';
import { PatientsPrismaRepository } from './repository/implementations/patients.prisma.repository';
import { FindPatientsUseCase } from './use-cases/find-patients/find-patients.use-case';
import { FindPatientEntriesUseCase } from './use-cases/find-patient-entries/find-patient-entries.use-case';

@Module({
  imports: [EntriesModule], // fornece o 'IEntriesRepository'
  controllers: [PatientsController],
  providers: [
    FindPatientsUseCase,
    FindPatientEntriesUseCase,
    PatientsPrismaRepository,
    { provide: 'IPatientsRepository', useExisting: PatientsPrismaRepository },
  ],
})
export class PatientsModule {}
