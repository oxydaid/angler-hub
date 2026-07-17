'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../hooks/useAuth';
import { useSpots } from '../../../hooks/useSpots';
import { apiService } from '../../../lib/api';
import ImageUpload from '../../../components/ui/ImageUpload';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  MapPin,
  X,
  Loader2,
  AlertTriangle,
  CheckCircle,
  Sparkles,
  Fish,
  Leaf,
  Link2,
  Unlink,
  Percent,
  Weight,
  Star,
  FileText,
} from 'lucide-react';

interface SpotFormData {
  name: string;
  slug: string;
  description: string;
  address: string;
  latitude: number;
  longitude: number;
  entry_fee: number;
  operating_hours: string;
  contact: string;
  whatsapp: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  website: string;
  map_url: string;
  image_url: string;
  categories: string[];
}

const emptyForm: SpotFormData = {
  name: '',
  slug: '',
  description: '',
  address: '',
  latitude: -7.9839,
  longitude: 112.6214,
  entry_fee: 0,
  operating_hours: '',
  contact: '',
  whatsapp: '',
  instagram: '',
  facebook: '',
  tiktok: '',
  website: '',
  map_url: '',
  image_url: '',
  categories: [],
};

export default function AdminSpotsPage() {
  const router = useRouter();
  const { user, checkingSession } = useAuth();
  const { spots, loading: loadingSpots, error: spotError, refetch } = useSpots();

  // === Form states ===
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSpotId, setEditingSpotId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<SpotFormData>(emptyForm);

  // === Fish Relation Modal ===
  const [fishModalSpot, setFishModalSpot] = useState<any | null>(null);
  const [spotFishes, setSpotFishes] = useState<any[]>([]);
  const [allFishes, setAllFishes] = useState<any[]>([]);
  const [loadingFishModal, setLoadingFishModal] = useState(false);
  const [fishRelMsg, setFishRelMsg] = useState<{ type: 'error' | 'success'; text: string } | null>(null);
  const [linkFishForm, setLinkFishForm] = useState({
    fish_id: '',
    percentage: 50,
    avg_weight: 0.5,
    max_weight: 2.0,
  });
  const [submittingFish, setSubmittingFish] = useState(false);

  // === Bait Relation Modal ===
  const [baitModalSpot, setBaitModalSpot] = useState<any | null>(null);
  const [spotBaits, setSpotBaits] = useState<any[]>([]);
  const [allBaits, setAllBaits] = useState<any[]>([]);
  const [loadingBaitModal, setLoadingBaitModal] = useState(false);
  const [baitRelMsg, setBaitRelMsg] = useState<{ type: 'error' | 'success'; text: string } | null>(null);
  const [linkBaitForm, setLinkBaitForm] = useState({
    bait_id: '',
    effectiveness_score: 80,
    notes: '',
  });
  const [submittingBait, setSubmittingBait] = useState(false);

  // Auth guard
  useEffect(() => {
    if (!checkingSession && (!user || (user.role !== 'admin' && user.role !== 'moderator'))) {
      router.push('/login');
    }
  }, [user, checkingSession, router]);

  // =====================
  // SPOT FORM
  // =====================
  const openAddModal = () => {
    setEditingSpotId(null);
    setFormData(emptyForm);
    setFormError(null);
    setFormSuccess(null);
    setIsModalOpen(true);
  };

  const openEditModal = (spot: any) => {
    setEditingSpotId(spot.id);
    setFormData({
      name: spot.name || '',
      slug: spot.slug || '',
      description: spot.description || '',
      address: spot.address || '',
      latitude: spot.latitude || -7.9839,
      longitude: spot.longitude || 112.6214,
      entry_fee: spot.entryFee ?? spot.entry_fee ?? 0,
      operating_hours: spot.operatingHours || spot.operating_hours || '',
      contact: spot.contact || '',
      whatsapp: spot.whatsapp || '',
      instagram: spot.instagram || '',
      facebook: spot.facebook || '',
      tiktok: spot.tiktok || '',
      website: spot.website || '',
      map_url: spot.map_url || spot.mapUrl || spot.MapURL || '',
      image_url: spot.imageUrl || spot.image_url || '',
      categories: spot.categories || spot.Categories || [],
    });
    setFormError(null);
    setFormSuccess(null);
    setIsModalOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'latitude' || name === 'longitude' || name === 'entry_fee' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    setFormSuccess(null);
    try {
      const res = editingSpotId
        ? await apiService.updateSpot(editingSpotId, formData)
        : await apiService.createSpot(formData);
      if (res.success) {
        toast.success(editingSpotId ? 'Spot berhasil diperbarui!' : 'Spot berhasil ditambahkan!');
        refetch();
        setTimeout(() => setIsModalOpen(false), 1500);
      } else {
        toast.error(res.message || 'Gagal memproses data');
        setFormError(res.message || 'Gagal memproses data');
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Terjadi kesalahan sistem');
      setFormError(err.response?.data?.message || 'Terjadi kesalahan sistem');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus spot memancing ini?')) return;
    try {
      const res = await apiService.deleteSpot(id);
      if (res.success) {
        toast.success('Spot berhasil dihapus!');
        refetch();
      } else {
        toast.error(res.message || 'Gagal menghapus spot');
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal menghapus spot');
    }
  };

  // =====================
  // FISH RELATION MODAL
  // =====================
  const openFishModal = useCallback(async (spot: any) => {
    setFishModalSpot(spot);
    setFishRelMsg(null);
    setLinkFishForm({ fish_id: '', percentage: 50, avg_weight: 0.5, max_weight: 2.0 });
    setLoadingFishModal(true);
    try {
      const [fishesRes, allFishRes] = await Promise.all([
        apiService.getSpotFishes(spot.slug),
        apiService.getFishes(),
      ]);
      setSpotFishes(fishesRes.data || []);
      setAllFishes(allFishRes.data || []);
    } catch {
      setFishRelMsg({ type: 'error', text: 'Gagal memuat data ikan' });
    } finally {
      setLoadingFishModal(false);
    }
  }, []);

  const handleLinkFish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkFishForm.fish_id) {
      setFishRelMsg({ type: 'error', text: 'Pilih ikan terlebih dahulu' });
      return;
    }
    setSubmittingFish(true);
    setFishRelMsg(null);
    try {
      const res = await apiService.linkSpotFish(fishModalSpot.id, linkFishForm.fish_id, {
        percentage: linkFishForm.percentage,
        avg_weight: linkFishForm.avg_weight,
        max_weight: linkFishForm.max_weight,
      });
      if (res.success) {
        setFishRelMsg({ type: 'success', text: 'Ikan berhasil dihubungkan!' });
        const refreshed = await apiService.getSpotFishes(fishModalSpot.slug);
        setSpotFishes(refreshed.data || []);
        setLinkFishForm({ fish_id: '', percentage: 50, avg_weight: 0.5, max_weight: 2.0 });
      } else {
        setFishRelMsg({ type: 'error', text: res.message || 'Gagal menghubungkan ikan' });
      }
    } catch (err: any) {
      setFishRelMsg({ type: 'error', text: err.response?.data?.message || 'Terjadi kesalahan' });
    } finally {
      setSubmittingFish(false);
    }
  };

  const handleUnlinkFish = async (fishId: string, fishName: string) => {
    if (!confirm(`Lepas hubungan ikan "${fishName}" dari spot ini?`)) return;
    setFishRelMsg(null);
    try {
      const res = await apiService.unlinkSpotFish(fishModalSpot.id, fishId);
      if (res.success) {
        setFishRelMsg({ type: 'success', text: 'Hubungan ikan berhasil dilepas' });
        const refreshed = await apiService.getSpotFishes(fishModalSpot.slug);
        setSpotFishes(refreshed.data || []);
      } else {
        setFishRelMsg({ type: 'error', text: res.message || 'Gagal melepas hubungan' });
      }
    } catch (err: any) {
      setFishRelMsg({ type: 'error', text: err.response?.data?.message || 'Terjadi kesalahan' });
    }
  };

  // =====================
  // BAIT RELATION MODAL
  // =====================
  const openBaitModal = useCallback(async (spot: any) => {
    setBaitModalSpot(spot);
    setBaitRelMsg(null);
    setLinkBaitForm({ bait_id: '', effectiveness_score: 80, notes: '' });
    setLoadingBaitModal(true);
    try {
      const [baitsRes, allBaitRes] = await Promise.all([
        apiService.getSpotBaits(spot.slug),
        apiService.getBaits(),
      ]);
      setSpotBaits(baitsRes.data || []);
      setAllBaits(allBaitRes.data || []);
    } catch {
      setBaitRelMsg({ type: 'error', text: 'Gagal memuat data umpan' });
    } finally {
      setLoadingBaitModal(false);
    }
  }, []);

  const handleLinkBait = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkBaitForm.bait_id) {
      setBaitRelMsg({ type: 'error', text: 'Pilih umpan terlebih dahulu' });
      return;
    }
    setSubmittingBait(true);
    setBaitRelMsg(null);
    try {
      const res = await apiService.linkSpotBait(baitModalSpot.id, linkBaitForm.bait_id, {
        effectiveness_score: linkBaitForm.effectiveness_score,
        notes: linkBaitForm.notes,
      });
      if (res.success) {
        setBaitRelMsg({ type: 'success', text: 'Umpan berhasil dihubungkan!' });
        const refreshed = await apiService.getSpotBaits(baitModalSpot.slug);
        setSpotBaits(refreshed.data || []);
        setLinkBaitForm({ bait_id: '', effectiveness_score: 80, notes: '' });
      } else {
        setBaitRelMsg({ type: 'error', text: res.message || 'Gagal menghubungkan umpan' });
      }
    } catch (err: any) {
      setBaitRelMsg({ type: 'error', text: err.response?.data?.message || 'Terjadi kesalahan' });
    } finally {
      setSubmittingBait(false);
    }
  };

  const handleUnlinkBait = async (baitId: string, baitName: string) => {
    if (!confirm(`Lepas hubungan umpan "${baitName}" dari spot ini?`)) return;
    setBaitRelMsg(null);
    try {
      const res = await apiService.unlinkSpotBait(baitModalSpot.id, baitId);
      if (res.success) {
        setBaitRelMsg({ type: 'success', text: 'Hubungan umpan berhasil dilepas' });
        const refreshed = await apiService.getSpotBaits(baitModalSpot.slug);
        setSpotBaits(refreshed.data || []);
      } else {
        setBaitRelMsg({ type: 'error', text: res.message || 'Gagal melepas hubungan' });
      }
    } catch (err: any) {
      setBaitRelMsg({ type: 'error', text: err.response?.data?.message || 'Terjadi kesalahan' });
    }
  };

  // ===========================
  // Fishes already linked IDs
  // ===========================
  const linkedFishIds = spotFishes.map((f) => f.fishId || f.fish_id || f.FishID);
  const availableFishes = allFishes.filter((f) => !linkedFishIds.includes(f.id || f.ID));

  const linkedBaitIds = spotBaits.map((b) => b.baitId || b.bait_id || b.BaitID);
  const availableBaits = allBaits.filter((b) => !linkedBaitIds.includes(b.id || b.ID));

  if (!user) return null;

  return (
    <div className="flex flex-col gap-6">
      {/* Back Link */}
      <Link
        href="/admin"
        className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#ffd700] mb-8 transition-colors cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Kembali ke Dashboard Admin
      </Link>

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#222222] pb-6 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            <MapPin className="h-7 w-7 text-[#ffd700]" />
            Manajemen Spot Mancing
          </h1>
          <p className="text-gray-400 text-sm mt-1.5">
            Tambah, edit, dan hapus spot memancing di wilayah Malang Raya. Kelola relasi ikan & umpan per spot.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#ffd700] to-[#c9a84c] px-4 py-2 text-xs font-bold text-black hover:brightness-105 active:scale-95 transition-all shadow-[0_0_10px_rgba(255,215,0,0.2)] cursor-pointer"
        >
          <Plus className="h-4 w-4 shrink-0" />
          Tambah Spot Baru
        </button>
      </div>

      {/* Data List */}
      {loadingSpots ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-[#111] border border-[#222] rounded-lg p-6 animate-pulse h-52" />
          ))}
        </div>
      ) : spotError ? (
        <div className="bg-red-500/10 border border-red-500/30 p-6 rounded-lg text-center text-red-500 text-sm">
          {spotError}
        </div>
      ) : spots.length === 0 ? (
        <div className="bg-[#111] border border-[#222] p-12 rounded-lg text-center text-gray-400 text-sm">
          Belum ada data spot memancing. Silakan tambah spot baru.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {spots.map((spot) => (
            <div
              key={spot.id}
              className="bg-[#111111] border border-[#222222] hover:border-[#ffd700]/40 transition-colors rounded-lg overflow-hidden flex flex-col justify-between"
            >
              {spot.image_url || spot.imageUrl ? (
                <div 
                  className="w-full h-40 bg-cover bg-center" 
                  style={{ backgroundImage: `url(${spot.image_url || spot.imageUrl})` }}
                />
              ) : (
                <div className="w-full h-40 bg-[#161616] flex items-center justify-center border-b border-[#222] text-gray-700">
                  <MapPin className="h-8 w-8" />
                </div>
              )}
              <div className="p-5">
                <h3 className="font-extrabold text-base text-white mb-1">{spot.name}</h3>
                <p className="text-gray-500 text-xs italic truncate">{spot.address || 'Alamat tidak diisi'}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {(spot.categories || spot.Categories || []).map((cat: string) => (
                    <span 
                      key={cat}
                      className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-[#ffd700]/10 border border-[#ffd700]/20 text-[#ffd700]"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex gap-4 text-xs text-gray-500">
                  <div>
                    <span className="block font-bold text-gray-400">Lat:</span>
                    <span className="font-mono">{spot.latitude}</span>
                  </div>
                  <div>
                    <span className="block font-bold text-gray-400">Lng:</span>
                    <span className="font-mono">{spot.longitude}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="bg-[#181818] px-5 py-3 border-t border-[#222222]">
                {/* Relation buttons */}
                <div className="flex gap-2 mb-3">
                  <button
                    onClick={() => openFishModal(spot)}
                    className="flex-1 text-[#ffd700] border border-[#ffd700]/30 hover:border-[#ffd700] hover:bg-[#ffd700]/5 transition-all cursor-pointer flex items-center justify-center gap-1.5 text-[10px] font-bold rounded py-1.5"
                  >
                    <Fish className="h-3.5 w-3.5" />
                    Kelola Ikan
                  </button>
                  <button
                    onClick={() => openBaitModal(spot)}
                    className="flex-1 text-emerald-400 border border-emerald-500/30 hover:border-emerald-500 hover:bg-emerald-500/5 transition-all cursor-pointer flex items-center justify-center gap-1.5 text-[10px] font-bold rounded py-1.5"
                  >
                    <Leaf className="h-3.5 w-3.5" />
                    Kelola Umpan
                  </button>
                </div>
                {/* Edit/Delete */}
                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => openEditModal(spot)}
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1 text-xs"
                  >
                    <Edit className="h-4 w-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(spot.id)}
                    className="text-red-500/70 hover:text-red-500 transition-colors cursor-pointer flex items-center gap-1 text-xs"
                  >
                    <Trash2 className="h-4 w-4" />
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ============================================================
          MODAL: CREATE / EDIT SPOT
          ============================================================ */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 bg-black/85 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#111] border border-[#333] rounded-lg max-w-2xl w-full shadow-2xl mb-8">
            <div className="flex justify-between items-center p-6 border-b border-[#222]">
              <h3 className="font-extrabold text-lg text-white flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#ffd700]" />
                {editingSpotId ? 'Sunting Spot Memancing' : 'Tambah Spot Baru'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {formError && (
                <div className="bg-red-500/10 border border-red-500/30 p-4 rounded text-red-500 text-xs flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  {formError}
                </div>
              )}
              {formSuccess && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded text-emerald-500 text-xs flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0" />
                  {formSuccess}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Nama */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Nama Spot *</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    placeholder="Contoh: Danau Karangkates" />
                </div>
                {/* Slug */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Slug (Kustom / Kosongkan)</label>
                  <input type="text" name="slug" value={formData.slug} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    placeholder="Contoh: danau-karangkates" />
                </div>
                {/* Latitude */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Latitude *</label>
                  <input type="number" step="any" name="latitude" required value={formData.latitude} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    placeholder="-7.9839" />
                </div>
                {/* Google Map URL */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Google Map URL</label>
                  <input type="text" name="map_url" value={formData.map_url} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    placeholder="https://maps.app.goo.gl/..." />
                </div>
                {/* Longitude */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Longitude *</label>
                  <input type="number" step="any" name="longitude" required value={formData.longitude} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    placeholder="112.6214" />
                </div>
                {/* Biaya Masuk */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Biaya Masuk (IDR)</label>
                  <input type="number" name="entry_fee" value={formData.entry_fee} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    placeholder="Contoh: 15000" />
                </div>
                {/* Jam Operasional */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Jam Operasional</label>
                  <input type="text" name="operating_hours" value={formData.operating_hours} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    placeholder="Contoh: 06:00 - 18:00" />
                </div>
                {/* Alamat full-width */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Alamat Spot</label>
                  <input type="text" name="address" value={formData.address} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    placeholder="Alamat lengkap lokasi..." />
                </div>

                {/* ---- Kontak ---- */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Kontak / No. Telp</label>
                  <input type="text" name="contact" value={formData.contact} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    placeholder="Contoh: 0341-123456" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">WhatsApp</label>
                  <input type="text" name="whatsapp" value={formData.whatsapp} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    placeholder="Contoh: 62812345678" />
                </div>

                {/* ---- Sosial Media ---- */}
                <div className="md:col-span-2">
                  <p className="text-[10px] font-bold text-[#ffd700]/70 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <Link2 className="h-3 w-3" />
                    Sosial Media & Tautan
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Instagram (Username)</label>
                  <input type="text" name="instagram" value={formData.instagram} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    placeholder="Contoh: spot_mancing_malang" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Facebook (Username/Link)</label>
                  <input type="text" name="facebook" value={formData.facebook} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    placeholder="Contoh: SpotMancingMalang" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">TikTok (Username)</label>
                  <input type="text" name="tiktok" value={formData.tiktok} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    placeholder="Contoh: spot_mancing_malang" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Website URL</label>
                  <input type="text" name="website" value={formData.website} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    placeholder="Contoh: spotmancing.id" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Google Map URL</label>
                  <input type="text" name="map_url" value={formData.map_url} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    placeholder="https://maps.app.goo.gl/..." />
                </div>

                {/* Deskripsi */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Deskripsi Spot</label>
                  <textarea name="description" rows={4} value={formData.description} onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors resize-none"
                    placeholder="Informasi detail mengenai spot ini..." />
                </div>

                {/* Gambar Spot */}
                <div className="md:col-span-2">
                  <ImageUpload
                    value={formData.image_url}
                    onChange={(url) => setFormData((prev) => ({ ...prev, image_url: url }))}
                    label="Gambar Utama Spot"
                    placeholder="Unggah foto pemancingan atau spot mancing"
                    aspectRatio="video"
                  />
                </div>

                {/* Kategori Spot */}
                <div className="md:col-span-2">
                  <span className="block text-xs font-bold text-gray-400 uppercase mb-2">Kategori Spot (Dapat memilih lebih dari satu)</span>
                  <div className="flex flex-wrap gap-4 bg-[#161616]/50 p-4 rounded border border-[#222]">
                    {[
                      { id: 'harian', label: 'Harian' },
                      { id: 'turnamen', label: 'Turnamen' },
                      { id: 'galatama', label: 'Galatama' },
                      { id: 'tambak', label: 'Tambak (Kiloan)' },
                      { id: 'liar', label: 'Liar (Wild)' },
                    ].map((cat) => {
                      const isChecked = formData.categories.includes(cat.id);
                      return (
                        <label key={cat.id} className="flex items-center gap-2 text-sm text-gray-300 hover:text-white cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {
                              const newCategories = isChecked
                                ? formData.categories.filter((c) => c !== cat.id)
                                : [...formData.categories, cat.id];
                              setFormData((prev) => ({ ...prev, categories: newCategories }));
                            }}
                            className="rounded border-[#333] text-[#ffd700] focus:ring-[#ffd700] bg-[#1a1a1a] h-4 w-4"
                          />
                          <span>{cat.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-4 border-t border-[#222] pt-5">
                <button type="button" onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded border border-[#333] text-gray-400 hover:text-white text-xs font-bold cursor-pointer transition-colors">
                  Batal
                </button>
                <button type="submit" disabled={submitting}
                  className="flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#ffd700] to-[#c9a84c] px-6 py-2.5 text-xs font-bold text-black hover:brightness-105 active:scale-95 transition-all shadow-[0_0_10px_rgba(255,215,0,0.2)] disabled:opacity-50 cursor-pointer">
                  {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================
          MODAL: KELOLA IKAN
          ============================================================ */}
      {fishModalSpot && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 bg-black/85 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#111] border border-[#ffd700]/20 rounded-lg max-w-2xl w-full shadow-2xl mb-8">
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-[#222]">
              <h3 className="font-extrabold text-lg text-white flex items-center gap-2">
                <Fish className="h-5 w-5 text-[#ffd700]" />
                Kelola Ikan — <span className="text-[#ffd700] ml-1">{fishModalSpot.name}</span>
              </h3>
              <button onClick={() => setFishModalSpot(null)} className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {fishRelMsg && (
                <div className={`p-3 rounded border text-xs flex items-center gap-2 ${fishRelMsg.type === 'error' ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'}`}>
                  {fishRelMsg.type === 'error' ? <AlertTriangle className="h-4 w-4 shrink-0" /> : <CheckCircle className="h-4 w-4 shrink-0" />}
                  {fishRelMsg.text}
                </div>
              )}

              {/* Daftar ikan sudah terhubung */}
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase mb-3">Ikan Terhubung</p>
                {loadingFishModal ? (
                  <div className="flex justify-center py-6">
                    <Loader2 className="h-6 w-6 animate-spin text-[#ffd700]" />
                  </div>
                ) : spotFishes.length === 0 ? (
                  <p className="text-gray-600 text-xs italic text-center py-4 border border-[#222] rounded">
                    Belum ada ikan terhubung
                  </p>
                ) : (
                  <div className="space-y-2">
                    {spotFishes.map((sf, idx) => {
                      const fId = sf.fishId || sf.fish_id || sf.FishID || sf.id;
                      const fName = sf.fishName || sf.fish_name || sf.FishName || sf.name;
                      const pct = sf.percentage || sf.Percentage || 0;
                      const avg = sf.avgWeight || sf.avg_weight || sf.AvgWeight || 0;
                      const max = sf.maxWeight || sf.max_weight || sf.MaxWeight || 0;
                      return (
                        <div key={`sf-${fId}-${idx}`} className="flex items-center justify-between bg-[#1a1a1a] border border-[#282828] rounded px-4 py-3">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-sm font-bold text-white">{fName}</span>
                            <div className="flex items-center gap-3 text-[10px] text-gray-500">
                              <span className="flex items-center gap-1">
                                <Percent className="h-3 w-3 text-[#ffd700]" />
                                {pct}%
                              </span>
                              <span className="flex items-center gap-1">
                                <Weight className="h-3 w-3 text-sky-400" />
                                Rata: {avg}kg | Maks: {max}kg
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => handleUnlinkFish(fId, fName)}
                            className="text-red-500/60 hover:text-red-500 transition-colors cursor-pointer flex items-center gap-1 text-xs font-bold"
                          >
                            <Unlink className="h-3.5 w-3.5" />
                            Lepas
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Form tambah ikan baru */}
              <div>
                <p className="text-xs font-bold text-[#ffd700]/80 uppercase mb-3 flex items-center gap-1.5">
                  <Link2 className="h-3 w-3" />
                  Hubungkan Ikan Baru
                </p>
                <form onSubmit={handleLinkFish} className="bg-[#161616] border border-[#252525] rounded-lg p-4 space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">Pilih Spesies Ikan</label>
                    <select
                      value={linkFishForm.fish_id}
                      onChange={(e) => setLinkFishForm((p) => ({ ...p, fish_id: e.target.value }))}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-3 py-2.5 text-sm text-white focus:outline-none"
                    >
                      <option value="">-- Pilih ikan --</option>
                      {availableFishes.map((f) => (
                        <option key={f.id || f.ID} value={f.id || f.ID}>
                          {f.name || f.Name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">
                        <span className="flex items-center gap-1"><Percent className="h-3 w-3" />Populasi (%)</span>
                      </label>
                      <input type="number" min={1} max={100}
                        value={linkFishForm.percentage}
                        onChange={(e) => setLinkFishForm((p) => ({ ...p, percentage: Number(e.target.value) }))}
                        className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-3 py-2 text-sm text-white focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">
                        <span className="flex items-center gap-1"><Weight className="h-3 w-3" />Berat Rata² (kg)</span>
                      </label>
                      <input type="number" step="0.1" min={0}
                        value={linkFishForm.avg_weight}
                        onChange={(e) => setLinkFishForm((p) => ({ ...p, avg_weight: Number(e.target.value) }))}
                        className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-3 py-2 text-sm text-white focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">
                        <span className="flex items-center gap-1"><Weight className="h-3 w-3" />Berat Maks (kg)</span>
                      </label>
                      <input type="number" step="0.1" min={0}
                        value={linkFishForm.max_weight}
                        onChange={(e) => setLinkFishForm((p) => ({ ...p, max_weight: Number(e.target.value) }))}
                        className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-3 py-2 text-sm text-white focus:outline-none" />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button type="submit" disabled={submittingFish}
                      className="flex items-center gap-2 rounded bg-gradient-to-r from-[#ffd700] to-[#c9a84c] px-5 py-2 text-xs font-bold text-black hover:brightness-105 disabled:opacity-50 cursor-pointer transition-all">
                      {submittingFish ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Link2 className="h-3.5 w-3.5" />}
                      Hubungkan
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          MODAL: KELOLA UMPAN
          ============================================================ */}
      {baitModalSpot && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 bg-black/85 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#111] border border-emerald-500/20 rounded-lg max-w-2xl w-full shadow-2xl mb-8">
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-[#222]">
              <h3 className="font-extrabold text-lg text-white flex items-center gap-2">
                <Leaf className="h-5 w-5 text-emerald-400" />
                Kelola Umpan — <span className="text-emerald-400 ml-1">{baitModalSpot.name}</span>
              </h3>
              <button onClick={() => setBaitModalSpot(null)} className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {baitRelMsg && (
                <div className={`p-3 rounded border text-xs flex items-center gap-2 ${baitRelMsg.type === 'error' ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'}`}>
                  {baitRelMsg.type === 'error' ? <AlertTriangle className="h-4 w-4 shrink-0" /> : <CheckCircle className="h-4 w-4 shrink-0" />}
                  {baitRelMsg.text}
                </div>
              )}

              {/* Daftar umpan sudah terhubung */}
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase mb-3">Umpan Teruji Terhubung</p>
                {loadingBaitModal ? (
                  <div className="flex justify-center py-6">
                    <Loader2 className="h-6 w-6 animate-spin text-emerald-400" />
                  </div>
                ) : spotBaits.length === 0 ? (
                  <p className="text-gray-600 text-xs italic text-center py-4 border border-[#222] rounded">
                    Belum ada umpan terhubung
                  </p>
                ) : (
                  <div className="space-y-2">
                    {spotBaits.map((sb, idx) => {
                      const bId = sb.baitId || sb.bait_id || sb.BaitID || sb.id;
                      const bName = sb.baitName || sb.bait_name || sb.BaitName || sb.name;
                      const score = sb.effectivenessScore || sb.effectiveness_score || sb.EffectivenessScore || 0;
                      const notes = sb.notes || sb.Notes || '';
                      return (
                        <div key={`sb-${bId}-${idx}`} className="flex items-start justify-between bg-[#1a1a1a] border border-[#282828] rounded px-4 py-3">
                          <div className="flex flex-col gap-0.5 flex-1">
                            <span className="text-sm font-bold text-white">{bName}</span>
                            <div className="flex items-center gap-3 text-[10px] text-gray-500">
                              <span className="flex items-center gap-1">
                                <Star className="h-3 w-3 text-emerald-400" />
                                Efektivitas: {score}%
                              </span>
                            </div>
                            {notes && <p className="text-[10px] text-gray-500 italic mt-0.5 line-clamp-1">{notes}</p>}
                          </div>
                          <button
                            onClick={() => handleUnlinkBait(bId, bName)}
                            className="ml-4 text-red-500/60 hover:text-red-500 transition-colors cursor-pointer flex items-center gap-1 text-xs font-bold"
                          >
                            <Unlink className="h-3.5 w-3.5" />
                            Lepas
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Form tambah umpan baru */}
              <div>
                <p className="text-xs font-bold text-emerald-400/80 uppercase mb-3 flex items-center gap-1.5">
                  <Link2 className="h-3 w-3" />
                  Hubungkan Umpan Baru
                </p>
                <form onSubmit={handleLinkBait} className="bg-[#161616] border border-[#252525] rounded-lg p-4 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">Pilih Umpan</label>
                      <select
                        value={linkBaitForm.bait_id}
                        onChange={(e) => setLinkBaitForm((p) => ({ ...p, bait_id: e.target.value }))}
                        className="w-full bg-[#1a1a1a] border border-[#333] focus:border-emerald-500 rounded px-3 py-2.5 text-sm text-white focus:outline-none"
                      >
                        <option value="">-- Pilih umpan --</option>
                        {availableBaits.map((b) => (
                          <option key={b.id || b.ID} value={b.id || b.ID}>
                            {b.name || b.Name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">
                        <span className="flex items-center gap-1"><Star className="h-3 w-3" />Efektivitas (%)</span>
                      </label>
                      <input type="number" min={1} max={100}
                        value={linkBaitForm.effectiveness_score}
                        onChange={(e) => setLinkBaitForm((p) => ({ ...p, effectiveness_score: Number(e.target.value) }))}
                        className="w-full bg-[#1a1a1a] border border-[#333] focus:border-emerald-500 rounded px-3 py-2 text-sm text-white focus:outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">
                      <span className="flex items-center gap-1"><FileText className="h-3 w-3" />Catatan Penggunaan</span>
                    </label>
                    <textarea rows={2}
                      value={linkBaitForm.notes}
                      onChange={(e) => setLinkBaitForm((p) => ({ ...p, notes: e.target.value }))}
                      placeholder="Contoh: Sangat ampuh digunakan pagi hari di kolam dekat pintu air..."
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-emerald-500 rounded px-3 py-2 text-sm text-white focus:outline-none resize-none" />
                  </div>
                  <div className="flex justify-end">
                    <button type="submit" disabled={submittingBait}
                      className="flex items-center gap-2 rounded bg-gradient-to-r from-emerald-600 to-emerald-500 px-5 py-2 text-xs font-bold text-white hover:brightness-105 disabled:opacity-50 cursor-pointer transition-all">
                      {submittingBait ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Link2 className="h-3.5 w-3.5" />}
                      Hubungkan
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
