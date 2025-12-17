import { User } from '@modules/auth/domain/entities/user.entity';
export declare class UserPrismaMapper {
    static toDomain(prismaUser: any): User;
    static toPersistence(user: User): any;
}
