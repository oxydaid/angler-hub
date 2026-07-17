import { useState, useEffect } from 'react';
import { apiService } from '../lib/api';

export function useBaits() {
  const [baits, setBaits] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBaits = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.getBaits();
      if (res.success) {
        setBaits(res.data || []);
      } else {
        setError(res.message || 'Gagal memuat data umpan');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal terhubung ke server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBaits();
  }, []);

  return { baits, loading, error, refetch: fetchBaits };
}

export function useBaitDetail(slug: string) {
  const [bait, setBait] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    const fetchDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await apiService.getBaitBySlug(slug);
        if (res.success) {
          setBait(res.data);
        } else {
          setError(res.message || 'Gagal memuat detail umpan');
        }
      } catch (err: any) {
        setError(err.response?.data?.message || 'Gagal memuat detail umpan');
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [slug]);

  return { bait, loading, error };
}
