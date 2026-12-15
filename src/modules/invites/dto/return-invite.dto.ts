import { PickType } from '@nestjs/swagger';
import { InvitesEntity } from '../entity/invites.entity';

export class ReturnInviteDto extends PickType(InvitesEntity, [
  'token',
  'expiresAt',
] as const) {}
