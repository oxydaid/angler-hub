'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../../components/shared/navbar';
import Footer from '../../components/shared/footer';
import { useAuth } from '../../hooks/useAuth';
import { apiService } from '../../lib/api';
import ImageUpload from '../../components/ui/ImageUpload';
import { 
  Compass, 
  Flame, 
  Star, 
  ShieldCheck, 
  Clock, 
  CheckCircle, 
  XCircle, 
  LogOut,
  User as UserIcon,
  X,
  Loader2,
  AlertTriangle
} from 'lucide-react';

export default function ContributorProfilePage() {
  const router = useRouter();
  const { user, checkingSession, logout, refetch } = useAuth();

  // Edit profile states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editName, setEditName] = useState('');
  const [editAvatar, setEditAvatar] = useState('');
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!checkingSession && !user) {
      router.push('/login');
    }
  }, [user, checkingSession, router]);

  const profile = {
    role: user?.role === 'admin' ? 'Administrator' : user?.role === 'moderator' ? 'Moderator' : 'Anggota Kontributor',
    reputationPoints: 120,
    stats: {
      fishSubmitted: 4,
      baitSubmitted: 2,
      spotsSubmitted: 6,
      approved: 10,
      rejected: 2,
      pending: 1,
    },
    badges: [
      { name: 'Pemburu Spot', desc: 'Mengirimkan 5+ spot mancing yang disetujui', icon: Compass, color: '#ffd700' },
      { name: 'Spesialis Umpan', desc: 'Menyediakan 2+ resep umpan yang detail', icon: Flame, color: '#c9a84c' },
      { name: 'Kontributor Aktif', desc: 'Anggota aktif bulan ini', icon: Star, color: '#ffd700' },
    ],
    history: [
      { id: '1', type: 'Pengajuan Spot', name: 'Pemancingan Golden Fish Pujon', date: '18 Juni 2026', status: 'pending' },
      { id: '2', type: 'Resep Umpan', name: 'Esens Pandan Wangi', date: '14 Juni 2026', status: 'approved' },
      { id: '3', type: 'Pengajuan Spot', name: 'Muara Kondang Merak (Spot Barramundi)', date: '09 Juni 2026', status: 'approved' },
      { id: '4', type: 'Pengajuan Spesies', name: 'Piranha (Laporan Spesies Invasif)', date: '28 Mei 2026', status: 'rejected', note: 'Koordinat berada di luar yurisdiksi Malang Raya.' },
    ]
  };

  const openEditModal = () => {
    setEditName(user?.fullName || user?.full_name || '');
    setEditAvatar(user?.avatarUrl || user?.avatar_url || '');
    setProfileError(null);
    setProfileSuccess(null);
    setIsEditModalOpen(true);
  };

  const handleEditProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) {
      setProfileError('Nama lengkap tidak boleh kosong');
      return;
    }
    setUpdatingProfile(true);
    setProfileError(null);
    setProfileSuccess(null);

    try {
      const res = await apiService.updateProfile({
        fullName: editName,
        avatarUrl: editAvatar,
      });
      if (res.success) {
        setProfileSuccess('Profil berhasil diperbarui!');
        await refetch();
        setTimeout(() => {
          setIsEditModalOpen(false);
        }, 1200);
      } else {
        setProfileError(res.message || 'Gagal memperbarui profil');
      }
    } catch (err: any) {
      setProfileError(err.response?.data?.message || 'Terjadi kesalahan saat memperbarui profil');
    } finally {
      setUpdatingProfile(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4 text-emerald-500" />;
      case 'rejected': return <XCircle className="h-4 w-4 text-red-500" />;
      default: return <Clock className="h-4 w-4 text-[#ffd700]" />;
    }
  };

  const getInitials = (name: string) => {
    if (!name) return 'MM';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  };

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#000000] text-white flex flex-col justify-between">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#ffd700] border-t-transparent"></div>
            <span className="text-sm text-gray-400 font-medium tracking-wide">Memverifikasi Sesi Kontributor...</span>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Profile Header Card */}
        <div className="bg-[#111111] border border-[#333333] rounded-lg p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 shadow-[0_0_20px_rgba(0,0,0,0.4)]">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full overflow-hidden bg-gradient-to-tr from-[#ffd700] to-[#c9a84c] flex items-center justify-center text-black font-extrabold text-2xl shadow-[0_0_15px_rgba(255,215,0,0.2)] shrink-0">
              {user?.avatarUrl || user?.avatar_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img 
                  src={user.avatarUrl || user.avatar_url} 
                  alt={user?.fullName || user?.full_name} 
                  className="w-full h-full object-cover"
                />
              ) : (
                getInitials(user?.fullName || user?.full_name)
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white">{user?.fullName || user?.full_name}</h2>
                <span className="bg-[#222222] border border-[#333333] rounded px-2 py-0.5 text-[9px] text-[#ffd700] uppercase font-bold tracking-wider">
                  {profile.role}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1">{user?.email}</p>
              <p className="text-[10px] text-gray-500 mt-0.5">Kontributor sejak Juni 2026</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full md:w-auto">
            <div className="bg-[#1a1a1a] border border-[#ffd700]/30 rounded-lg p-4 flex flex-col items-center justify-center min-w-32 shadow-[0_0_10px_rgba(255,215,0,0.05)] w-full sm:w-auto">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Reputasi</span>
              <span className="text-2xl font-extrabold text-[#ffd700] mt-0.5">{profile.reputationPoints} PTS</span>
            </div>
            
            <button
              onClick={openEditModal}
              className="flex items-center justify-center gap-2 rounded-md border border-[#ffd700]/30 text-[#ffd700] bg-[#1a1a1a]/50 hover:bg-[#ffd700]/10 px-4 py-2.5 text-xs font-semibold transition-all duration-200 cursor-pointer w-full sm:w-auto shrink-0"
            >
              <UserIcon className="h-4 w-4" />
              Edit Profil
            </button>

            <button
              onClick={() => {
                logout();
                router.push('/login');
              }}
              className="flex items-center justify-center gap-2 rounded-md border border-red-500/30 text-red-500 bg-[#1a1a1a]/50 hover:bg-red-500/10 px-4 py-2.5 text-xs font-semibold transition-all duration-200 cursor-pointer w-full sm:w-auto shrink-0"
            >
              <LogOut className="h-4 w-4" />
              Keluar Sesi
            </button>
          </div>
        </div>

        {/* Profile layout split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel - stats & history */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            
            {/* Stats summary grid */}
            <div className="bg-[#111111] border border-[#333333] rounded-lg p-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 border-b border-[#222222] pb-2">
                Parameter Kontribusi
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-center">
                <div className="bg-[#1a1a1a] p-4 rounded border border-[#222222]">
                  <span className="block text-2xl font-extrabold text-white">{profile.stats.approved}</span>
                  <span className="text-[10px] text-gray-500 uppercase font-semibold">Data Disetujui</span>
                </div>
                <div className="bg-[#1a1a1a] p-4 rounded border border-[#222222]">
                  <span className="block text-2xl font-extrabold text-white">{profile.stats.pending}</span>
                  <span className="text-[10px] text-gray-500 uppercase font-semibold">Menunggu Peninjauan</span>
                </div>
                <div className="bg-[#1a1a1a] p-4 rounded border border-[#222222]">
                  <span className="block text-2xl font-extrabold text-white">{profile.stats.rejected}</span>
                  <span className="text-[10px] text-gray-500 uppercase font-semibold">Saran Ditolak</span>
                </div>
              </div>
            </div>

            {/* History queue */}
            <div className="bg-[#111111] border border-[#333333] rounded-lg p-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 border-b border-[#222222] pb-2">
                Log Riwayat Pengajuan
              </h3>

              <div className="flex flex-col gap-4">
                {profile.history.map((log) => (
                  <div key={log.id} className="bg-[#1a1a1a] border border-[#222222] rounded-lg p-4 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(log.status)}
                        <span className="text-xs font-bold text-white">{log.name}</span>
                      </div>
                      <span className="text-[10px] text-gray-500 font-mono">{log.date}</span>
                    </div>

                    <div className="flex items-center justify-between text-[10px] border-t border-[#222222]/50 pt-2 text-gray-400">
                      <span>Tipe: {log.type}</span>
                      <span className={`uppercase font-bold ${
                         log.status === 'approved' ? 'text-emerald-500' :
                         log.status === 'rejected' ? 'text-red-500' : 'text-[#ffd700]'
                      }`}>
                        {log.status === 'approved' ? 'Disetujui' : log.status === 'rejected' ? 'Ditolak' : 'Tertunda'}
                      </span>
                    </div>

                    {log.note && (
                      <p className="text-[10px] text-red-400 italic bg-red-950/20 border border-red-900/30 p-2 rounded mt-1">
                        Alasan: {log.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right panel - Badges showcase */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-[#111111] border border-[#333333] rounded-lg p-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 border-b border-[#222222] pb-2">
                Lencana Pencapaian
              </h3>

              <div className="flex flex-col gap-4">
                {profile.badges.map((badge, index) => {
                  const Icon = badge.icon;
                  return (
                    <div 
                      key={index} 
                      className="bg-[#1a1a1a] border border-[#222222] p-4 rounded-lg flex gap-4 items-center hover:border-[#ffd700]/30 transition-colors"
                    >
                      <div 
                        className="h-10 w-10 rounded-full flex items-center justify-center shrink-0 border"
                        style={{ borderColor: badge.color, color: badge.color }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">{badge.name}</h4>
                        <p className="text-[10px] text-gray-500 mt-0.5">{badge.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

      </main>

      {/* EDIT PROFILE MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="bg-[#111] border border-[#333] rounded-lg max-w-md w-full shadow-2xl overflow-hidden">
            
            <div className="flex justify-between items-center p-6 border-b border-[#222]">
              <h3 className="font-extrabold text-sm text-white uppercase tracking-wider flex items-center gap-2">
                <UserIcon className="h-4 w-4 text-[#ffd700]" />
                Sunting Profil Kontributor
              </h3>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleEditProfileSubmit} className="p-6 space-y-6">
              
              {profileError && (
                <div className="bg-red-500/10 border border-red-500/30 p-4 rounded text-red-500 text-xs flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  {profileError}
                </div>
              )}

              {profileSuccess && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded text-emerald-500 text-xs flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0" />
                  {profileSuccess}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-2">Nama Lengkap</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    required
                    placeholder="Nama Lengkap Anda"
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <ImageUpload
                    value={editAvatar}
                    onChange={(url) => setEditAvatar(url)}
                    label="Avatar Profil"
                    placeholder="Unggah foto profil baru"
                    aspectRatio="square"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 border-t border-[#222] pt-6">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2.5 rounded border border-[#333] text-gray-400 hover:text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={updatingProfile}
                  className="flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#ffd700] to-[#c9a84c] px-6 py-2.5 text-xs font-bold text-black hover:brightness-105 active:scale-95 transition-all shadow-[0_0_10px_rgba(255,215,0,0.2)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {updatingProfile && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
