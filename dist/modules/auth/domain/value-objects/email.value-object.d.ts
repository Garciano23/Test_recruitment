export declare class Email {
    private readonly _value;
    constructor(email: string);
    get value(): string;
    private isValid;
    equals(other: Email): boolean;
    toString(): string;
    static create(email: string): Email;
}
