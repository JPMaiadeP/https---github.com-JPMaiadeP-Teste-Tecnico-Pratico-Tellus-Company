import { IsNotEmpty, IsUUID } from 'class-validator';

export class CreateReservationDto {
  @IsUUID()
  @IsNotEmpty({ message: 'O ID do funcionário não pode ser vazio.' })
  funcionarioId: string;

  @IsUUID()
  @IsNotEmpty({ message: 'O ID do equipamento não pode ser vazio.' })
  equipamentoId: string;
}