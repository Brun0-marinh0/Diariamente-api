import { PickType } from '@nestjs/mapped-types';
import { IsOptional, IsString } from 'class-validator';
import { userEntity } from '../entity/user.entity';

export class CreateUserDto extends PickType(userEntity, [
  'name',
  'lastName',
  'age',
  'sex',
  'email',
  'password',
]) {
  @IsOptional()
  @IsString({ message: 'O campo Convite deve ser uma string.' })
  inviteToken?: string;
}
