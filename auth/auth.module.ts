import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module'; // 1. Importamos UsersModule
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    UsersModule, // 2. Añadimos UsersModule a los imports
    PassportModule,
    JwtModule.register({
      // ¡IMPORTANTE! Cambia esto y ponlo en un archivo .env
      secret: 'Mjhksdfwo234',
      signOptions: { expiresIn: '1h' }, // El token expira en 1 hora
    }),
  ],
  providers: [AuthService], // (Luego añadiremos las 'Strategies' aquí)
  controllers: [AuthController],
})
export class AuthModule {}