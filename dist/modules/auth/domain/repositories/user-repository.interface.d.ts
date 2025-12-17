import { User } from '../entities/user.entity';
import { Email } from '../value-objects/email.value-object';
export interface IUserRepository {
    findByEmail(email: Email): Promise<User | null>;
    findById(id: string): Promise<User | null>;
    create(user: {
        name: string;
        email: Email;
        passwordHash: string;
    }): Promise<User>;
    update(user: User): Promise<void>;
    delete(id: string): Promise<void>;
}
