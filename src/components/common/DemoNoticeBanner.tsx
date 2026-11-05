import React, { useState } from 'react';
import { Info, X, Radio } from 'lucide-react';
import { firebaseStatus } from '../../lib/firebase';

export const DemoNoticeBanner: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-3 sm:p-3.5 mb-5 text-xs text-amber-900 shadow-sm transition-all">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="p-1 rounded-lg bg-amber-100 text-amber-800 flex-shrink-0 mt-0.5">
            <Radio className="w-3.5 h-3.5 animate-pulse text-amber-700" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-amber-900 tracking-tight">{firebaseStatus.connected ? 'FIREBASE-BACKED PREVIEW' : 'DEMONSTRATION PREVIEW MODE'}</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-200/70 text-amber-800">
                {firebaseStatus.connected ? 'Firestore Sync Enabled' : 'Local Mock State'}
              </span>
            </div>
            <p className="text-amber-800/90 mt-0.5 text-[11px] leading-relaxed">
              {firebaseStatus.connected
                ? 'Firestore listeners are enabled for shared incidents and bus locations. Driver simulator output remains clearly marked as demo data until real GPS hardware is connected.'
                : 'Firebase is not configured in this environment. Login, incidents, routes, and vehicle locations use the existing local mock state; vehicle locations and arrival ETAs are simulated demonstration data.'}
            </p>
          </div>
        </div>

        <button
          onClick={() => setDismissed(true)}
          className="text-amber-600 hover:text-amber-900 p-1 rounded-lg hover:bg-amber-100/60 transition flex-shrink-0"
          aria-label="Dismiss notice"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
