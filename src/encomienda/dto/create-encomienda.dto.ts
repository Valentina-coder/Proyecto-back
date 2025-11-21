import { IsString, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEncomiendaDto {
  @ApiProperty({ example: 'Santiago Centro', description: 'Lugar de origen del envío' })
  @IsString()
  @IsNotEmpty({ message: 'El origen no puede estar vacío' })
  origen: string;

  @ApiProperty({ example: 'Viña del Mar', description: 'Lugar de destino del envío' })
  @IsString()
  @IsNotEmpty({ message: 'El destino no puede estar vacío' })
  destino: string;

  @ApiProperty({ example: 'Juan Pérez', description: 'Nombre de quien recibe' })
  @IsString()
  @IsNotEmpty({ message: 'El destinatario es obligatorio' })
  @MinLength(3, { message: 'El nombre del destinatario es muy corto' })
  destinatario: string;
}