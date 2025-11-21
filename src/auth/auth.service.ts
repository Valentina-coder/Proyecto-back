import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findOneByEmail(email);

    if (user && user.validatePassword(pass)) {
      // 1. Separamos el password del resto de los datos
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...result } = user;
      // 2. Retornamos solo el resto (result)
      return result;
    }
    return null;
  }

  // 👇 AQUÍ ESTÁ EL CAMBIO CLAVE
  // En vez de (user: any), le decimos exactamente qué campos esperamos.
  login(user: { email: string; id: number }) {
    const payload = { username: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}