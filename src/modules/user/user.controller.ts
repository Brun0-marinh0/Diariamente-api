import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PublicRoute } from '../auth/decorators/public-route.decorator';
import { CreateUserUseCase } from './use-cases/create-user/create-user.use-case';
import { CreateUserDto } from './dto/create-user.dto';
import { ReturnUserDto } from './dto/return-user.dto';
import { Role } from '../auth/enum/role.enum';
import { Roles } from '../auth/decorators/roles.decorator';
import { UpdateRoleDto } from './dto/update-role.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { UpdateUserRoleUseCase } from './use-cases/update-user-role/update-user-role.use-case';

@ApiTags('Usuários')
@Controller('users')
export class UserController {
  constructor(
    private createUserUseCase: CreateUserUseCase,
    private updateUserRoleUseCase: UpdateUserRoleUseCase,
  ) {}
  @PublicRoute()
  @Post()
  async create(@Body() createUserDto: CreateUserDto): Promise<ReturnUserDto> {
    return await this.createUserUseCase.execute(createUserDto);
  }

  @Patch(':id/role')
  @Roles(Role.Admin)
  async updateRole(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateRoleDto: UpdateRoleDto,
    @CurrentUser('id') adminId: number,
  ): Promise<ReturnUserDto> {
    return await this.updateUserRoleUseCase.execute(
      id,
      updateRoleDto.role,
      adminId,
    );
  }
}
