import { Controller, Post, Req } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateInviteUseCase } from './use-cases/create-invite/create-invite.use-case';
import { ReturnInviteDto } from './dto/return-invite.dto';
import express from 'express';
import { Role } from '../auth/enum/role.enum';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('Convites')
@Controller('invites')
export class InvitesController {
  constructor(private readonly createInviteUseCase: CreateInviteUseCase) {}

  @Post()
  @Roles(Role.Psychologist)
  async create(@Req() req: express.Request): Promise<ReturnInviteDto> {
    const psychologistId = (req as any).user.id;
    return await this.createInviteUseCase.execute(psychologistId);
  }
}
