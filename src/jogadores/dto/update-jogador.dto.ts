import { PartialType } from '@nestjs/mapped-types';
import { CreateJogadorDto } from './create-jogador.dto.js';

export class UpdateJogadorDto extends PartialType(CreateJogadorDto) {}