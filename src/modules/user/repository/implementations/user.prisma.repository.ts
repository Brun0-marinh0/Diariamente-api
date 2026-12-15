import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { ReturnUserDto } from '../../dto/return-user.dto';
import { CreateUserData, IUsersRepository } from '../IUsers.repository';
import { userEntity } from '../../entity/user.entity';
import { Role } from 'src/modules/auth/enum/role.enum';
import { IInvites } from 'src/modules/invites/entity/IInvites';

const userPublicSelect = { id: true, name: true, email: true, role: true };

// Lançado dentro da transação para forçar o rollback quando o convite já foi usado.
class InviteAlreadyUsedError extends Error {}

@Injectable()
export class UserPrismaRepository implements IUsersRepository {
  constructor(private prismaService: PrismaService) {}
  async create(
    createUserDto: CreateUserData,
    hashedPassword: string,
  ): Promise<ReturnUserDto> {
    return await this.prismaService.user.create({
      data: {
        ...createUserDto,
        password: hashedPassword,
      },
      select: userPublicSelect,
    });
  }

  async createWithInvite(
    createUserDto: CreateUserData,
    hashedPassword: string,
    invite: Pick<IInvites, 'id' | 'psychologistId'>,
  ): Promise<ReturnUserDto | null> {
    try {
      return await this.prismaService.$transaction(async (tx) => {
        const user = await tx.user.create({
          data: {
            ...createUserDto,
            password: hashedPassword,
            psychologistId: invite.psychologistId,
          },
          select: userPublicSelect,
        });

        // Só marca o convite se ele ainda não foi usado (usedAt: null).
        // Se outra requisição usou o mesmo token antes, count será 0.
        const { count } = await tx.invite.updateMany({
          where: { id: invite.id, usedAt: null },
          data: { usedAt: new Date(), usedByUserId: user.id },
        });

        if (count === 0) {
          throw new InviteAlreadyUsedError();
        }

        return user;
      });
    } catch (error) {
      if (error instanceof InviteAlreadyUsedError) {
        return null;
      }
      throw error;
    }
  }

  async findById(id: number): Promise<ReturnUserDto | null> {
    return await this.prismaService.user.findUnique({
      where: { id },
      select: userPublicSelect,
    });
  }

  async updateRole(id: number, role: Role): Promise<ReturnUserDto> {
    return await this.prismaService.user.update({
      where: { id },
      data: { role },
      select: userPublicSelect,
    });
  }

  async findByEmail(email: string): Promise<userEntity | null> {
    return await this.prismaService.user.findUnique({
      where: { email },
    });
  }
}
