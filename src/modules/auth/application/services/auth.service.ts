import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { IUserRepository } from '@modules/auth/domain/repositories/user-repository.interface';
import { Email } from '@modules/auth/domain/value-objects/email.value-object';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const emailObj = Email.create(email);
    const user = await this.userRepository.findByEmail(emailObj);
    if (user && (await bcrypt.compare(password, user.passwordHash))) {
      const { passwordHash, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { email: user.email.value, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
