import React, { useState } from 'react';
import { Bus, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, UserRound, Wrench } from 'lucide-react';
import { UserRole } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { FirebaseConfigPanel } from './FirebaseConfigPanel';

type LoginRole = 'student' | 'driver' | 'admin' | 'fleet';

const accounts: Array<{ role: LoginRole; label: string; email: string; password: string; icon: React.ReactNode }> = [
  { role: 'student', label: 'Student', email: 'student@campus.edu', password: 'student123', icon: <UserRound className="w-4 h-4" /> },
  { role: 'driver', label: 'Driver', email: 'driver@campus.edu', password: 'driver123', icon: <Bus className="w-4 h-4" /> },
  { role: 'admin', label: 'Transport Admin', email: 'admin@campus.edu', password: 'admin123', icon: <ShieldCheck className="w-4 h-4" /> },
  { role: 'fleet', label: 'Fleet / Management', email: 'staff@campus.edu', password: 'fleet123', icon: <Wrench className="w-4 h-4" /> },
];

const roleToUserRole = (role: LoginRole): UserRole => role === 'fleet' ? 'staff' : role;

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const [role, setRole] = useState<LoginRole>('student');
  const [email, setEmail] = useState('student@campus.edu');
  const [password, setPassword] = useState('student123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectRole = (nextRole: LoginRole) => {
    const account = accounts.find((item) => item.role === nextRole)!;
    setRole(nextRole);
    setEmail(account.email);
    setPassword(account.password);
    setError(null);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);
    const result = await login(email, password, roleToUserRole(role));
    if (!result.success) setError(result.error || 'Unable to sign in with these demo credentials.');
    setIsSubmitting(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#eef5ff] via-white to-[#f5f9ff] flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-5xl grid lg:grid-cols-[1.05fr_0.95fr] bg-white rounded-[2rem] border border-blue-100 shadow-2xl shadow-blue-900/10 overflow-hidden">
        <section className="hidden lg:flex flex-col justify-between bg-campus-primary text-white p-10 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-white/10" />
          <div className="absolute -left-24 -bottom-28 w-80 h-80 rounded-full bg-blue-300/10" />
          <div className="relative">
            <div className="flex items-center gap-3"><div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center"><Bus className="w-6 h-6" /></div><div><div className="font-extrabold tracking-tight text-xl">CAMPUS RIDE</div><div className="text-xs text-blue-100">Smart college transportation</div></div></div>
            <div className="mt-24 max-w-md"><p className="text-xs uppercase tracking-[0.2em] text-blue-200 font-bold">Demonstration portal</p><h1 className="text-4xl font-extrabold leading-tight mt-4">Move through campus with clarity.</h1><p className="text-blue-100 mt-5 leading-relaxed">Access the student, driver, transport administration, or fleet demonstration workspace.</p></div>
          </div>
          <div className="relative flex items-center gap-2 text-xs text-blue-100"><ShieldCheck className="w-4 h-4" /> Demo accounts only · no production security or emergency connection</div>
        </section>

        <section className="p-6 sm:p-10">
          <div className="lg:hidden flex items-center gap-3 mb-8"><div className="w-11 h-11 rounded-2xl bg-campus-primary text-white flex items-center justify-center"><Bus className="w-5 h-5" /></div><div><div className="font-extrabold text-campus-text">CAMPUS RIDE</div><div className="text-xs text-campus-muted">Smart college transportation</div></div></div>
          <div><p className="text-xs uppercase tracking-[0.18em] text-campus-primary font-bold">Demo sign in</p><h2 className="text-3xl font-extrabold text-campus-text mt-2">Choose your workspace</h2><p className="text-sm text-campus-muted mt-2">Use one of the predefined demo accounts below. No real password is stored.</p></div>

          <div className="grid grid-cols-2 gap-2 mt-7">
            {accounts.map((account) => <button key={account.role} type="button" onClick={() => selectRole(account.role)} className={`flex items-center gap-2 rounded-xl border px-3 py-3 text-left text-xs font-bold transition ${role === account.role ? 'border-campus-primary bg-campus-primary-light text-campus-primary ring-2 ring-campus-primary/10' : 'border-campus-border text-campus-muted hover:bg-campus-bg'}`}>{account.icon}<span>{account.label}</span></button>)}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block"><span className="text-xs font-bold text-campus-text">Username / email</span><div className="relative mt-1.5"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-campus-muted" /><input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-xl border border-campus-border bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-campus-primary focus:ring-4 focus:ring-campus-primary/10" placeholder="name@campus.edu" /></div></label>
            <label className="block"><span className="text-xs font-bold text-campus-text">Password</span><div className="relative mt-1.5"><LockKeyhole className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-campus-muted" /><input required type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-xl border border-campus-border bg-white py-3 pl-10 pr-11 text-sm outline-none focus:border-campus-primary focus:ring-4 focus:ring-campus-primary/10" placeholder="Demo password" /><button type="button" onClick={() => setShowPassword((visible) => !visible)} className="absolute right-3 top-1/2 -translate-y-1/2 text-campus-muted hover:text-campus-primary" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button></div></label>
            {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-700">{error}</div>}
            <button disabled={isSubmitting} type="submit" className="w-full rounded-xl bg-campus-primary py-3.5 text-sm font-extrabold text-white shadow-primary-glow transition hover:bg-campus-primary-hover disabled:cursor-not-allowed disabled:opacity-60">{isSubmitting ? 'Signing in…' : `Login as ${accounts.find((account) => account.role === role)?.label}`}</button>
          </form>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/60 p-4"><p className="text-[11px] font-extrabold uppercase tracking-wider text-campus-primary">Demo credentials</p><div className="mt-2 grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] text-campus-muted">{accounts.map((account) => <div key={account.role}><strong className="text-campus-text">{account.label}:</strong> {account.email} / {account.password}</div>)}</div><p className="text-[10px] text-campus-muted mt-3">This prototype login is for demonstrations only and does not provide production-grade security.</p></div>
          <FirebaseConfigPanel />
        </section>
      </div>
    </main>
  );
};
