import { z } from 'zod';
import type { ActionState, AuthResponse, User } from './types';
import { loginSchema, registerSchema } from './schemas';

const API_BASE_URL = 'https://linked-posts.routemisr.com/users';

/* Sign In Action */
export async function loginAction(
    _prevState: ActionState,
    formData: FormData
): Promise<ActionState> {
    try {
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;

        // Validating with Zod
        const validatedData = loginSchema.parse({ email, password });

        const response = await fetch(`${API_BASE_URL}/signin`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(validatedData),
        });

        const result: AuthResponse = await response.json();
        console.log(result);
        if (!response.ok) {
            return {
                success: false,
                message: result.error || 'Login failed',
            };
        }

        // Store token in localStorage 
        if (typeof window !== 'undefined' && result.token) {
            localStorage.setItem('token', result.token);
        }

        return {
            success: true,
            message: 'Login successful!',
            data: result,
        };
    } catch (error: unknown) {
        if (error instanceof z.ZodError) {
            const fieldErrors: Record<string, string[]> = {};
            error.issues.forEach((issue) => {
                const field = issue.path[0] as string;
                if (!fieldErrors[field]) fieldErrors[field] = [];
                fieldErrors[field].push(issue.message);
            });
            return {
                success: false,
                message: 'Validation failed',
                errors: fieldErrors,
            };
        }

        return {
            success: false,
            message: error instanceof Error ? error.message : 'An unexpected error occurred',
        };
    }
}

/* Sign Up Action */
export async function registerAction(
    _prevState: ActionState,
    formData: FormData
): Promise<ActionState> {
    try {
        const rawData = {
            name: formData.get('name') as string,
            email: formData.get('email') as string,
            password: formData.get('password') as string,
            rePassword: formData.get('rePassword') as string,
            dateOfBirth: formData.get('dateOfBirth') as string,
            gender: formData.get('gender') as string,
        };

        // Validating with Zod
        const validatedData = registerSchema.parse(rawData);

        const response = await fetch(`${API_BASE_URL}/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(validatedData),
        });

        const result: AuthResponse = await response.json();
        console.log(response);
        if (!response.ok) {
            if (response.status === 401) {
                return {
                    success: false,
                    message: "Password must contain at least one uppercase letter, one lowercase letter, one digit, and one special character",
                };
            }
            return {
                success: false,
                message: result.error || 'Registration failed',
            };
        }

        return {
            success: true,
            message: 'Registration successful! You can now log in.',
            data: result,
        };
    } catch (error: unknown) {
        if (error instanceof z.ZodError) {
            const fieldErrors: Record<string, string[]> = {};
            error.issues.forEach((issue) => {
                const field = issue.path[0] as string;
                if (!fieldErrors[field]) fieldErrors[field] = [];
                fieldErrors[field].push(issue.message);
            });
            return {
                success: false,
                message: 'Validation failed',
                errors: fieldErrors,
            };
        }

        return {
            success: false,
            message: error instanceof Error ? error.message : 'An unexpected error occurred',
        };
    }
}

/* Change Password Action */
export async function changePasswordAction(
    password: string,
    newPassword: string
): Promise<ActionState> {
    try {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
        if (!token) {
            return { success: false, message: 'Not authenticated' };
        }

        const response = await fetch(`${API_BASE_URL}/change-password`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'token': token,
            },
            body: JSON.stringify({ password, newPassword }),
        });

        const result = await response.json();

        if (!response.ok) {
            return {
                success: false,
                message: result.message || 'Failed to change password',
            };
        }

        return {
            success: true,
            message: 'Password changed successfully',
        };
    } catch (error: unknown) {
        return {
            success: false,
            message: error instanceof Error ? error.message : 'An unexpected error occurred',
        };
    }
}

/* Get Profile Data Action */
export async function getProfileDataAction(): Promise<{ user?: User; message?: string }> {
    try {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
        if (!token) {
            throw new Error('Not authenticated');
        }

        const response = await fetch(`${API_BASE_URL}/profile-data`, {
            method: 'GET',
            headers: {
                'token': token,
            },
        });

        const result = await response.json();

        if (!response.ok || result.message !== 'success') {
            throw new Error(result.message || 'Failed to fetch profile data');
        }

        return { user: result.user };
    } catch (error: unknown) {
        return { message: error instanceof Error ? error.message : 'An error occurred' };
    }
}
