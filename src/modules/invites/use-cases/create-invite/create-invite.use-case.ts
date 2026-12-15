import { Inject, Injectable } from '@nestjs/common';
import { randomBytes } from 'node:crypto';
import { ReturnInviteDto } from '../../dto/return-invite.dto';
import type { IInvitesRepository } from '../../repository/IInvites.repository';
import { inviteConstants } from '../../config/constants';

@Injectable()
export class CreateInviteUseCase {
  constructor(
    @Inject('IInvitesRepository')
    private readonly inviteRepository: IInvitesRepository,
  ) {}

  async execute(psychologistId: number): Promise<ReturnInviteDto> {
    const token = randomBytes(32).toString('hex');
    const expiresAt = inviteConstants.expiresInDays;
    const expiresAtDate = new Date(
      Date.now() + expiresAt * 24 * 60 * 60 * 1000,
    ); // Convert days to milliseconds

    return await this.inviteRepository.create(
      psychologistId,
      token,
      expiresAtDate,
    );
  }
}
