import { ReturnInviteDto } from '../dto/return-invite.dto';
import { IInvites } from '../entity/IInvites';

export interface IInvitesRepository {
  create(
    psychologistId: number,
    token: string,
    expiresAt: Date,
  ): Promise<ReturnInviteDto>;

  findByToken(token: string): Promise<IInvites | null>;
}
