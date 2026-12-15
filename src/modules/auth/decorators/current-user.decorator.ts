import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import {
  AuthenticatedRequest,
  JwtPayload,
} from '../interfaces/jwt-payload.interface';

/**
 * Injeta o usuário logado (payload do JWT) no parâmetro do controller.
 *
 *   @CurrentUser() user: JwtPayload      -> o payload inteiro
 *   @CurrentUser('id') userId: number    -> só um campo
 *
 * Use apenas em rotas protegidas: em rotas @PublicRoute() o AuthGuard
 * não roda e o valor será undefined.
 */
export const CurrentUser = createParamDecorator(
  (field: keyof JwtPayload | undefined, ctx: ExecutionContext) => {
    const { user } = ctx.switchToHttp().getRequest<AuthenticatedRequest>();
    return field ? user?.[field] : user;
  },
);
