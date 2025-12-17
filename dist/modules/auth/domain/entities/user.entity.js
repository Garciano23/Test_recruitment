"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(id, name, email, passwordHash, createdAt, updatedAt) {
        this._id = id;
        this._name = name;
        this._email = email;
        this._passwordHash = passwordHash;
        this._createdAt = createdAt || new Date();
        this._updatedAt = updatedAt || new Date();
    }
    static create(id, name, email, passwordHash, createdAt, updatedAt) {
        return new User(id, name, email, passwordHash, createdAt, updatedAt);
    }
    get id() {
        return this._id;
    }
    get name() {
        return this._name;
    }
    get email() {
        return this._email;
    }
    get passwordHash() {
        return this._passwordHash;
    }
    get createdAt() {
        return this._createdAt;
    }
    get updatedAt() {
        return this._updatedAt;
    }
    set name(name) {
        if (!name || name.trim().length === 0) {
            throw new Error('Name cannot be empty');
        }
        this._name = name;
        this._updatedAt = new Date();
    }
    set passwordHash(passwordHash) {
        if (!passwordHash || passwordHash.length < 8) {
            throw new Error('Password must be at least 8 characters long');
        }
        this._passwordHash = passwordHash;
        this._updatedAt = new Date();
    }
    updateName(name) {
        this.name = name;
    }
    updatePassword(newPasswordHash) {
        this.passwordHash = newPasswordHash;
    }
}
exports.User = User;
//# sourceMappingURL=user.entity.js.map