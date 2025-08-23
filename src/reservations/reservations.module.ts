
import { Module } from '@nestjs/common';
import { ReservationsService } from './reservations.service';
import { ReservationsController } from './reservations.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reservation } from './reservation.entity';
import { Equipment } from '../equipments/equipment.entity';
import { Employee } from '../employees/employee.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Reservation, Equipment, Employee])],
  controllers: [ReservationsController],
  providers: [ReservationsService],
})
export class ReservationsModule {}