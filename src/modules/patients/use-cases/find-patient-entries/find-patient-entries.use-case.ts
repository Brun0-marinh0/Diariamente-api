import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { IPatientsRepository } from '../../repository/IPatients.repository';
import type { IEntriesRepository } from 'src/modules/entries/repository/IEntries.repository';
import { ReturnEntryDto } from 'src/modules/entries/dto/return-entry.dto';

@Injectable()
export class FindPatientEntriesUseCase {
  constructor(
    @Inject('IPatientsRepository')
    private readonly patientsRepository: IPatientsRepository,
    @Inject('IEntriesRepository')
    private readonly entriesRepository: IEntriesRepository,
  ) {}

  async execute(
    patientId: number,
    psychologistId: number,
  ): Promise<ReturnEntryDto[]> {
    const patient = await this.patientsRepository.findByIdForPsychologist(
      patientId,
      psychologistId,
    );

    // 404 (e não 403) também para paciente de outro psicólogo:
    // não revela que o id existe.
    if (!patient) {
      throw new NotFoundException('Paciente não encontrado.');
    }

    return await this.entriesRepository.findAllByUser(patientId);
  }
}
