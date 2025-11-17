import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService, // Inyectamos el servicio de Usuarios
    private jwtService: JwtService, // Inyectamos el servicio de JWT
  ) {}

  /**
   * Valida si el email y la contraseña coinciden.
   */
  async validateUser(email: string, pass: string): Promise<any> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const user = await this.usersService.findOneByEmail(email);

    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    if (user && (await user.validatePassword(pass))) {
      // Si la validación es exitosa, devolvemos el usuario sin el password
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unused-vars
      const { password, ...result } = user;
      return result;
    }
    // Si la validación falla
    return null;
  }

  /**
   * Genera un Access Token (JWT) para un usuario validado.
   */
  login(user: any) {
    // El 'payload' es la información que guardaremos dentro del token.
    // NUNCA guardes información sensible aquí (ej. contraseñas).
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const payload = { email: user.email, sub: user.id };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
        id: user.id,
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
        email: user.email,
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
        nombre: user.nombre,
      },
    };
  }
}
