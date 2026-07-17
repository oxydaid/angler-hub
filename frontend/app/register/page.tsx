'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Anchor, ShieldAlert, CheckCircle2 } from 'lucide-react';
import Navbar from '../../components/shared/navbar';
import Footer from '../../components/shared/footer';
import { useAuth } from '../../hooks/useAuth';

const registerSchema = z.object({
  full_name: z.string().min(3, 'Nama lengkap harus terdiri dari minimal 3 karakter'),
  email: z.string().email('Silakan masukkan alamat email yang valid'),
  password: z.string().min(6, 'Kata sandi harus terdiri dari minimal 6 karakter'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Kata sandi tidak cocok",
  path: ['confirmPassword'],
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { register: registerUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const res = await registerUser({
      email: data.email,
      password: data.password,
      full_name: data.full_name,
    });
    setLoading(false);
    if (res.success) {
      setSuccessMsg('Akun kontributor berhasil terdaftar! Mengalihkan ke halaman masuk...');
      setTimeout(() => {
        router.push('/login');
      }, 1500);
    } else {
      setErrorMsg(res.message || 'Pendaftaran gagal. Email mungkin sudah terdaftar.');
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="w-full max-w-md bg-[#111111] border border-[#333333] rounded-lg p-8 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          
          {/* Header */}
          <div className="flex flex-col items-center gap-2 mb-8 text-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#ffd700] bg-[#1a1a1a] shadow-[0_0_10px_rgba(255,215,0,0.15)]">
              <Anchor className="h-5 w-5 text-[#ffd700]" />
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight mt-2">Daftar Kontributor Baru</h2>
            <p className="text-xs text-gray-500">Dapatkan poin reputasi dengan membagikan metrik memancing lokal.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            {errorMsg && (
              <div className="bg-red-500/10 border border-red-500/30 rounded p-3 text-xs text-red-500 flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
            {successMsg && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded p-3 text-xs text-emerald-500 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Nama Lengkap</label>
              <input
                type="text"
                {...register('full_name')}
                className="w-full bg-[#1a1a1a] border border-[#333333] focus:border-[#ffd700] rounded px-3.5 py-2 text-sm text-white focus:outline-none transition-colors"
                placeholder="Budi Santoso"
              />
              {errors.full_name && (
                <span className="text-xs text-red-500 font-semibold">{errors.full_name.message}</span>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Alamat Email</label>
              <input
                type="email"
                {...register('email')}
                className="w-full bg-[#1a1a1a] border border-[#333333] focus:border-[#ffd700] rounded px-3.5 py-2 text-sm text-white focus:outline-none transition-colors"
                placeholder="budi@email.com"
              />
              {errors.email && (
                <span className="text-xs text-red-500 font-semibold">{errors.email.message}</span>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Kata Sandi</label>
              <input
                type="password"
                {...register('password')}
                className="w-full bg-[#1a1a1a] border border-[#333333] focus:border-[#ffd700] rounded px-3.5 py-2 text-sm text-white focus:outline-none transition-colors"
                placeholder="••••••••"
              />
              {errors.password && (
                <span className="text-xs text-red-500 font-semibold">{errors.password.message}</span>
              )}
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Konfirmasi Kata Sandi</label>
              <input
                type="password"
                {...register('confirmPassword')}
                className="w-full bg-[#1a1a1a] border border-[#333333] focus:border-[#ffd700] rounded px-3.5 py-2 text-sm text-white focus:outline-none transition-colors"
                placeholder="••••••••"
              />
              {errors.confirmPassword && (
                <span className="text-xs text-red-500 font-semibold">{errors.confirmPassword.message}</span>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full flex h-10 items-center justify-center bg-gradient-to-r from-[#ffd700] to-[#c9a84c] text-black font-bold text-sm rounded hover:brightness-105 active:scale-99 transition-all cursor-pointer shadow-[0_0_12px_rgba(255,215,0,0.15)] disabled:opacity-50"
            >
              {loading ? 'Mendaftarkan...' : 'Daftar Akun'}
            </button>
          </form>

          {/* Footer Navigation */}
          <div className="border-t border-[#222222] mt-6 pt-6 text-center text-xs text-gray-500">
            <span>Sudah memiliki akun? </span>
            <Link href="/login" className="text-[#ffd700] hover:underline font-semibold cursor-pointer">
              Masuk di Sini
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
