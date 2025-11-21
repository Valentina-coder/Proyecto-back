import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
// 👇 1. Descomentamos estos imports para que funcione el Login y Usuarios
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { EncomiendaModule } from './encomienda/encomienda.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: '127.0.0.1',
      port: 3307,
      username: 'root',
      password: '',
      database: 'dinobox_db',
      autoLoadEntities: true,
      synchronize: true,
    }),
    EncomiendaModule,
    UsersModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}