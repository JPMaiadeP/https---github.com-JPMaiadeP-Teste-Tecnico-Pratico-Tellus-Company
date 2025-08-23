import { Injectable, ConflictException, NotFoundException} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { Reservation } from './reservation.entity';
import { Equipment, EquipmentStatus } from '../equipments/equipment.entity';
import { Employee } from '../employees/employee.entity';

@Injectable()
export class ReservationsService {
  constructor(
    @InjectRepository(Reservation)
    private reservationsRepository: Repository<Reservation>,
    @InjectRepository(Equipment)
    private equipmentsRepository: Repository<Equipment>,
    @InjectRepository(Employee)
    private employeesRepository: Repository<Employee>,
  ) {}

  async create(createReservationDto: CreateReservationDto): Promise<Reservation> {
    const { funcionarioId, equipamentoId } = createReservationDto;

    const employee = await this.employeesRepository.findOneBy({ id: funcionarioId });
    if (!employee) {
      throw new NotFoundException('Funcionário não encontrado.');
    }

    const equipment = await this.equipmentsRepository.findOneBy({ id: equipamentoId });
    if (!equipment) {
      throw new NotFoundException('Equipamento não encontrado.');
    }

    // REGRA 1: Verifica se o equipamento está disponível
    if (equipment.status !== EquipmentStatus.DISPONIVEL) {
      throw new ConflictException('Este equipamento não está disponível para reserva.');
    }

    // REGRA 2: Verifica se o funcionário já tem uma reserva ativa
    const activeReservation = await this.reservationsRepository.findOne({
      where: {
        funcionario: { id: funcionarioId },
        data_termino: IsNull(),
      }
    });
    if (activeReservation) {
      throw new ConflictException('Este funcionário já possui uma reserva ativa.');
    }

    // Se todas as regras passaram, cria a reserva
    const reservation = this.reservationsRepository.create({
      funcionario: employee,
      equipamento: equipment,
      data_inicio: new Date(), // Data de início é o momento da criação
    });

    // Atualiza o status do equipamento para "emprestado"
    equipment.status = EquipmentStatus.EMPRESTADO;
    await this.equipmentsRepository.save(equipment);

    return this.reservationsRepository.save(reservation);
  }

  async finish(id: string): Promise<Reservation> {
    const reservation = await this.reservationsRepository.findOne({
      where: { id },
      relations: ['equipamento'],
    });

    if (!reservation) {
      throw new NotFoundException('Reserva não encontrada.');
    }

    if (reservation.data_termino) {
      throw new ConflictException('Esta reserva já foi finalizada.');
    }

    // Finaliza a reserva e devolve o equipamento
    reservation.data_termino = new Date();
    reservation.equipamento.status = EquipmentStatus.DISPONIVEL;

    await this.equipmentsRepository.save(reservation.equipamento);
    return this.reservationsRepository.save(reservation);
  }

  findAll(): Promise<Reservation[]> {
    return this.reservationsRepository.find({
      relations: ['funcionario', 'equipamento'], // Inclui os dados do funcionário e equipamento
    });
  }
}