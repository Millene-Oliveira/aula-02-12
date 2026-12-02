import { Module } from '@nestjs/common';
import { JogadoresController } from './jogadores.controller.js';
import { JogadoresService } from './jogadores.service.js';

@Module({
  controllers: [JogadoresController],
  providers: [JogadoresService],
})
export class JogadoresModule {}