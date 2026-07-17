'use client';

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import Navbar from '../../../components/shared/navbar';
import Footer from '../../../components/shared/footer';
import { useSpotDetail } from '../../../hooks/useSpots';
import { RadialChart, ProgressBar } from '../../../components/shared/charts';
import { apiService } from '../../../lib/api';

const SpotMap = dynamic(() => import('../../../components/features/SpotMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[#111111] border border-[#333333] rounded-lg flex items-center justify-center">
      <div className="h-6 w-6 animate-spin rounded-full border border-[#ffd700] border-t-transparent"></div>
    </div>
  ),
});

import {
  MapPin,
  ArrowLeft,
  ShieldAlert,
  Clock,
  Phone,
  Globe,
  Star,
  MessageSquare,
  Navigation,
  ExternalLink,
  Fish,
  Leaf,
} from 'lucide-react';

// TikTok icon (SVG custom karena lucide belum punya)
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.94a8.16 8.16 0 0 0 4.77 1.53V7.01a4.85 4.85 0 0 1-1-.32z"/>
  </svg>
);

// Facebook icon (SVG custom karena lucide versi terbaru tidak menyediakan brand icons)
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

// Instagram icon (SVG custom karena lucide versi terbaru tidak menyediakan brand icons)
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

// Helper to build social media URLs
function buildSocialUrl(platform: string, handle: string): string {
  if (!handle) return '';
  if (handle.startsWith('http')) return handle;
  const h = handle.replace('@', '');
  const map: Record<string, string> = {
    instagram: `https://instagram.com/${h}`,
    facebook: `https://facebook.com/${h}`,
    tiktok: `https://tiktok.com/@${h}`,
  };
  return map[platform] || h;
}

// ProgressBar skeleton
const BaitSkeleton = () => (
  <div className="bg-[#111] border border-[#222] rounded-lg p-4 animate-pulse">
    <div className="h-3 w-32 bg-[#222] rounded mb-3" />
    <div className="h-2 w-full bg-[#222] rounded" />
  </div>
);

// Radial skeleton
const FishSkeleton = () => (
  <div className="flex flex-col items-center gap-2 animate-pulse">
    <div className="w-24 h-24 rounded-full border-4 border-[#222] bg-[#1a1a1a]" />
    <div className="h-2 w-20 bg-[#222] rounded" />
  </div>
);

