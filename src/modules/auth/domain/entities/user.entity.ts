import { Email } from '../value-objects/email.value-object';

export class User {
  private _id: string;
  private _name: string;
  private _email: Email;
  private _passwordHash: string;
  private _createdAt: Date;
  private _updatedAt: Date;

  constructor(
    id: string,
    name: string,
    email: Email,
    passwordHash: string,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    this._id = id;
    this._name = name;
    this._email = email;
    this._passwordHash = passwordHash;
    this._createdAt = createdAt || new Date();
    this._updatedAt = updatedAt || new Date();
  }

  // Factory method
  public static create(
    id: string,
    name: string,
    email: Email,
    passwordHash: string,
    createdAt?: Date,
    updatedAt?: Date,
  ): User {
    return new User(id, name, email, passwordHash, createdAt, updatedAt);
  }

  // Getters
  get id(): string {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  get email(): Email {
    return this._email;
  }

  get passwordHash(): string {
    return this._passwordHash;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  // Setters with validation
  set name(name: string) {
    if (!name || name.trim().length === 0) {
      throw new Error('Name cannot be empty');
    }
    this._name = name;
    this._updatedAt = new Date();
  }

  set passwordHash(passwordHash: string) {
    if (!passwordHash || passwordHash.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }
    this._passwordHash = passwordHash;
    this._updatedAt = new Date();
  }

  // Methods
  public updateName(name: string): void {
    this.name = name;
  }

  public updatePassword(newPasswordHash: string): void {
    this.passwordHash = newPasswordHash;
  }

}
