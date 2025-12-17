import { User } from '@modules/auth/domain/entities/user.entity';
import { Email } from '@modules/auth/domain/value-objects/email.value-object';

export class UserPrismaMapper {
  public static toDomain(prismaUser: any): User {
    return new User(
      prismaUser.id,
      prismaUser.name,
      new Email(prismaUser.email),
      prismaUser.passwordHash,
      prismaUser.createdAt,
      prismaUser.updatedAt
    );
  }

  public static toPersistence(user: User): any {
    return {
      id: user.id,
      name: user.name,
      email: user.email.value,
      passwordHash: user.passwordHash,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
