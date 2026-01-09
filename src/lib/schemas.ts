import { z } from 'zod';

/* Login Form Schema */
export const loginSchema = z.object({
    email: z
        .string()
        .min(1, 'Email is required')
        .email('Please enter a valid email address'),
    password: z
        .string()
        .min(6, 'Password must be at least 6 characters')
        .max(100, 'Password is too long'),
});

/* Register Form Schema */
export const registerSchema = z
    .object({
        name: z
            .string()
            .min(2, 'Name must be at least 2 characters')
            .max(50, 'Name is too long')
            .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),
        email: z
            .string()
            .min(1, 'Email is required')
            .email('Please enter a valid email address'),
        password: z
            .string()
            .min(6, 'Password must be at least 6 characters')
            .max(100, 'Password is too long'),
        rePassword: z.string().min(1, 'Please confirm your password'),
        dateOfBirth: z.string().min(1, 'Date of birth is required'),
        gender: z.enum(['male', 'female']),
    })
    .refine((data) => data.password === data.rePassword, {
        message: "Passwords don't match",
        path: ['rePassword'],
    });

/* Change Password Form Schema */
export const changePasswordSchema = z
    .object({
        password: z.string().min(1, 'Current password is required'),
        newPassword: z
            .string()
            .min(6, 'New password must be at least 6 characters')
            .max(100, 'New password is too long'),
        confirmNewPassword: z.string().min(1, 'Please confirm your new password'),
    })
    .refine((data) => data.newPassword === data.confirmNewPassword, {
        message: "New passwords don't match",
        path: ['confirmNewPassword'],
    });

/* TypeScript types inferred from schemas */
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;
