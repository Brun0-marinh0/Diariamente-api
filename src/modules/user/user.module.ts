import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { CreateUserUseCase } from './use-cases/create-user/create-user.use-case';
import { UserPrismaRepository } from './repository/implementations/user.prisma.repository';
import { UpdateUserRoleUseCase } from './use-cases/update-user-role/update-user-role.use-case';
import { InvitesModule } from '../invites/invites.module';

@Module({
  controllers: [UserController],
  providers: [
    CreateUserUseCase,
    UpdateUserRoleUseCase,
    UserPrismaRepository,
    {
      provide: 'IUsersRepository',
      useExisting: UserPrismaRepository,
    },
  ],
  imports: [InvitesModule],
  exports: ['IUsersRepository'],
})
export class UserModule {}
