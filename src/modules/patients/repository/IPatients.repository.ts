import { ReturnPatientDto } from '../dto/return-patient.dto';

export interface IPatientsRepository {
  /** Pacientes vinculados ao psicólogo. */
  findAllByPsychologist(psychologistId: number): Promise<ReturnPatientDto[]>;

  /**
   * Busca o paciente SOMENTE se ele pertencer ao psicólogo informado.
   * Retorna null tanto se o paciente não existir quanto se for de outro psicólogo.
   */
  findByIdForPsychologist(
    patientId: number,
    psychologistId: number,
  ): Promise<ReturnPatientDto | null>;
}
