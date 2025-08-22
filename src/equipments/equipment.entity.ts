import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum EquipmentStatus {
  DISPONIVEL = 'disponível',
  EM_MANUTENCAO = 'em manutenção',
  EMPRESTADO = 'emprestado',
}

@Entity()
export class Equipment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nome: string;

  @Column()
  categoria: string;

  @Column({
    type: 'enum',
    enum: EquipmentStatus,
    default: EquipmentStatus.DISPONIVEL,
  })
  status: EquipmentStatus;
}