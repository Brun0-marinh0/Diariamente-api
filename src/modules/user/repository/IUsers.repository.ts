import { Role } from 'src/modules/auth/enum/role.enum';
import { CreateUserDto } from '../dto/create-user.dto';
import { ReturnUserDto } from '../dto/return-user.dto';
import { userEntity } from '../entity/user.entity';

export interface IUsersRepository {
  create(
    createUserDto: CreateUserDto,
    hashedPassword: string,
  ): Promise<ReturnUserDto>;
  findById(id: number): Promise<ReturnUserDto | null>;
  updateRole(id: number, role: Role): Promise<ReturnUserDto>;
  findByEmail(email: string): Promise<userEntity | null>;
}
