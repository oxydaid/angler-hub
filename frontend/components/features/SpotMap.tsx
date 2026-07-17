'use client';

import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MapSpot {
  name: string;
  latitude: number;
  longitude: number;
  address?: string;
  slug?: string;
}

interface SpotMapProps {
  spots: MapSpot[];
  center?: [number, number];
  zoom?: number;
}

export default function SpotMap({ spots, center = [-7.9839, 112.6214], zoom = 11 }: SpotMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Jika mapInstance sudah ada, hapus map sebelum inisialisasi ulang
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Tentukan titik tengah peta
    const mapCenter = spots.length === 1 
      ? [spots[0].latitude, spots[0].longitude] as L.LatLngTuple
      : center as L.LatLngTuple;

    const mapZoom = spots.length === 1 ? 14 : zoom;

    // Inisialisasi Peta Leaflet
    const map = L.map(mapRef.current).setView(mapCenter, mapZoom);
    mapInstanceRef.current = map;

    // Tambahkan Tile Layer (Peta Dasar) OpenStreetMap dengan filter dark mode
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Marker Emas Berdenyut Kustom (Premium Gold SVG Marker)
    const goldIcon = L.divIcon({
      html: `
        <div class="flex items-center justify-center">
          <div class="relative flex h-8 w-8 items-center justify-center">
            <div class="absolute h-full w-full animate-ping rounded-full bg-[#ffd700]/30 opacity-75"></div>
            <div class="relative flex h-5 w-5 items-center justify-center rounded-full bg-[#ffd700] shadow-[0_0_10px_rgba(255,215,0,0.6)]">
              <svg class="h-3 w-3 text-black fill-current" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
          </div>
        </div>
      `,
      className: 'custom-leaflet-marker',
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32]
    });

    // Tambahkan Marker untuk setiap spot
    spots.forEach((spot) => {
      if (!spot.latitude || !spot.longitude) return;
      
      const marker = L.marker([spot.latitude, spot.longitude], { icon: goldIcon }).addTo(map);
      
      const popupContent = `
        <div style="color: #f4f4f5; font-family: sans-serif; font-size: 12px; padding: 4px;">
          <h4 style="margin: 0 0 4px 0; font-weight: bold; font-size: 13px; color: #ffd700;">${spot.name}</h4>
          ${spot.address ? `<p style="margin: 0 0 6px 0; color: #a3a3a3;">${spot.address}</p>` : ''}
          ${spot.slug ? `<a href="/spots/${spot.slug}" style="display: inline-block; color: #c9a84c; text-decoration: none; font-weight: bold; margin-top: 4px;">Lihat Rincian &rarr;</a>` : ''}
        </div>
      `;
      
      marker.bindPopup(popupContent);
    });

    // Sesuaikan bounds jika terdapat banyak spot
    if (spots.length > 1) {
      const validLatLngs = spots
        .filter(s => s.latitude && s.longitude)
        .map(s => L.latLng(s.latitude, s.longitude));

      if (validLatLngs.length > 0) {
        const bounds = L.latLngBounds(validLatLngs);
        map.fitBounds(bounds, { padding: [40, 40] });
      }
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [spots, center, zoom]);

  return (
    <div className="relative w-full h-full overflow-hidden rounded-lg border border-charcoal shadow-[0_0_20px_rgba(0,0,0,0.5)]">
      {/* Stylesheet injector untuk membuat peta osm menjadi dark mode */}
      <style jsx global>{`
        .leaflet-container {
          background: #09090b !important;
          width: 100%;
          height: 100%;
        }
        /* Filter CSS untuk mengubah peta OpenStreetMap menjadi Dark Mode */
        .leaflet-tile-container {
          filter: invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%);
        }
        .leaflet-bar {
          border: 1px solid #333333 !important;
          background: #111111 !important;
        }
        .leaflet-bar a, .leaflet-bar a:hover {
          background-color: #111111 !important;
          color: #ffd700 !important;
          border-bottom: 1px solid #333333 !important;
        }
        .leaflet-popup-content-wrapper {
          background: #111111 !important;
          color: white !important;
          border: 1px solid #333333 !important;
          border-radius: 8px !important;
          box-shadow: 0 0 15px rgba(0,0,0,0.5) !important;
        }
        .leaflet-popup-content,
        .leaflet-popup-content h4,
        .leaflet-popup-content p,
        .leaflet-popup-content a {
          color: #f4f4f5 !important;
        }
        .leaflet-popup-content h4 {
          color: #ffd700 !important;
        }
        .leaflet-popup-content a {
          color: #c9a84c !important;
        }
        .leaflet-popup-tip {
          background: #111111 !important;
          border: 1px solid #333333 !important;
        }
      `}</style>
      <div ref={mapRef} className="w-full h-full" />
    </div>
  );
}
