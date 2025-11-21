import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Encomienda {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  codigo: string; // Aquí guardaremos el "DINO-XXXX"

  @Column()
  origen: string;

  @Column()
  destino: string;

  @Column()
  destinatario: string;

  @Column({ default: 'En Recepción' })
  estado: string;
}