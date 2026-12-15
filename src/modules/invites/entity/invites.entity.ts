import { IsDate } from 'class-validator';
import { IInvites } from './IInvites';

export class InvitesEntity implements IInvites {
  id!: number;
  token!: string;
  psychologistId!: number;
  @IsDate({
    message: 'O campo Data de Expiração deve ser uma data válida.',
  })
  expiresAt!: Date;

  usedAt!: Date | null;
  usedByUserId!: number | null;

  @IsDate({
    message: 'O campo Data de Criação deve ser uma data válida.',
  })
  createdAt!: Date;
}