export default function SpotDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { spot, loading, error } = useSpotDetail(slug);

  // Dynamic relation state
  const [spotFishes, setSpotFishes] = useState<any[]>([]);
  const [spotBaits, setSpotBaits] = useState<any[]>([]);
  const [loadingFishes, setLoadingFishes] = useState(true);
  const [loadingBaits, setLoadingBaits] = useState(true);

  useEffect(() => {
    if (!slug) return;

    const fetchFishes = async () => {
      setLoadingFishes(true);
      try {
        const res = await apiService.getSpotFishes(slug);
        if (res.success) setSpotFishes(res.data || []);
      } catch {
        /* Silently ignore — relasi bisa kosong */
      } finally {
        setLoadingFishes(false);
      }
    };

    const fetchBaits = async () => {
      setLoadingBaits(true);
      try {
        const res = await apiService.getSpotBaits(slug);
        if (res.success) setSpotBaits(res.data || []);
      } catch {
        /* Silently ignore */
      } finally {
        setLoadingBaits(false);
      }
    };

    fetchFishes();
    fetchBaits();
  }, [slug]);

  // Review state (local, Phase 2 nanti akan dipindah ke API)
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviews, setReviews] = useState<Array<{ id: string; author: string; rating: number; text: string; date: string }>>([
    { id: 'r1', author: 'Budi Santoso', rating: 5, text: 'Tempat mancing yang mantap! Estimasi populasi ikan sangat akurat. Strike berkali-kali menggunakan umpan lumut.', date: 'Kemarin' },
    { id: 'r2', author: 'GalatamaMaster', rating: 4, text: 'Fasilitas bersih dan nyaman. Peta koordinat di website ini sangat membantu menemukan gerbang masuk.', date: '3 hari yang lalu' },
  ]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#000000] text-white flex flex-col justify-between">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-20">
          <div className="h-12 w-12 rounded-full border-t-2 border-[#ffd700] animate-spin" />
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !spot) {
    return (
      <div className="min-h-screen bg-[#000000] text-white flex flex-col justify-between">
        <Navbar />
        <div className="flex flex-col items-center justify-center p-20 gap-4">
          <ShieldAlert className="h-12 w-12 text-[#ffd700] animate-bounce" />
          <h2 className="text-2xl font-bold">Spot Tidak Ditemukan</h2>
          <p className="text-gray-500">Spot pemancingan yang Anda cari tidak tersedia di direktori kami.</p>
          <Link href="/spots" className="text-sm font-semibold text-[#ffd700] hover:underline mt-4">
            &larr; Kembali ke Direktori
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    setReviews([
      ...reviews,
      { id: Date.now().toString(), author: 'Angler Tamu', rating, text: reviewText, date: 'Baru saja' },
    ]);
    setReviewText('');
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back Link */}
        <Link href="/spots" className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#ffd700] mb-8 transition-colors cursor-pointer">
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Direktori Spot
        </Link>

        {/* Spot Layout Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Left Main Details */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="text-xs text-[#ffd700] font-mono tracking-widest uppercase font-semibold">
                  TELEMETRI SPOT MANCING
                </span>
                <span className="bg-[#111111] border border-[#ffd700]/30 rounded text-[#ffd700] px-2 py-0.5 text-[10px] font-bold font-mono flex items-center gap-0.5">
                  <Star className="h-3.5 w-3.5 fill-[#ffd700] stroke-[#ffd700]" />
                  {spot.Rating || spot.rating || 4.7} rating
                </span>
              </div>
              <h1 className="text-4xl font-extrabold text-white tracking-tight">{spot.Name || spot.name}</h1>
              <div className="flex flex-wrap gap-1.5 mt-0.5">
                {(spot.categories || spot.Categories || []).map((cat: string) => (
                  <span 
                    key={cat}
                    className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#ffd700]/10 border border-[#ffd700]/20 text-[#ffd700]"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <div className="flex flex-col gap-1.5 mt-1">
                <p className="text-sm text-gray-400 flex items-start gap-1">
                  <MapPin className="h-4 w-4 text-[#ffd700] shrink-0 mt-0.5" />
                  {spot.Address || spot.address}
                </p>
                {(spot.mapUrl || spot.map_url || spot.MapURL) && (
                  <a href={spot.mapUrl || spot.map_url || spot.MapURL} target="_blank" rel="noopener noreferrer" className="text-xs text-[#ffd700] hover:underline flex items-center gap-1 ml-5">
                    Buka di Google Maps &rarr;
                  </a>
                )}
              </div>
            </div>

            {/* Banner cover */}
            <div className="w-full h-80 rounded-lg overflow-hidden border border-[#222222] bg-[#222222]">
              <img
                src={spot.ImageURL || spot.image_url || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800'}
                alt={spot.Name || spot.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-3">
              <h3 className="text-lg font-bold text-white border-b border-[#222222] pb-2">Ulasan &amp; Profil</h3>
              <p className="text-gray-300 text-sm leading-relaxed sm:text-base">
                {spot.Description || spot.description || 'Lokasi memancing di Malang dengan potensi strike tinggi dan akses jalan yang mudah dikunjungi.'}
              </p>
            </div>

            {/* Fish Population Density — DYNAMIC */}
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-white border-b border-[#222222] pb-2">Kepadatan Populasi Spesies Ikan</h3>

              {loadingFishes ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-2">
                  {[1, 2, 3].map((n) => <FishSkeleton key={n} />)}
                </div>
              ) : spotFishes.length === 0 ? (
                <p className="text-gray-600 text-sm italic py-4">
                  Belum ada data spesies ikan untuk spot ini.
                </p>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-2">
                  {spotFishes.map((fRelation, idx) => {
                    const fId = fRelation.fishId || fRelation.fish_id || fRelation.FishID;
                    const fSlug = fRelation.fishSlug || fRelation.fish_slug || fRelation.FishSlug;
                    const fName = fRelation.fishName || fRelation.fish_name || fRelation.FishName;
                    const pct = fRelation.percentage || fRelation.Percentage || 0;
                    const avg = fRelation.avgWeight || fRelation.avg_weight || fRelation.AvgWeight || 0;
                    const icon = fRelation.fishIconUrl || fRelation.fish_icon_url || fRelation.FishIconURL || '';
                    return (
                      <div key={`fish-${fId || idx}`} className="relative group bg-[#111111] border border-[#222222] p-4 rounded-lg flex flex-col items-center justify-between">
                        <div className="flex items-center gap-2 mb-2 w-full justify-start border-b border-[#222] pb-2">
                          {icon ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={icon} alt="" className="h-8 w-12 rounded object-contain border border-[#ffd700]/30 shrink-0 bg-[#222]" />
                          ) : (
                            <Fish className="h-4 w-4 text-gray-500 shrink-0" />
                          )}
                          <span className="text-xs font-bold text-white truncate">{fName}</span>
                        </div>
                        <RadialChart
                          value={pct}
                          label=""
                          subtitle={`Rata: ${avg}kg`}
                        />
                        {fSlug && (
                          <Link
                            href={`/fishes/${fSlug}`}
                            className="absolute top-2 right-2 text-[10px] text-[#ffd700] bg-black/60 border border-[#333333] hover:border-[#ffd700] px-1.5 py-0.5 rounded cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            Info &rarr;
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Bait Effectiveness — DYNAMIC */}
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-white border-b border-[#222222] pb-2">Rekomendasi Umpan Teruji</h3>

              {loadingBaits ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                  {[1, 2].map((n) => <BaitSkeleton key={n} />)}
                </div>
              ) : spotBaits.length === 0 ? (
                <p className="text-gray-600 text-sm italic py-4">
                  Belum ada data rekomendasi umpan untuk spot ini.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                  {spotBaits.map((bRelation, idx) => {
                    const bName = bRelation.baitName || bRelation.bait_name || bRelation.BaitName;
                    const score = bRelation.effectivenessScore || bRelation.effectiveness_score || bRelation.EffectivenessScore || 0;
                    const notes = bRelation.notes || bRelation.Notes || '';
                    const bId = bRelation.baitId || bRelation.bait_id || bRelation.BaitID;
                    const icon = bRelation.baitIconUrl || bRelation.bait_icon_url || bRelation.BaitIconURL || bRelation.baitImageUrl || bRelation.bait_image_url || bRelation.BaitImageURL || '';
                    return (
                      <div key={`bait-${bId || idx}`} className="bg-[#111111] border border-[#222222] p-4 rounded-lg flex items-start gap-3">
                        <div className="h-10 w-10 rounded bg-[#161616] border border-[#333] flex items-center justify-center shrink-0 overflow-hidden">
                          {icon ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={icon} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <Leaf className="h-5 w-5 text-gray-500" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <ProgressBar
                            score={score}
                            label={bName}
                            detail={notes}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Review System */}
            <div className="flex flex-col gap-6 mt-4">
              <h3 className="text-lg font-bold text-white border-b border-[#222222] pb-2 flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-[#ffd700]" />
                Ulasan Anggota Komunitas
              </h3>

              {/* Review submit form */}
              <form onSubmit={handleReviewSubmit} className="bg-[#111111] border border-[#333333] p-5 rounded-lg flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 font-semibold uppercase">Beri Bintang:</span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} type="button" onClick={() => setRating(star)} className="focus:outline-none">
                        <Star className={`h-5 w-5 ${star <= rating ? 'text-[#ffd700] fill-[#ffd700]' : 'text-gray-600'}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  rows={3}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Berikan ulasan detail mengenai kondisi air, fasilitas, harga tiket, atau kendala di lokasi..."
                  className="w-full bg-[#1a1a1a] border border-[#333333] focus:border-[#ffd700] rounded p-3 text-sm focus:outline-none text-white"
                />
                <button
                  type="submit"
                  className="self-end px-4 py-2 bg-gradient-to-r from-[#ffd700] to-[#c9a84c] text-black font-bold text-xs rounded hover:brightness-105 active:scale-95 transition-all cursor-pointer shadow-[0_0_8px_rgba(255,215,0,0.15)]"
                >
                  Kirim Ulasan
                </button>
              </form>

              {/* Reviews List */}
              <div className="space-y-4">
                {reviews.map((rev) => (
                  <div key={rev.id} className="bg-[#111111] border border-[#333333] p-5 rounded-lg flex flex-col gap-2">
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white">{rev.author}</span>
                        <div className="flex items-center gap-0.5">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-[#ffd700] stroke-[#ffd700]" />
                          ))}
                        </div>
                      </div>
                      <span className="text-gray-500 font-mono">{rev.date}</span>
                    </div>
                    <p className="text-sm text-gray-300 leading-relaxed mt-1">{rev.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Info Panel */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Parameter Spot */}
            <div className="bg-[#111111] border border-[#333333] rounded-lg p-5 flex flex-col gap-4">
              <h3 className="text-xs text-gray-500 uppercase font-bold tracking-wider">Parameter Spot</h3>
              <ul className="space-y-4 text-xs">
                <li className="flex flex-col gap-1">
                  <span className="text-gray-500 font-semibold uppercase flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#ffd700]" />
                    Jam Operasional
                  </span>
                  <span className="text-sm text-white font-bold">{spot.OperatingHours || spot.operating_hours || '08:00 - 17:00'}</span>
                </li>

                <li className="flex flex-col gap-1">
                  <span className="text-gray-500 font-semibold uppercase flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-[#ffd700]" />
                    Biaya Masuk
                  </span>
                  <span className="text-sm text-white font-bold">
                    {(spot.EntryFee || spot.entry_fee) ? `Rp ${(spot.EntryFee || spot.entry_fee).toLocaleString('id-ID')}` : 'Liar / Gratis'}
                  </span>
                </li>

                <li className="flex flex-col gap-1">
                  <span className="text-gray-500 font-semibold uppercase flex items-center gap-1">
                    <Navigation className="h-3.5 w-3.5 text-[#ffd700]" />
                    Koordinat GPS
                  </span>
                  <span className="text-sm text-white font-mono font-bold">
                    {spot.Latitude || spot.latitude}, {spot.Longitude || spot.longitude}
                  </span>
                </li>
              </ul>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 mt-2">
                {(spot.Whatsapp || spot.whatsapp) && (
                  <a
                    href={`https://wa.me/${(spot.Whatsapp || spot.whatsapp).replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 items-center justify-center gap-1.5 rounded bg-[#25D366] text-black font-bold text-xs hover:brightness-105 transition-all shadow-[0_0_10px_rgba(37,211,102,0.2)]"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    Hubungi WhatsApp
                  </a>
                )}

                {(spot.Website || spot.website) && (
                  <a
                    href={(spot.Website || spot.website).startsWith('http') ? (spot.Website || spot.website) : `https://${spot.Website || spot.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 items-center justify-center gap-1.5 rounded border border-[#333333] hover:border-[#ffd700] text-white bg-transparent font-bold text-xs transition-colors"
                  >
                    <Globe className="h-4 w-4 shrink-0" />
                    Kunjungi Website
                  </a>
                )}
              </div>

              {/* Social Media Links */}
              {((spot.Instagram || spot.instagram) || (spot.Facebook || spot.facebook) || (spot.Tiktok || spot.tiktok)) && (
                <div className="mt-2 pt-4 border-t border-[#222222]">
                  <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-3">Media Sosial</p>
                  <div className="flex items-center gap-3">
                    {(spot.Instagram || spot.instagram) && (
                      <a
                        href={buildSocialUrl('instagram', spot.Instagram || spot.instagram)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Instagram"
                        className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1a1a1a] border border-[#333] hover:border-pink-500 hover:text-pink-400 text-gray-400 transition-colors cursor-pointer"
                      >
                         <InstagramIcon className="h-4 w-4" />
                      </a>
                    )}
                    {(spot.Facebook || spot.facebook) && (
                      <a
                        href={buildSocialUrl('facebook', spot.Facebook || spot.facebook)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Facebook"
                        className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1a1a1a] border border-[#333] hover:border-blue-500 hover:text-blue-400 text-gray-400 transition-colors cursor-pointer"
                      >
                         <FacebookIcon className="h-4 w-4" />
                      </a>
                    )}
                    {(spot.Tiktok || spot.tiktok) && (
                      <a
                        href={buildSocialUrl('tiktok', spot.Tiktok || spot.tiktok)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="TikTok"
                        className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1a1a1a] border border-[#333] hover:border-white hover:text-white text-gray-400 transition-colors cursor-pointer"
                      >
                        <TikTokIcon className="h-4 w-4" />
                      </a>
                    )}
                    {(spot.Website || spot.website) && (
                      <a
                        href={(spot.Website || spot.website).startsWith('http') ? (spot.Website || spot.website) : `https://${spot.Website || spot.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Website"
                        className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1a1a1a] border border-[#333] hover:border-[#ffd700] hover:text-[#ffd700] text-gray-400 transition-colors cursor-pointer"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Map using Leaflet */}
            <div className="bg-[#111111] border border-[#333333] rounded-lg p-5 flex flex-col gap-4">
              <h3 className="text-xs text-gray-500 uppercase font-bold tracking-wider">Kunci Koordinat Lokasi</h3>
              <div className="w-full h-40 relative">
                <SpotMap
                  spots={[{
                    name: spot.Name || spot.name,
                    latitude: spot.Latitude || spot.latitude,
                    longitude: spot.Longitude || spot.longitude,
                    address: spot.Address || spot.address,
                  }]}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
