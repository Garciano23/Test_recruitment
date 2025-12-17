import { PrismaService } from '../prisma.service';
import { IUserRepository } from '@modules/auth/domain/repositories/user-repository.interface';
import { User } from '@modules/auth/domain/entities/user.entity';
import { Email } from '@modules/auth/domain/value-objects/email.value-object';
export declare class PrismaUserRepository implements IUserRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findByEmail(email: Email): Promise<User | null>;
    findById(id: string): Promise<User | null>;
    create(userData: {
        name: string;
        email: Email;
        passwordHash: string;
    }): Promise<User>;
    update(user: User): Promise<void>;
    delete(id: string): Promise<void>;
}
