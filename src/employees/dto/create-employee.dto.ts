import { IsString, IsNotEmpty } from 'class-validator';

export class CreateEmployeeDto {
  @IsString({ message: 'O nome deve ser uma string.' })
  @IsNotEmpty({ message: 'O nome não pode ser vazio.' })
  nome: string; // 

  @IsString({ message: 'O departamento deve ser uma string.' })
  @IsNotEmpty({ message: 'O departamento não pode ser vazio.' })
  departamento: string; // 
}