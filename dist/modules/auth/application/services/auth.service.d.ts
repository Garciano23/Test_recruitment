import { JwtService } from '@nestjs/jwt';
import { IUserRepository } from '@modules/auth/domain/repositories/user-repository.interface';
export declare class AuthService {
    private readonly userRepository;
    private readonly jwtService;
    constructor(userRepository: IUserRepository, jwtService: JwtService);
    validateUser(email: string, password: string): Promise<any>;
    login(user: any): Promise<{
        access_token: string;
    }>;
}
