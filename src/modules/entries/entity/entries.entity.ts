import { IEntries, IFeeling } from './IEntries';
import {
  ArrayMaxSize,
  IsArray,
  IsDate,
  IsInt,
  IsNotEmpty,
  IsNotEmptyObject,
  IsString,
  Length,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

/**
 * Sentimentos do registro. Precisa ser uma classe (e não só a interface IFeeling)
 * para o class-validator conseguir validar o objeto aninhado e o Swagger documentá-lo.
 */
export class Feeling implements IFeeling {
  @IsArray({ message: 'Os sentimentos positivos devem ser uma lista.' })
  @ArrayMaxSize(20, { message: 'Máximo de 20 sentimentos positivos.' })
  @IsString({ each: true, message: 'Cada sentimento deve ser um texto.' })
  positive!: string[];

  @IsArray({ message: 'Os sentimentos negativos devem ser uma lista.' })
  @ArrayMaxSize(20, { message: 'Máximo de 20 sentimentos negativos.' })
  @IsString({ each: true, message: 'Cada sentimento deve ser um texto.' })
  negative!: string[];
}

export class EntriesEntity implements IEntries {
  id!: number;
  userId!: number;
  @Length(3, 90, {
    message: 'O campo Título deve ter entre 3 e 90 caracteres.',
  })
  @IsString({
    message: 'O campo Título deve ser uma string.',
  })
  @IsNotEmpty({
    message: 'O campo Título não pode ser vazio.',
  })
  title!: string;

  @IsNotEmpty({
    message: 'O campo Conteúdo não pode ser vazio.',
  })
  @IsString({
    message: 'O campo Conteúdo deve ser uma string.',
  })
  @Length(3, 10000, {
    message: 'O campo Conteúdo deve ter entre 3 e 10000 caracteres.',
  })
  content!: string;

  // O JSON só tem texto: @Type converte "2026-12-15" em Date antes do @IsDate validar.
  @Type(() => Date)
  @IsDate({
    message: 'O campo Data do Registro deve ser uma data válida.',
  })
  entryDate!: Date;
  createdAt!: Date;
  updatedAt!: Date;
  @IsInt({ message: 'O nível de emoção deve ser um número inteiro.' })
  @Min(1, { message: 'O nível de emoção mínimo é 1.' })
  @Max(5, { message: 'O nível de emoção máximo é 5.' })
  emotionLevel!: number;

  // @Type diz qual classe instanciar; @ValidateNested valida os campos de dentro.
  @IsNotEmptyObject(
    { nullable: false },
    { message: 'O campo Sentimentos é obrigatório.' },
  )
  @ValidateNested()
  @Type(() => Feeling)
  feelings!: Feeling;

  @IsArray({ message: 'O campo Tags deve ser uma lista.' })
  @ArrayMaxSize(10, { message: 'Máximo de 10 tags.' })
  @IsString({ each: true, message: 'Cada tag deve ser um texto.' })
  @Length(1, 30, {
    each: true,
    message: 'Cada tag deve ter entre 1 e 30 caracteres.',
  })
  tags!: string[];
  wordCount!: number;
}
