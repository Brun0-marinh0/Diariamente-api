import { Role } from 'src/modules/auth/enum/role.enum';

export interface IUserEntity {
  id: number;
  name: string;
  lastName: string;
  age: number;
  sex: string;
  email: string;
  password: string;
  role: Role;
  psychologistId?: number | null;
}
