import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEquipmentDto } from './dto/create-equipment.dto';
import { UpdateEquipmentDto } from './dto/update-equipment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Equipment } from './equipment.entity';


@Injectable()
export class EquipmentsService {
  constructor(
    @InjectRepository(Equipment)
    private equipmentsRepository: Repository<Equipment>,
  ) {}
  
  // Cadastrar
  create(createEquipmentDto: CreateEquipmentDto): Promise<Equipment> {
    const equipment = this.equipmentsRepository.create(createEquipmentDto);
    return this.equipmentsRepository.save(equipment);
  }

  // Listar todos com filtros
  findAll(categoria?: string, status?: string): Promise<Equipment[]> {
    const where = {};
    if (categoria) where['categoria'] = categoria;
    if (status) where['status'] = status;
    return this.equipmentsRepository.find({ where });
  }

  // Recuperar por ID
  async findOne(id: string): Promise<Equipment> {
    const equipment = await this.equipmentsRepository.findOneBy({ id });
    if (!equipment) {
      throw new NotFoundException(`Equipamento com ID "${id}" não encontrado.`);
    }
    return equipment;
  }

  // Atualizar
  async update(id: string, updateEquipmentDto: UpdateEquipmentDto): Promise<Equipment> {
    await this.equipmentsRepository.update(id, updateEquipmentDto);
    return this.findOne(id);
  }

  // Excluir
  async remove(id: string): Promise<void> {
    await this.equipmentsRepository.delete(id);
  }
}
