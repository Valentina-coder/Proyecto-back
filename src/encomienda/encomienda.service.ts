import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Encomienda } from './entities/encomienda.entity';
import { CreateEncomiendaDto } from './dto/create-encomienda.dto';

@Injectable()
export class EncomiendaService {
  constructor(
    @InjectRepository(Encomienda)
    private encomiendaRepository: Repository<Encomienda>,
  ) {}

  // Lógica para crear el código aleatorio DINO-XXXX
  private generarCodigo(): string {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let resultado = 'DINO-';
    for (let i = 0; i < 4; i++) {
      resultado += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
    return resultado; // Ej: DINO-A4X9
  }

  async create(createDto: CreateEncomiendaDto) {
    // 1. Generamos el código
    const codigoGenerado = this.generarCodigo();

    // 2. Creamos la instancia con los datos del usuario + el código
    const nuevaEncomienda = this.encomiendaRepository.create({
      ...createDto,
      codigo: codigoGenerado,
    });

    // 3. Guardamos y retornamos (el frontend recibirá el código aquí)
    return await this.encomiendaRepository.save(nuevaEncomienda);
  }

  // Buscar por CÓDIGO (no por ID)
  async findByCodigo(codigo: string) {
    const encomienda = await this.encomiendaRepository.findOne({ where: { codigo } });
    if (!encomienda) {
      throw new NotFoundException(`La encomienda con código ${codigo} no existe.`);
    }
    return encomienda;
  }

  // Actualizar estado usando el código
  async updateEstado(codigo: string, nuevoEstado: string) {
    const encomienda = await this.findByCodigo(codigo); // Reutilizamos el método de buscar
    encomienda.estado = nuevoEstado;
    return await this.encomiendaRepository.save(encomienda);
  }
}