import { Role } from '../enum/role.enum';

/**
 * Conteúdo do JWT, gravado no sign-in e colocado em request.user pelo AuthGuard.
 * Mantenha em sincronia com o objeto passado ao jwtService.signAsync.
 */
export interface JwtPayload {
  id: number;
  email: string;
  role: Role;
  /** Emitido em (segundos desde 1970). Preenchido pela lib de JWT. */
  iat?: number;
  /** Expira em (segundos desde 1970). Preenchido pela lib de JWT. */
  exp?: number;
}

/** Request depois de passar pelo AuthGuard. */
export type AuthenticatedRequest = { user?: JwtPayload };
