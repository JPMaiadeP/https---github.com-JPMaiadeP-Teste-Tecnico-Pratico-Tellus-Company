import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ReservationsService } from './reservations.service';
import { Reservation } from './reservation.entity';
import { Equipment, EquipmentStatus } from '../equipments/equipment.entity';
import { Employee } from '../employees/employee.entity';
import { ConflictException, NotFoundException } from '@nestjs/common';

// Cria um mock de um funcionário
const mockEmployee: Employee = {
  id: 'a-uuid-for-employee',
  nome: 'João Teste',
  departamento: 'QA',
};

// Cria mocks de equipamentos
const mockAvailableEquipment: Equipment = {
  id: 'a-uuid-for-equipment',
  nome: 'Projetor de Teste',
  categoria: 'Teste',
  status: EquipmentStatus.DISPONIVEL,
};

const mockUnavailableEquipment: Equipment = {
  ...mockAvailableEquipment,
  status: EquipmentStatus.EMPRESTADO,
};

describe('ReservationsService', () => {
  let service: ReservationsService;

  // Cria mocks para cada um dos repositórios
  const mockReservationRepository = {
    create: jest.fn().mockResolvedValue({}),
    save: jest.fn().mockResolvedValue({}),
    findOneBy: jest.fn().mockResolvedValue(null),
  };

  const mockEquipmentRepository = {
    findOneBy: jest.fn().mockResolvedValue(mockAvailableEquipment),
    save: jest.fn().mockResolvedValue({}),
  };

  const mockEmployeeRepository = {
    findOneBy: jest.fn().mockResolvedValue(mockEmployee),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReservationsService,
        {
          provide: getRepositoryToken(Reservation),
          useValue: mockReservationRepository,
        },
        {
          provide: getRepositoryToken(Equipment),
          useValue: mockEquipmentRepository,
        },
        {
          provide: getRepositoryToken(Employee),
          useValue: mockEmployeeRepository,
        },
      ],
    }).compile();

    service = module.get<ReservationsService>(ReservationsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('deve criar uma reserva com sucesso', async () => {
      // Nenhum mock adicional necessário, o padrão já cobre o cenário de sucesso
      const dto = { funcionarioId: '1', equipamentoId: '1' };
      await service.create(dto);

      expect(mockEquipmentRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({ status: EquipmentStatus.EMPRESTADO }),
      );
      expect(mockReservationRepository.save).toHaveBeenCalled();
    });

    it('deve lançar ConflictException se o equipamento não estiver disponível', async () => {
      // Sobrescreve o mock para um equipamento emprestado
      mockEquipmentRepository.findOneBy.mockResolvedValueOnce(mockUnavailableEquipment);
      const dto = { funcionarioId: '1', equipamentoId: '1' };

      await expect(service.create(dto)).rejects.toThrow(ConflictException);
    });

    it('deve lançar ConflictException se o funcionário já tiver uma reserva ativa', async () => {
      // Sobrescreve o mock para simular uma reserva ativa encontrada
      mockReservationRepository.findOneBy.mockResolvedValueOnce({}); // Apenas um objeto para indicar que encontrou algo
      const dto = { funcionarioId: '1', equipamentoId: '1' };
      
      await expect(service.create(dto)).rejects.toThrow(ConflictException);
    });

    it('deve lançar NotFoundException se o funcionário não for encontrado', async () => {
      // Sobrescreve o mock para simular um funcionário não encontrado
      mockEmployeeRepository.findOneBy.mockResolvedValueOnce(null);
      const dto = { funcionarioId: '1', equipamentoId: '1' };
      
      await expect(service.create(dto)).rejects.toThrow(NotFoundException);
    });
  });
});