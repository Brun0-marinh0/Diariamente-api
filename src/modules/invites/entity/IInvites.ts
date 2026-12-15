export interface IInvites {
  id: number;
  token: string;
  psychologistId: number;
  expiresAt: Date;
  usedAt: Date | null;
  usedByUserId: number | null;
  createdAt: Date;
}
