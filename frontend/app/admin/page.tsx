'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '../../hooks/useAuth';
import { apiService } from '../../lib/api';
import { 
  ShieldCheck, 
  Database, 
  Users, 
  MapPin, 
  Flame, 
  AlertTriangle, 
  ListTodo, 
  Activity
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { user } = useAuth();

  const [dbStats, setDbStats] = useState({ fishes: 0, spots: 0, baits: 0, users: 0 });

  useEffect(() => {
    if (user) {
      apiService.getAdminStats()
        .then(res => {
          if (res.success && res.data) {
            setDbStats({
              fishes: res.data.total_fishes || 0,
              spots: res.data.total_spots || 0,
              baits: res.data.total_baits || 0,
              users: res.data.total_users || 0
            });
          }
        })
        .catch(console.error);
    }
  }, [user]);

  const stats = [
    { label: 'Total Spesies Ikan', value: dbStats.fishes, icon: Database, color: '#ffd700' },
    { label: 'Total Spot Mancing', value: dbStats.spots, icon: MapPin, color: '#ffd700' },
    { label: 'Total Umpan', value: dbStats.baits, icon: Flame, color: '#c9a84c' },
    { label: 'Pengguna Terdaftar', value: dbStats.users, icon: Users, color: '#c9a84c' },
  ];

  const contentHealth = [
    { message: 'Spot tanpa pemetaan koordinat', count: 2, severity: 'high' },
    { message: 'Spesies ikan tanpa relasi resep umpan', count: 5, severity: 'medium' },
    { message: 'Spot mancing tanpa foto sampul', count: 3, severity: 'low' },
  ];

  const recentActivities = [
    { user: 'Budi_Santoso', action: 'Mengajukan suntingan harga tiket Karangkates', time: '12 menit yang lalu' },
    { user: 'SamAngler', action: 'Mengajukan spot baru: Golden Fish Pujon', time: '45 menit yang lalu' },
    { user: 'Sistem', action: 'Memperbarui otomatis berkas sitemap.xml', time: '2 jam yang lalu' },
  ];

  if (!user) return null;

  return (
    <div className="flex flex-col gap-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#222222] pb-6 mb-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            <ShieldCheck className="h-7 w-7 text-[#ffd700]" />
            Panel Kontrol Admin
          </h1>
          <p className="text-gray-400 text-sm mt-1.5">
            Ikhtisar metrik kesehatan basis data, antrean pengajuan kontributor, dan log telemetri.
          </p>
        </div>

        <Link 
          href="/admin/submissions"
          className="flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#ffd700] to-[#c9a84c] px-4 py-2 text-xs font-bold text-black hover:brightness-105 active:scale-95 transition-all shadow-[0_0_10px_rgba(255,215,0,0.2)] cursor-pointer"
        >
          <ListTodo className="h-4 w-4 shrink-0" />
          Tinjau Antrean Pengajuan
        </Link>
      </div>

      {/* Statistic metrics grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-[#111111] border border-[#222] p-6 rounded-lg flex flex-col gap-2 shadow-sm">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">{stat.label}</span>
                <Icon className="h-4.5 w-4.5" style={{ color: stat.color }} />
              </div>
              <span className="text-2xl font-extrabold text-white mt-2">{stat.value}</span>
            </div>
          );
        })}
      </div>

      {/* Navigation management */}
      <div className="mb-4">
        <h2 className="text-base font-bold text-white mb-4 uppercase tracking-wider">Kelola Data</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Link href="/admin/fishes" className="bg-[#111111] border border-[#333] hover:border-[#ffd700] p-6 rounded-lg text-center transition-all group">
            <Database className="h-8 w-8 text-[#ffd700] mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <span className="font-bold text-sm text-gray-200 block">Spesies Ikan</span>
          </Link>
          <Link href="/admin/baits" className="bg-[#111111] border border-[#333] hover:border-[#ffd700] p-6 rounded-lg text-center transition-all group">
            <Flame className="h-8 w-8 text-[#ffd700] mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <span className="font-bold text-sm text-gray-200 block">Umpan Mancing</span>
          </Link>
          <Link href="/admin/spots" className="bg-[#111111] border border-[#333] hover:border-[#ffd700] p-6 rounded-lg text-center transition-all group">
            <MapPin className="h-8 w-8 text-[#ffd700] mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <span className="font-bold text-sm text-gray-200 block">Spot Mancing</span>
          </Link>
          {user.role === 'admin' && (
            <Link href="/admin/users" className="bg-[#111111] border border-[#333] hover:border-[#ffd700] p-6 rounded-lg text-center transition-all group">
              <Users className="h-8 w-8 text-[#ffd700] mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-sm text-gray-200 block">Pengguna & Peran</span>
            </Link>
          )}
        </div>
      </div>

      {/* Dashboard Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Content health card */}
        <div className="lg:col-span-6 bg-[#111111] border border-[#333333] rounded-lg p-6">
          <div className="flex items-center gap-2 mb-6 border-b border-[#222222] pb-2">
            <AlertTriangle className="h-5 w-5 text-[#ffd700]" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Kesehatan Konten Database
            </h3>
          </div>

          <div className="flex flex-col gap-4">
            {contentHealth.map((item, index) => (
              <div key={index} className="bg-[#1a1a1a] border border-[#222222] p-4 rounded-lg flex items-center justify-between gap-4">
                <span className="text-xs text-gray-300 font-semibold">{item.message}</span>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                  item.severity === 'high' ? 'bg-red-500/10 border-red-500/30 text-red-500' :
                  item.severity === 'medium' ? 'bg-[#ffd700]/10 border-[#ffd700]/30 text-[#ffd700]' :
                  'bg-gray-500/10 border-gray-500/30 text-gray-400'
                }`}>
                  {item.count} masalah
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Audit logs / recent activities */}
        <div className="lg:col-span-6 bg-[#111111] border border-[#333333] rounded-lg p-6">
          <div className="flex items-center gap-2 mb-6 border-b border-[#222222] pb-2">
            <Activity className="h-5 w-5 text-[#ffd700]" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Log Aktivitas Terbaru
            </h3>
          </div>

          <div className="flex flex-col gap-4">
            {recentActivities.map((act, i) => (
              <div key={i} className="flex justify-between items-start gap-4 text-xs">
                <div className="flex flex-col gap-0.5">
                  <span className="font-semibold text-white">{act.user}</span>
                  <span className="text-gray-400">{act.action}</span>
                </div>
                <span className="text-[10px] text-gray-600 shrink-0 font-mono">{act.time}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
