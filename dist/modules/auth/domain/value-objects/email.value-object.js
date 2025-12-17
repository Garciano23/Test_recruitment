"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Email = void 0;
class Email {
    constructor(email) {
        if (!this.isValid(email)) {
            throw new Error('Invalid email format');
        }
        this._value = email.toLowerCase();
    }
    get value() {
        return this._value;
    }
    isValid(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    equals(other) {
        return this._value === other.value;
    }
    toString() {
        return this._value;
    }
    static create(email) {
        return new Email(email);
    }
}
exports.Email = Email;
//# sourceMappingURL=email.value-object.js.map