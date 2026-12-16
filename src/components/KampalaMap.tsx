import { useState, useEffect } from 'react';
import { APIProvider, Map as GoogleMap, AdvancedMarker, InfoWindow, Pin } from '@vis.gl/react-google-maps';
import { MapPin, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../data/refineryData.ts';
import { useApp } from '../context/AppContext.tsx';

export function KampalaMap({ heightClass = 'h-[360px]' }: { heightClass?: string }) {
  const { lang } = useApp();
  const [infoOpen, setInfoOpen] = useState(true);
  const [quotaBlocked, setQuotaBlocked] = useState(false);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  useEffect(() => {
    const onQuota = () => setQuotaBlocked(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  if (!apiKey || quotaBlocked) {
    return (
      <div className={`${heightClass} w-full rounded-xl border border-black/10 dark:border-white/15 bg-[#EFECE5] dark:bg-[#181818] flex flex-col items-center justify-center p-6 text-center space-y-3`}>
        <MapPin className="w-8 h-8 text-[#D4AF37]" />
        <div className="space-y-1 max-w-md">
          <p className="font-display font-bold text-base text-[#121212] dark:text-white">
            {COMPANY_INFO.brandName} — Kampala Facility
          </p>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            {COMPANY_INFO.fullAddress}
          </p>
          <p className="font-mono-tabular text-[11px] text-zinc-500">
            Coordinates: {COMPANY_INFO.coordinates.lat}° N, {COMPANY_INFO.coordinates.lng}° E
          </p>
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${COMPANY_INFO.coordinates.lat},${COMPANY_INFO.coordinates.lng}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#D4AF37] text-[#121212] font-semibold text-xs hover:bg-[#e5c24f] transition"
        >
          <span>Open Location in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className={`${heightClass} w-full rounded-xl overflow-hidden border border-black/10 dark:border-white/15 relative`}>
      <APIProvider apiKey={apiKey} libraries={['marker']} language={lang}>
        <GoogleMap
          mapId="DEMO_MAP_ID"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          defaultCenter={COMPANY_INFO.coordinates}
          defaultZoom={14}
          gestureHandling="cooperative"
          disableDefaultUI={false}
          className="w-full h-full"
        >
          <AdvancedMarker
            position={COMPANY_INFO.coordinates}
            title="Nutrien Refinery — Nutrien Minerals Limited"
            onClick={() => setInfoOpen(true)}
          >
            <Pin background="#D4AF37" borderColor="#121212" glyphColor="#121212" />
          </AdvancedMarker>

          {infoOpen && (
            <InfoWindow
              position={COMPANY_INFO.coordinates}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="p-1.5 text-zinc-900 max-w-[240px]">
                <p className="font-bold text-xs text-[#121212]">{COMPANY_INFO.brandName}</p>
                <p className="text-[11px] text-zinc-600 mt-0.5">{COMPANY_INFO.companyName}</p>
                <p className="text-[11px] text-zinc-700 mt-1">{COMPANY_INFO.fullAddress}</p>
                <p className="text-[11px] text-[#0B5D3B] font-semibold mt-1">
                  Licence {COMPANY_INFO.dealerLicence}
                </p>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </APIProvider>
    </div>
  );
}
