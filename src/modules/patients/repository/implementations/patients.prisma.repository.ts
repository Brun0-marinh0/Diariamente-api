import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Role } from 'src/modules/auth/enum/role.enum';
import { IPatientsRepository } from '../IPatients.repository';
import { ReturnPatientDto } from '../../dto/return-patient.dto';

const patientSelect = { id: true, name: true, lastName: true, email: true };

@Injectable()
export class PatientsPrismaRepository implements IPatientsRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async findAllByPsychologist(
    psychologistId: number,
  ): Promise<ReturnPatientDto[]> {
    return await this.prismaService.user.findMany({
      where: { psychologistId, role: Role.Patient },
      select: patientSelect,
      orderBy: { name: 'asc' },
    });
  }

  async findByIdForPsychologist(
    patientId: number,
    psychologistId: number,
  ): Promise<ReturnPatientDto | null> {
    // findFirst (e não findUnique) porque o filtro combina id com outras colunas.
    return await this.prismaService.user.findFirst({
      where: { id: patientId, psychologistId, role: Role.Patient },
      select: patientSelect,
    });
  }
}
