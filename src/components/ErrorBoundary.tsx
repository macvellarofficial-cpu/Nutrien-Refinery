import React from 'react';
import { ShieldAlert, RotateCcw } from 'lucide-react';
import { COMPANY_INFO, OFFICIAL_ASSETS } from '../data/refineryData.ts';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    let readable = error.message || 'An unexpected application error occurred.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string; path?: string };
      if (parsed.error) {
        readable = `${parsed.error}${parsed.path ? ` (${parsed.path})` : ''}`;
      }
    } catch {
      // Plain error message
    }
    return { hasError: true, message: readable };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#121212] text-white flex items-center justify-center p-6">
          <div className="max-w-lg w-full border border-[#D4AF37]/30 bg-[#181818] p-8 rounded-lg shadow-2xl space-y-5">
            <div className="flex items-center gap-3">
              <img src={OFFICIAL_ASSETS.logoDark} alt="Nutrien Refinery" className="h-10 w-auto" />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">Nutrien Minerals Limited</p>
                <h1 className="text-lg font-display font-bold">System Notice</h1>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded bg-amber-950/40 border border-amber-500/30 text-sm text-amber-100">
              <ShieldAlert className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
              <p className="break-words">{this.state.message}</p>
            </div>
            <p className="text-xs text-zinc-400">
              Need immediate assistance? Contact our compliance desk at{' '}
              <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#D4AF37] underline">
                {COMPANY_INFO.email}
              </a>{' '}
              or {COMPANY_INFO.phone}.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#D4AF37] text-[#121212] font-semibold text-sm hover:bg-[#e5c24f] transition"
            >
              <RotateCcw className="w-4 h-4" />
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
