import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { ReturnUserDto } from '../../dto/return-user.dto';
import { CreateUserDto } from '../../dto/create-user.dto';
import { IUsersRepository } from '../IUsers.repository';
import { userEntity } from '../../entity/user.entity';
import { Role } from 'src/modules/auth/enum/role.enum';

const userPublicSelect = { id: true, name: true, email: true, role: true };

@Injectable()
export class UserPrismaRepository implements IUsersRepository {
  constructor(private prismaService: PrismaService) {}
  async create(
    createUserDto: CreateUserDto,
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
