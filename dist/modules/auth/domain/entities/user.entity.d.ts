import { Email } from '../value-objects/email.value-object';
export declare class User {
    private _id;
    private _name;
    private _email;
    private _passwordHash;
    private _createdAt;
    private _updatedAt;
    constructor(id: string, name: string, email: Email, passwordHash: string, createdAt?: Date, updatedAt?: Date);
    static create(id: string, name: string, email: Email, passwordHash: string, createdAt?: Date, updatedAt?: Date): User;
    get id(): string;
    get name(): string;
    get email(): Email;
    get passwordHash(): string;
    get createdAt(): Date;
    get updatedAt(): Date;
    set name(name: string);
    set passwordHash(passwordHash: string);
    updateName(name: string): void;
    updatePassword(newPasswordHash: string): void;
}
