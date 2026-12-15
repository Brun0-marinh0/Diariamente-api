import { Injectable } from '@nestjs/common';
import { IInvitesRepository } from '../IInvites.repository';
import { IInvites } from '../../entity/IInvites';
import { PrismaService } from 'src/prisma/prisma.service';
import { ReturnInviteDto } from '../../dto/return-invite.dto';

@Injectable()
export class InvitesPrismaRepository implements IInvitesRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(
    psychologistId: number,
    token: string,
    expiresAt: Date,
  ): Promise<ReturnInviteDto> {
    return await this.prismaService.invite.create({
      data: { psychologistId, token, expiresAt },
      select: { token: true, expiresAt: true },
    });
  }

  async findByToken(token: string): Promise<IInvites | null> {
    return await this.prismaService.invite.findUnique({ where: { token } });
  }
}
