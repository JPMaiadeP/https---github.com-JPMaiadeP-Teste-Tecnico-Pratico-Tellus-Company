// src/employees/employees.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { Employee } from './entities/employee.entity';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private employeesRepository: Repository<Employee>,
  ) {}

  // Cadastrar
  create(createEmployeeDto: CreateEmployeeDto): Promise<Employee> {
    const employee = this.employeesRepository.create(createEmployeeDto);
    return this.employeesRepository.save(employee);
  }

  // Listar todos com filtros
  findAll(nome?: string): Promise<Employee[]> {
    if (nome) {
      return this.employeesRepository.find({
        where: { nome: Like(`%${nome}%`) },
      });
    }
    return this.employeesRepository.find();
  }

  // Recuperar por ID
  async findOne(id: string): Promise<Employee> {
    const employee = await this.employeesRepository.findOneBy({ id });
    if (!employee) {
      throw new NotFoundException(`Funcionário com ID "${id}" não encontrado.`);
    }
    return employee;
  }

  // Atualizar
  async update(id: string, updateEmployeeDto: UpdateEmployeeDto): Promise<Employee> {
    const employee = await this.employeesRepository.preload({
      id: id,
      ...updateEmployeeDto,
    });
    if (!employee) {
      throw new NotFoundException(`Funcionário com ID "${id}" não encontrado.`);
    }
    return this.employeesRepository.save(employee);
  }

  // Excluir 
  async remove(id: string): Promise<void> {
    const result = await this.employeesRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Funcionário com ID "${id}" não encontrado.`);
    }
  }
}