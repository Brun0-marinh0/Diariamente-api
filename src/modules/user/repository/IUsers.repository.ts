import { Role } from 'src/modules/auth/enum/role.enum';
import { IInvites } from 'src/modules/invites/entity/IInvites';
import { CreateUserDto } from '../dto/create-user.dto';
import { ReturnUserDto } from '../dto/return-user.dto';
import { userEntity } from '../entity/user.entity';

export type CreateUserData = Omit<CreateUserDto, 'inviteToken'>;

export interface IUsersRepository {
  create(
    createUserDto: CreateUserData,
    hashedPassword: string,
  ): Promise<ReturnUserDto>;
  /**
   * Cria o usuário vinculado ao psicólogo do convite e marca o convite como usado,
   * numa única transação. Retorna null se o convite já tiver sido usado.
   */
  createWithInvite(
    createUserDto: CreateUserData,
    hashedPassword: string,
    invite: Pick<IInvites, 'id' | 'psychologistId'>,
  ): Promise<ReturnUserDto | null>;
  findById(id: number): Promise<ReturnUserDto | null>;
  updateRole(id: number, role: Role): Promise<ReturnUserDto>;
  findByEmail(email: string): Promise<userEntity | null>;
}
