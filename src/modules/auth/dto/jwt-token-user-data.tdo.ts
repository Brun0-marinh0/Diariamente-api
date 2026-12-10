import { Role } from '../enum/role.enum';

class JWTTokenUserData {
  access_token: string;
  user: UserSignInDto;
}

class UserSignInDto {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export { JWTTokenUserData, UserSignInDto };
