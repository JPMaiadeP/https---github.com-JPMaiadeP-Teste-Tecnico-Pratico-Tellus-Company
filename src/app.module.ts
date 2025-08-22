import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EquipmentsModule } from './equipments/equipments.module';
import { EmployeesModule } from './employees/employees.module';
import { ReservationsModule } from './reservations/reservations.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'admin123',
      database: 'reservas_db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // Em desenvolvimento, sincroniza o schema. Em produção, use migrations.
    }),
    EquipmentsModule,
    EmployeesModule,
    ReservationsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}