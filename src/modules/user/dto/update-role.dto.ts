import { IsEnum, IsNotEmpty } from 'class-validator';
import { Role } from 'src/modules/auth/enum/role.enum';

export class UpdateRoleDto {
  @IsNotEmpty({ message: 'O campo role não pode estar vazio.' })
  @IsEnum(Role, {
    message: 'O campo Papel deve ser: admin, psychologist ou patient.',
  })
  role!: Role;
}
