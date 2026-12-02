import { Module } from '@nestjs/common';
import { JogadoresModule } from './jogadores/jogadores.module.js';

@Module({
  imports: [JogadoresModule],
})
export class AppModule {}