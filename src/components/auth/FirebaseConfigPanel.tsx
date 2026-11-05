import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, Database, KeyRound, RotateCcw, Save, ShieldAlert } from 'lucide-react';
import {
  FirebaseWebConfig,
  FIREBASE_CONFIG_STORAGE_KEY,
  defaultFirebaseWebConfig,
  getFirebaseWebConfig,
  saveFirebaseWebConfig,
  clearFirebaseWebConfig,
} from '../../lib/firebase';

const fields: Array<{ key: keyof FirebaseWebConfig; label: string; placeholder: string }> = [
  { key: 'apiKey', label: 'API key', placeholder: 'AIza...' },
  { key: 'authDomain', label: 'Auth domain', placeholder: 'your-project.firebaseapp.com' },
  { key: 'projectId', label: 'Project ID', placeholder: 'your-project-id' },
  { key: 'storageBucket', label: 'Storage bucket', placeholder: 'your-project.firebasestorage.app' },
  { key: 'messagingSenderId', label: 'Messaging sender ID', placeholder: '1234567890' },
  { key: 'appId', label: 'App ID', placeholder: '1:1234567890:web:...' },
];

export const FirebaseConfigPanel: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [config, setConfig] = useState<FirebaseWebConfig>(() => getFirebaseWebConfig());
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const hasBrowserConfig = useMemo(() => typeof window !== 'undefined' && Boolean(window.localStorage.getItem(FIREBASE_CONFIG_STORAGE_KEY)), []);

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    setMessage(null);
    setError(null);
    const missing = fields.filter((field) => !config[field.key].trim()).map((field) => field.label);
    if (missing.length > 0) {
      setError(`Please enter: ${missing.join(', ')}.`);
      return;
    }
    saveFirebaseWebConfig(config);
    setMessage('Saved in this browser. Reloading to initialize Firebase…');
    window.setTimeout(() => window.location.reload(), 500);
  };

  const handleClear = () => {
    clearFirebaseWebConfig();
    setConfig(defaultFirebaseWebConfig);
    setError(null);
    setMessage('Browser Firebase configuration cleared. Reloading local demo mode…');
    window.setTimeout(() => window.location.reload(), 500);
  };

  return (
    <section className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden">
      <button type="button" onClick={() => setOpen((value) => !value)} className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-slate-100 transition" aria-expanded={open}>
        <span className="flex items-center gap-2"><Database className="w-4 h-4 text-campus-primary" /><span><strong className="block text-xs text-campus-text">Firebase configuration</strong><span className="block text-[10px] text-campus-muted">Optional · stored only in this browser</span></span></span>
        <ChevronDown className={`w-4 h-4 text-campus-muted transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && <div className="border-t border-slate-200 p-4">
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[10px] leading-relaxed text-amber-900"><ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" /><span><strong>Web App config only.</strong> Paste the client configuration from Firebase Console. Never paste a service-account JSON file, private key, Admin SDK credential, or database secret here.</span></div>
        <form onSubmit={handleSave} className="grid sm:grid-cols-2 gap-3 mt-4">
          {fields.map((field) => <label key={field.key} className="block"><span className="text-[10px] font-bold text-campus-text">{field.label}</span><input type="text" value={config[field.key]} onChange={(event) => setConfig((current) => ({ ...current, [field.key]: event.target.value }))} placeholder={field.placeholder} autoComplete="off" spellCheck={false} className="mt-1 w-full rounded-lg border border-campus-border bg-white px-2.5 py-2 text-[11px] outline-none focus:border-campus-primary focus:ring-2 focus:ring-campus-primary/10" /></label>)}
          <div className="sm:col-span-2 flex flex-wrap items-center gap-2 pt-1"><button type="submit" className="inline-flex items-center gap-1.5 rounded-lg bg-campus-primary px-3 py-2 text-[11px] font-bold text-white hover:bg-campus-primary-hover"><Save className="w-3.5 h-3.5" /> Save & reload</button><button type="button" onClick={handleClear} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-[11px] font-bold text-slate-600 hover:bg-slate-100"><RotateCcw className="w-3.5 h-3.5" /> Clear browser config</button>{hasBrowserConfig && <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700"><CheckCircle2 className="w-3.5 h-3.5" /> Browser config saved</span>}</div>
        </form>
        {message && <p className="mt-3 text-[10px] font-semibold text-emerald-700">{message}</p>}
        {error && <p className="mt-3 text-[10px] font-semibold text-red-700">{error}</p>}
        <p className="mt-3 flex items-center gap-1 text-[10px] text-campus-muted"><KeyRound className="w-3 h-3" /> Firebase client keys are not Admin SDK secrets, but this setting is still local to this browser.</p>
      </div>}
    </section>
  );
};
