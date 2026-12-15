import { Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateInviteUseCase } from './use-cases/create-invite/create-invite.use-case';
import { ReturnInviteDto } from './dto/return-invite.dto';
import { Role } from '../auth/enum/role.enum';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Convites')
@Controller('invites')
export class InvitesController {
  constructor(private readonly createInviteUseCase: CreateInviteUseCase) {}

  @Post()
  @Roles(Role.Psychologist)
  async create(
    @CurrentUser('id') psychologistId: number,
  ): Promise<ReturnInviteDto> {
    return await this.createInviteUseCase.execute(psychologistId);
  }
}
