import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateJogadorDto } from './dto/create-jogador.dto.js';
import { UpdateJogadorDto } from './dto/update-jogador.dto.js';
import { Jogador } from './entities/jogador.entity.js';

@Injectable()
export class JogadoresService {
private jogadores: Jogador[] = [];
  private proximoId = 1;

  create(dto: CreateJogadorDto): Jogador {
    this.garantirNicknameUnico(dto.nickname);

    const novoJogador: Jogador = { id: this.proximoId++, ...dto };
    this.jogadores.push(novoJogador);
    return novoJogador;
  }

  findAll(jogoFavorito?: string): Jogador[] {
    if (!jogoFavorito) {
      return this.jogadores;
    }
    return this.jogadores.filter(
      (j) => j.jogoFavorito.toLowerCase() === jogoFavorito.toLowerCase(),
    );
  }

  ranking() {
    return [...this.jogadores]
      .sort((a, b) => b.vitorias - a.vitorias)
      .map((jogador, indice) => ({ posicao: indice + 1, ...jogador }));
  }

  findOne(id: number): Jogador {
    const jogador = this.jogadores.find((j) => j.id === id);
    if (!jogador) {
      throw new NotFoundException(`Jogador com id ${id} não encontrado`);
    }
    return jogador;
  }

  taxaDeVitorias(id: number) {
    const jogador = this.findOne(id);
    const partidas = jogador.vitorias + jogador.derrotas;
    const taxa = partidas === 0 ? 0 : (jogador.vitorias / partidas) * 100;

    return {
      id: jogador.id,
      nickname: jogador.nickname,
      partidas,
      taxaDeVitorias: Number(taxa.toFixed(2)),
    };
  }

  update(id: number, dto: UpdateJogadorDto): Jogador {
    const jogador = this.findOne(id);

    if (dto.nickname) {
      this.garantirNicknameUnico(dto.nickname, id);
    }

    Object.assign(jogador, dto);
    return jogador;
  }

  remove(id: number): void {
    const jogador = this.findOne(id);
    this.jogadores = this.jogadores.filter((j) => j !== jogador);
  }

  private garantirNicknameUnico(nickname: string, ignorarId?: number): void {
    const jaExiste = this.jogadores.some(
      (j) =>
        j.nickname.toLowerCase() === nickname.toLowerCase() &&
        j.id !== ignorarId,
    );
    if (jaExiste) {
      throw new ConflictException(`O nickname "${nickname}" já está em uso`);
    }
  }
}