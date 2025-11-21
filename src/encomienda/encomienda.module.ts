import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EncomiendaService } from './encomienda.service';
import { EncomiendaController } from './encomienda.controller';
import { Encomienda } from './entities/encomienda.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Encomienda])],
  controllers: [EncomiendaController],
  providers: [EncomiendaService],
})
export class EncomiendaModule {}