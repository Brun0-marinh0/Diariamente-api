import { PickType } from '@nestjs/swagger';
import { userEntity } from 'src/modules/user/entity/user.entity';

export class ReturnPatientDto extends PickType(userEntity, [
  'id',
  'name',
  'lastName',
  'email',
] as const) {}
