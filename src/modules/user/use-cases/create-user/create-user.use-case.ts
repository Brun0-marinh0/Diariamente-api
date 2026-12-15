import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
} from '@nestjs/common';

import { CreateUserDto } from '../../dto/create-user.dto';
import type { IUsersRepository } from '../../repository/IUsers.repository';
import type { IInvitesRepository } from 'src/modules/invites/repository/IInvites.repository';
import * as bcrypt from 'bcrypt';
import { ReturnUserDto } from '../../dto/return-user.dto';

const INVALID_INVITE_MESSAGE = 'Convite inválido ou expirado.';

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject('IUsersRepository')
    private usersRepository: IUsersRepository,
    @Inject('IInvitesRepository')
    private invitesRepository: IInvitesRepository,
  ) {}

  async execute(createUserDto: CreateUserDto): Promise<ReturnUserDto> {
    // Separa o token do resto: o Prisma não aceita um campo que não existe no model User.
    const { inviteToken, ...data } = createUserDto;

    // Resposta clara para o caso comum. O @unique do banco continua sendo a garantia
    // (requisições simultâneas caem no PrismaExceptionFilter como 409).
    const emailInUse = await this.usersRepository.findByEmail(data.email);
    if (emailInUse) {
      throw new ConflictException('Este e-mail já está cadastrado.');
    }

    if (!inviteToken) {
      const hashedPassword = await bcrypt.hash(data.password, 8);
      return await this.usersRepository.create(data, hashedPassword);
    }

    // Valida o convite ANTES do hash: o bcrypt é lento de propósito.
    const invite = await this.invitesRepository.findByToken(inviteToken);

    // Mesma mensagem nos 3 casos, para não revelar se o token existe.
    if (!invite || invite.usedAt || invite.expiresAt < new Date()) {
      throw new BadRequestException(INVALID_INVITE_MESSAGE);
    }

    const hashedPassword = await bcrypt.hash(data.password, 8);
    const user = await this.usersRepository.createWithInvite(
      data,
      hashedPassword,
      invite,
    );

    // null = outra requisição usou o mesmo convite entre a validação e a gravação.
    if (!user) {
      throw new BadRequestException(INVALID_INVITE_MESSAGE);
    }

    return user;
  }
}
