import { useEffect, useState } from 'react';
import { OFFICIAL_ASSETS } from '../data/refineryData.ts';

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 480);
    const t2 = setTimeout(() => setVisible(false), 820);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#0B0B0B] flex flex-col items-center justify-center transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-4 px-6 text-center">
        <img
          src={OFFICIAL_ASSETS.logoDark}
          alt="Nutrien Refinery"
          className="h-16 w-auto object-contain"
        />
        <div className="space-y-1">
          <p className="font-display font-extrabold tracking-[0.22em] text-sm uppercase text-[#D4AF37]">
            Nutrien Refinery
          </p>
          <p className="text-xs tracking-wider text-zinc-400">
            Nutrien Minerals Limited · Kampala, Uganda
          </p>
        </div>
        <div className="w-40 h-0.5 bg-zinc-800 overflow-hidden rounded-full mt-2">
          <div className="h-full bg-gradient-to-r from-[#0B5D3B] via-[#D4AF37] to-[#F3DF8D] w-full animate-pulse" />
        </div>
      </div>
    </div>
  );
}
