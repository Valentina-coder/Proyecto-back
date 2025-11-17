import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
// import { AuthModule } from './auth/auth.module';
// import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      // --- Esto es lo que cambia ---
      type: 'mysql', // Le decimos a TypeORM que usamos MySQL
      host: 'localhost',// XAMPP corre en tu máquina local
      port: 3307, // El puerto por defecto de MySQL en XAMPP
      username: 'root', // El usuario por defecto de XAMPP
      password: '', // La contraseña por defecto de XAMPP (generalmente vacía)
      database: 'base_de_datos', // <-- DEBES crear esta BD en phpMyAdmin
      // --- Fin de los cambios ---

      autoLoadEntities: true, // Carga automáticamente las entidades (tablas)
      synchronize: true, // Sincroniza el código con la BD (solo para desarrollo)
    }),
    // UsersModule, // Los módulos que creemos
    // AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}