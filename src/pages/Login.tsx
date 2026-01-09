import { useActionState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { loginSchema, type LoginFormData } from '@/lib/schemas';
import { loginAction } from '@/lib/actions';
import type { ActionState } from '@/lib/types';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const initialState: ActionState = {
    success: false,
};

const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.4,
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
};

export default function LoginPage() {
    const navigate = useNavigate();
    const [state, formAction, isPending] = useActionState(loginAction, initialState);

    const form = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    });

    // Handle server-side validation errors and toasts
    useEffect(() => {
        if (state.errors) {
            Object.entries(state.errors).forEach(([field, messages]) => {
                form.setError(field as keyof LoginFormData, {
                    type: 'server',
                    message: messages[0],
                });
            });
        }
        if (state.message && !state.success) {
            toast.error(state.message);
        }
    }, [state.errors, state.message, state.success, form]);

    // Handle successful login
    useEffect(() => {
        if (state.success) {
            toast.success(state.message || 'Login successful!');
            setTimeout(() => {
                navigate('/');
            }, 500);
        }
    }, [state.success, state.message, navigate]);

    const onSubmit = async (data: LoginFormData) => {
        const formData = new FormData();
        formData.append('email', data.email);
        formData.append('password', data.password);
        formAction(formData);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4 font-sans">
            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="w-full max-w-md"
            >
                <Card className="shadow-2xl border-none bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
                    <CardHeader className="space-y-1">
                        <CardTitle className="text-3xl font-bold text-center bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            Welcome Back
                        </CardTitle>
                        <CardDescription className="text-center text-gray-500 dark:text-gray-400">
                            Please enter your credentials to log in
                        </CardDescription>
                    </CardHeader>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)}>
                            <CardContent className="space-y-4">
                                {/* Email Field */}
                                <motion.div variants={itemVariants}>
                                    <FormField
                                        control={form.control}
                                        name="email"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Email</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        type="email"
                                                        placeholder="john@example.com"
                                                        className="transition-all duration-200 focus:scale-[1.01]"
                                                        disabled={isPending}
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </motion.div>

                                {/* Password Field */}
                                <motion.div variants={itemVariants}>
                                    <FormField
                                        control={form.control}
                                        name="password"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Password</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        type="password"
                                                        placeholder="••••••••"
                                                        className="transition-all duration-200 focus:scale-[1.01]"
                                                        disabled={isPending}
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </motion.div>

                            </CardContent>
                            <CardFooter className="flex flex-col space-y-4">
                                <motion.div
                                    className="w-full"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <Button
                                        type="submit"
                                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg"
                                        disabled={isPending}
                                    >
                                        {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                        {isPending ? 'Logging in...' : 'Sign In'}
                                    </Button>
                                </motion.div>
                                <p className="text-sm text-center text-muted-foreground">
                                    Don't have an account?{' '}
                                    <a
                                        href="/register"
                                        className="text-primary hover:underline font-medium"
                                    >
                                        Create one
                                    </a>
                                </p>
                            </CardFooter>
                        </form>
                    </Form>
                </Card>
            </motion.div>
        </div>
    );
}
