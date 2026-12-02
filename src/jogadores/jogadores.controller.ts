import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateJogadorDto } from './dto/create-jogador.dto.js';
import { UpdateJogadorDto } from './dto/update-jogador.dto.js';
import { JogadoresService } from './jogadores.service.js';

@Controller('jogadores')
export class JogadoresController {
  constructor(private readonly jogadoresService: JogadoresService) {}

  @Post()
  create(@Body() dto: CreateJogadorDto) {
    return this.jogadoresService.create(dto);
  }

  @Get()
  findAll(@Query('jogoFavorito') jogoFavorito?: string) {
    return this.jogadoresService.findAll(jogoFavorito);
  }

  @Get('ranking')
  ranking() {
    return this.jogadoresService.ranking();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.jogadoresService.findOne(id);
  }

  @Get(':id/taxa-de-vitorias')
  taxaDeVitorias(@Param('id', ParseIntPipe) id: number) {
    return this.jogadoresService.taxaDeVitorias(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateJogadorDto,
  ) {
    return this.jogadoresService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.jogadoresService.remove(id);
  }
}
