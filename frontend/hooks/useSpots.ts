import { useState, useEffect } from 'react';
import { apiService } from '../lib/api';

export function useSpots() {
  const [spots, setSpots] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [meta, setMeta] = useState<any>(null);

  const fetchSpots = async (page = 1, limit = 12) => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.getSpots(page, limit);
      if (res.success) {
        setSpots(res.data || []);
        setMeta(res.meta || null);
      } else {
        setError(res.message || 'Gagal memuat data spot memancing');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal terhubung ke server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpots();
  }, []);

  return { spots, loading, error, meta, refetch: fetchSpots };
}

export function useSpotDetail(slug: string) {
  const [spot, setSpot] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    const fetchDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await apiService.getSpotBySlug(slug);
        if (res.success) {
          setSpot(res.data);
        } else {
          setError(res.message || 'Gagal memuat detail spot memancing');
        }
      } catch (err: any) {
        setError(err.response?.data?.message || 'Gagal memuat detail spot memancing');
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [slug]);

  return { spot, loading, error };
}
