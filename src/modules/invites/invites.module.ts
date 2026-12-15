import { Module } from '@nestjs/common';

import { CreateInviteUseCase } from './use-cases/create-invite/create-invite.use-case';
import { InvitesPrismaRepository } from './repository/implementations/invites.prisma.repository';
import { InvitesController } from './invites.controller';

@Module({
  controllers: [InvitesController],
  providers: [
    CreateInviteUseCase,
    InvitesPrismaRepository,
    { provide: 'IInvitesRepository', useExisting: InvitesPrismaRepository },
  ],
  exports: ['IInvitesRepository'],
})
export class InvitesModule {}
