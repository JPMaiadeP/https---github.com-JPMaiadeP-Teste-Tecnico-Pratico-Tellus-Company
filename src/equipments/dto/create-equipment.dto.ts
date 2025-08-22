import { IsString, IsNotEmpty, IsEnum } from 'class-validator';
import { EquipmentStatus } from '../equipment.entity';

export class CreateEquipmentDto {
  @IsString({ message: 'O nome deve ser uma string.' })
  @IsNotEmpty({ message: 'O nome não pode ser vazio.' })
  nome: string;

  @IsString({ message: 'A categoria deve ser uma string.' })
  @IsNotEmpty({ message: 'A categoria não pode ser vazia.' })
  categoria: string;

  @IsEnum(EquipmentStatus)
  @IsNotEmpty({ message: 'O status não pode ser vazio.' })
  status: EquipmentStatus;
}