import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Employee } from '../employees/employee.entity';
import { Equipment } from '../equipments/equipment.entity';

@Entity()
export class Reservation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  data_inicio: Date;

  @Column({ nullable: true })
  data_termino: Date;

  @ManyToOne(() => Employee)
  funcionario: Employee;

  @ManyToOne(() => Equipment)
  equipamento: Equipment;
}