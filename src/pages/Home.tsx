import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { CheckCircle2, Shield, Zap, User, Lock, Loader2, LogOut, Mail, Calendar, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getProfileDataAction, changePasswordAction } from '@/lib/actions';
import { toast } from 'sonner';
import { changePasswordSchema, type ChangePasswordFormData } from '@/lib/schemas';
import type { User as UserType } from '@/lib/types';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

export default function HomePage() {
    const [user, setUser] = useState<UserType | null>(null);
    const [loading, setLoading] = useState(true);
    const [changingPassword, setChangingPassword] = useState(false);

    const form = useForm<ChangePasswordFormData>({
        resolver: zodResolver(changePasswordSchema),
        defaultValues: {
            password: '',
            newPassword: '',
            confirmNewPassword: '',
        },
    });

    useEffect(() => {
        const fetchProfile = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                const result = await getProfileDataAction();
                if (result.user) {
                    setUser(result.user);
                }
            }
            setLoading(false);
        };
        fetchProfile();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setUser(null);
        toast.info('Logged out successfully');
    };

    const onSubmit = async (data: ChangePasswordFormData) => {
        setChangingPassword(true);
        const result = await changePasswordAction(data.password, data.newPassword);
        if (result.success) {
            toast.success(result.message);
            form.reset();
        } else {
            toast.error(result.message || 'Failed to change password');
        }
        setChangingPassword(false);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
                <div className="space-y-4 text-center">
                    <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto" />
                    <p className="text-muted-foreground animate-pulse">Loading your profile...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 font-sans">
            <div className="container mx-auto px-4 py-12">
                <AnimatePresence mode="wait">
                    {!user ? (
                        <motion.div
                            key="hero"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="text-center mb-16"
                        >
                            <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6 tracking-tight">
                                Authentication System
                            </h1>
                            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                                A premium authentication experience with real-time feedback, smooth animations, and secure API integration. Built for excellence.
                            </p>
                            <div className="flex gap-6 justify-center flex-wrap">
                                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                                    <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 shadow-xl px-8" asChild>
                                        <a href="/login">Sign In</a>
                                    </Button>
                                </motion.div>
                                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                                    <Button size="lg" variant="outline" className="shadow-lg px-8 backdrop-blur-sm" asChild>
                                        <a href="/register">Create Account</a>
                                    </Button>
                                </motion.div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="profile"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="max-w-5xl mx-auto grid md:grid-cols-5 gap-8 mb-16"
                        >
                            {/* Profile Card */}
                            <Card className="md:col-span-2 shadow-2xl border-none bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl overflow-hidden ring-1 ring-black/5 dark:ring-white/10">
                                <div className="h-32 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 w-full" />
                                <CardHeader className="flex flex-col items-center -mt-16 px-6 pb-8">
                                    <div className="relative mb-4 group">
                                        <motion.div
                                            whileHover={{ scale: 1.05 }}
                                            className="relative z-10"
                                        >
                                            {user.photo ? (
                                                <img
                                                    src={user.photo}
                                                    alt={user.name}
                                                    className="w-32 h-32 rounded-3xl border-4 border-white dark:border-gray-900 shadow-2xl object-cover transition-transform duration-300"
                                                />
                                            ) : (
                                                <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-5xl font-bold border-4 border-white dark:border-gray-900 shadow-2xl">
                                                    {user.name.charAt(0)}
                                                </div>
                                            )}
                                            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 border-4 border-white dark:border-gray-900 rounded-full shadow-lg" />
                                        </motion.div>
                                        <div className="absolute inset-0 bg-indigo-400 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
                                    </div>
                                    <div className="text-center">
                                        <CardTitle className="text-3xl font-bold tracking-tight">{user.name}</CardTitle>
                                        <CardDescription className="text-indigo-600 dark:text-indigo-400 font-medium flex items-center justify-center gap-1 mt-1">
                                            <Mail className="w-3 h-3" /> {user.email}
                                        </CardDescription>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-3 px-8 pb-8">
                                    <InfoItem icon={<User className="w-4 h-4" />} label="Gender" value={user.gender} />
                                    <InfoItem icon={<Calendar className="w-4 h-4" />} label="Birth Date" value={user.dateOfBirth} />
                                    <InfoItem icon={<CheckCircle2 className="w-4 h-4" />} label="Joined" value={new Date(user.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })} />
                                </CardContent>
                                <CardFooter className="px-8 pb-8 pt-0">
                                    <Button variant="ghost" onClick={handleLogout} className="w-full gap-2 text-destructive hover:bg-destructive/10 hover:text-destructive transition-all">
                                        <LogOut className="w-4 h-4" /> Sign Out
                                    </Button>
                                </CardFooter>
                            </Card>

                            {/* Change Password Card */}
                            <Card className="md:col-span-3 shadow-2xl border-none bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl ring-1 ring-black/5 dark:ring-white/10">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-3 text-2xl font-bold">
                                        <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600">
                                            <Lock className="w-5 h-5" />
                                        </div>
                                        Account Security
                                    </CardTitle>
                                    <CardDescription>Update your password to keep your account secure</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Form {...form}>
                                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                                            <FormField
                                                control={form.control}
                                                name="password"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Current Password</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="password"
                                                                placeholder="••••••••"
                                                                className="bg-gray-50/50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700"
                                                                disabled={changingPassword}
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <FormField
                                                    control={form.control}
                                                    name="newPassword"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>New Password</FormLabel>
                                                            <FormControl>
                                                                <Input
                                                                    type="password"
                                                                    placeholder="••••••••"
                                                                    className="bg-gray-50/50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700"
                                                                    disabled={changingPassword}
                                                                    {...field}
                                                                />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name="confirmNewPassword"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Confirm New</FormLabel>
                                                            <FormControl>
                                                                <Input
                                                                    type="password"
                                                                    placeholder="••••••••"
                                                                    className="bg-gray-50/50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700"
                                                                    disabled={changingPassword}
                                                                    {...field}
                                                                />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>
                                            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                                                <Button
                                                    type="submit"
                                                    disabled={changingPassword}
                                                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg mt-2"
                                                >
                                                    {changingPassword ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Shield className="w-4 h-4 mr-2" />}
                                                    {changingPassword ? 'Updating...' : 'Update Password'}
                                                </Button>
                                            </motion.div>
                                        </form>
                                    </Form>
                                </CardContent>
                                <CardFooter className="bg-gray-50/50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800 px-8 py-4 text-xs text-muted-foreground flex items-center gap-2">
                                    <Info className="w-3 h-3" />
                                    Your password should be unique and at least 6 characters long.
                                </CardFooter>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Features Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="grid md:grid-cols-3 gap-8 mt-12"
                >
                    <FeatureCard
                        icon={<Zap className="w-6 h-6 text-indigo-500" />}
                        title="Fast & Fluid"
                        description="Experience lightning-fast interactions powered by React 19 and Framer Motion."
                    />
                    <FeatureCard
                        icon={<Shield className="w-6 h-6 text-green-500" />}
                        title="Secure Auth"
                        description="Robust authentication flow using real API integration and industry best practices."
                    />
                    <FeatureCard
                        icon={<CheckCircle2 className="w-6 h-6 text-purple-500" />}
                        title="Real-time Validation"
                        description="Instant feedback with Zod schema validation and interactive toast notifications."
                    />
                </motion.div>
            </div>
        </div>
    );
}

function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
    return (
        <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50/50 dark:bg-gray-800/50 border border-gray-100/50 dark:border-gray-700/50 group hover:border-indigo-200 dark:hover:border-indigo-800 transition-colors">
            <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-white dark:bg-gray-900 shadow-sm text-indigo-500 group-hover:scale-110 transition-transform">
                    {icon}
                </div>
                <span className="text-sm font-medium text-muted-foreground">{label}</span>
            </div>
            <span className="text-sm font-bold capitalize">{value}</span>
        </div>
    );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
    return (
        <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            className="p-8 rounded-3xl bg-white/60 dark:bg-gray-800/60 shadow-xl border border-white dark:border-gray-700 backdrop-blur-sm group transition-all"
        >
            <div className="w-14 h-14 rounded-2xl bg-white dark:bg-gray-900 flex items-center justify-center mb-6 shadow-xl group-hover:shadow-indigo-500/20 transition-all border border-gray-100 dark:border-gray-800">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-3 tracking-tight">{title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
        </motion.div>
    );
}
