import { IsString, IsNotEmpty, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

// Lista de estados permitidos según el PDF
const ESTADOS_VALIDOS = ['En Recepción', 'En Despacho', 'En Tránsito', 'Entregado'];

export class UpdateEncomiendaDto {
  @ApiProperty({ 
    example: 'En Tránsito', 
    description: 'Nuevo estado de la encomienda',
    enum: ESTADOS_VALIDOS 
  })
  @IsString()
  @IsNotEmpty()
  @IsIn(ESTADOS_VALIDOS, { 
    message: `El estado debe ser uno de los siguientes: ${ESTADOS_VALIDOS.join(', ')}` 
  })
  estado: string;
}