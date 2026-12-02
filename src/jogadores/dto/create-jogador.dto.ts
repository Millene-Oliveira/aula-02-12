import { IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator';

export class CreateJogadorDto {
  @IsString({ message: 'nickname deve ser um texto' })
  @IsNotEmpty({ message: 'nickname é obrigatório' })
  nickname: string;

  @IsInt({ message: 'idade deve ser um número inteiro' })
  @Min(1, { message: 'idade deve ser maior que zero' })
  @Max(120, { message: 'idade deve ser no máximo 120' })
  idade: number;

  @IsString({ message: 'jogoFavorito deve ser um texto' })
  @IsNotEmpty({ message: 'jogoFavorito é obrigatório' })
  jogoFavorito: string;

  @IsInt({ message: 'vitorias deve ser um número inteiro' })
  @Min(0, { message: 'vitorias não pode ser negativo' })
  vitorias: number;

  @IsInt({ message: 'derrotas deve ser um número inteiro' })
  @Min(0, { message: 'derrotas não pode ser negativo' })
  derrotas: number;

  @IsString({ message: 'equipe deve ser um texto' })
  @IsNotEmpty({ message: 'equipe é obrigatória' })
  equipe: string;
}
