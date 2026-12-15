import { Inject, Injectable } from '@nestjs/common';
import type { IPatientsRepository } from '../../repository/IPatients.repository';
import { ReturnPatientDto } from '../../dto/return-patient.dto';

@Injectable()
export class FindPatientsUseCase {
  constructor(
    @Inject('IPatientsRepository')
    private readonly patientsRepository: IPatientsRepository,
  ) {}

  async execute(psychologistId: number): Promise<ReturnPatientDto[]> {
    return await this.patientsRepository.findAllByPsychologist(psychologistId);
  }
}
