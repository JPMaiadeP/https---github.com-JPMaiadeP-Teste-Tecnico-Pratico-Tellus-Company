import { Controller, Get, Post, Body, Patch, Param, Delete, Query, HttpCode, HttpStatus} from '@nestjs/common';
import { EquipmentsService } from './equipments.service';
import { CreateEquipmentDto } from './dto/create-equipment.dto';
import { UpdateEquipmentDto } from './dto/update-equipment.dto';

@Controller('equipments')
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  //Endpoint para cadastrar um novo equipamento
  @Post()
  create(@Body() createEquipmentDto: CreateEquipmentDto) {
    return this.equipmentsService.create(createEquipmentDto);
  }

  //Endpoint para listar os equipamentos
  @Get()
  findAll(@Query('categoria') categoria?: string, @Query('status') status?: string) {
    return this.equipmentsService.findAll(categoria, status);
  }

  //Endpoint para recuperar um equipamento pelo seu ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.equipmentsService.findOne(id);
  }

  //Endpoint para atualizar um equipamento
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEquipmentDto: UpdateEquipmentDto) {
    return this.equipmentsService.update(id, updateEquipmentDto);
  }

  //Endpoint para excluir um equipamento
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.equipmentsService.remove(id);
  }
}
