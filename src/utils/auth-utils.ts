import { PasswordRequirements } from "@/types/auth";

export function getPasswordRequirements(password: string): PasswordRequirements {
    /* Requirements are broken up into parts so we can provide live feedback that
       lets the user know if they have satisfied each part. */
    return {
        isTargetLength: (password.length >= 8) && (password.length <= 128),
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

export function getUsernameValid(username: string): boolean {
    /* Prevent user from entering only multiple spaces like "   " as a username. */
    const trimmedUsername = username.trim();

    /* 3-30 characters. Letters, numbers, underscores, and hyphens are allowed. */
    return (
        trimmedUsername.length >= 3 &&
        trimmedUsername.length <= 30 &&
        /^[A-Za-z0-9_-]+$/.test(trimmedUsername)
    );
}

export function getDisplayNameValid(displayName: string): boolean {
    /* Prevent user from entering only multiple spaces like "   " as a display name. */
    const trimmedDisplayName = displayName.trim();

    /* 1-30 characters. Letters, numbers, spaces, underscores, hyphens, and apostrophes are allowed. */
    return (
        trimmedDisplayName.length >= 1 &&
        trimmedDisplayName.length <= 30 &&
        /^[A-Za-z0-9 _'-]+$/.test(trimmedDisplayName)
    );
}