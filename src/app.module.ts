import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'seu_usuario_postgres',
      password: 'sua_senha_postgres',
      database: 'reservas_db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // Em desenvolvimento, sincroniza o schema. Em produção, use migrations.
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}