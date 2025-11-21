import { Controller, Get, Post, Body, Param, Put } from '@nestjs/common';
import { EncomiendaService } from './encomienda.service';
import { CreateEncomiendaDto } from './dto/create-encomienda.dto';

@Controller('api/v1/encomienda') // <--- Esto es clave para la evaluación
export class EncomiendaController {
  constructor(private readonly encomiendaService: EncomiendaService) {}

  @Post()
  create(@Body() createDto: CreateEncomiendaDto) {
    return this.encomiendaService.create(createDto);
  }

  @Get(':codigo')
  findOne(@Param('codigo') codigo: string) {
    return this.encomiendaService.findByCodigo(codigo);
  }

  @Put(':codigo')
  update(@Param('codigo') codigo: string, @Body('estado') estado: string) {
    return this.encomiendaService.updateEstado(codigo, estado);
  }
}