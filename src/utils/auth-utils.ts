import { PasswordRequirements } from "@/types/auth";

export function getPasswordRequirements(password: string): PasswordRequirements {
    return {
        isMinLength: password.length >= 8,
        hasUppercaseLetter: /[A-Z]/.test(password),
        hasLowercaseLetter: /[a-z]/.test(password),
        hasNumber: /[0-9]/.test(password),
        hasSymbol: /[^A-Za-z0-9]/.test(password),
        hasNoSpaces: !/\s/.test(password),
    };
};

export function getPasswordValid(password: string): boolean {
    const passwordRequirements = getPasswordRequirements(password);
    return Object.values(passwordRequirements).every(Boolean);
};

export function getEmailValid(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}