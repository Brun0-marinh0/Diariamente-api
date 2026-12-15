import {
  ArgumentsHost,
  Catch,
  ConflictException,
  HttpException,
  NotFoundException,
} from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { Prisma } from '../../generated/prisma/client';

/**
 * Traduz erros conhecidos do Prisma em respostas HTTP.
 * Sem este filtro, qualquer erro do Prisma vira 500 "Internal server error".
 *
 * Códigos: https://www.prisma.io/docs/orm/reference/error-reference
 */
const prismaErrorToHttp: Record<string, () => HttpException> = {
  // Violação de @unique (ex.: e-mail repetido em requisições simultâneas).
  P2002: () => new ConflictException('Já existe um registro com esses dados.'),
  // Registro não encontrado em update/delete (ex.: id que não existe).
  P2025: () => new NotFoundException('Registro não encontrado.'),
};

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter extends BaseExceptionFilter {
  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const toHttp = prismaErrorToHttp[exception.code];

    // Código conhecido: responde com o HttpException correspondente.
    // Desconhecido: devolve ao comportamento padrão do Nest (500 + log do erro).
    super.catch(toHttp ? toHttp() : exception, host);
  }
}
