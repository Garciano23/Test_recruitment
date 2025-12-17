"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserPrismaMapper = void 0;
const user_entity_1 = require("../../domain/entities/user.entity");
const email_value_object_1 = require("../../domain/value-objects/email.value-object");
class UserPrismaMapper {
    static toDomain(prismaUser) {
        return new user_entity_1.User(prismaUser.id, prismaUser.name, new email_value_object_1.Email(prismaUser.email), prismaUser.passwordHash, prismaUser.createdAt, prismaUser.updatedAt);
    }
    static toPersistence(user) {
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
exports.UserPrismaMapper = UserPrismaMapper;
//# sourceMappingURL=user-prisma-dto.js.map