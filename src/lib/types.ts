/* Authentication Action State Types */
export type ActionState = {
    success: boolean;
    message?: string;
    errors?: Record<string, string[]>;
    data?: unknown;
};

/* User Type */
export type User = {
    _id: string;
    name: string;
    email: string;
    dateOfBirth: string;
    gender: 'male' | 'female';
    photo: string;
    createdAt: string;
};

/* Auth Response Type */
export type AuthResponse = {
    message: string;
    error?: string;
    token?: string;
    user?: User;
};

/* API Error Response */
export type ApiErrorResponse = {
    message: string;
};
