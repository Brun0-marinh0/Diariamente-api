import {
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { IUsersRepository } from '../../repository/IUsers.repository';
import { ReturnUserDto } from '../../dto/return-user.dto';
import { Role } from 'src/modules/auth/enum/role.enum';

@Injectable()
export class UpdateUserRoleUseCase {
  constructor(
    @Inject('IUsersRepository')
    private readonly usersRepository: IUsersRepository,
  ) {}

  async execute(
    id: number,
    role: Role,
    adminId: number,
  ): Promise<ReturnUserDto> {
    if (id === adminId) {
      throw new ForbiddenException('Você não pode alterar o próprio papel.');
    }
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }
    return this.usersRepository.updateRole(id, role);
  }
}
