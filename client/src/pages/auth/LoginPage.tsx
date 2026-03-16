import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Button from '../../components/ui/Button';
import { authService } from '../../services/auth.service';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES } from '../../constants/routes';

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

type FormValues = z.infer<typeof schema>;

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    try {
      const { token, user } = await authService.login(values.email, values.password);
      login(token, user);
      toast.success(`Welcome back, ${user.fullName.split(' ')[0]}!`);
      navigate(ROUTES.dashboard, { replace: true });
    } catch (error: any) {
      const message = error?.message || 'Invalid email or password';
      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      <div className="hidden md:flex w-2/5 relative overflow-hidden items-center justify-center bg-gradient-to-br from-primary-600 to-secondary-600 text-white">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 px-10 space-y-6"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-white/10 flex items-center justify-center">
              <span className="text-2xl">🎓</span>
            </div>
            <span className="font-display text-2xl tracking-tight">AcadReg</span>
          </div>
          <h1 className="font-display text-4xl leading-tight">
            Your academic journey
            <br />
            starts here.
          </h1>
          <p className="text-sm text-blue-100 max-w-sm">
            Browse courses, enroll instantly, and stay on top of your semester with a modern
            academic workspace.
          </p>
        </motion.div>
      </div>

      <motion.div
        className="flex-1 flex items-center justify-center px-4 py-10"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="w-full max-w-md">
          <div className="mb-8 space-y-2">
            <h2 className="font-display text-3xl text-slate-900">Welcome back</h2>
            <p className="text-slate-500">Sign in to your AcadReg account</p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                {...register('email')}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-surface px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
                placeholder="you@example.edu"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Password</label>
              <input
                type="password"
                {...register('password')}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-surface px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
              )}
            </div>
            <Button type="submit" className="w-full" loading={isSubmitting}>
              Sign in
            </Button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;

