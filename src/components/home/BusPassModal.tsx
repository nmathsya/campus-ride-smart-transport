import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTransport } from '../../context/TransportContext';
import { X, QrCode, CheckCircle2, ShieldCheck, Bus, Calendar, User, Download, Share2 } from 'lucide-react';

interface BusPassModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BusPassModal: React.FC<BusPassModalProps> = ({ isOpen, onClose }) => {
  const { user, studentData } = useAuth();
  const { selectedRoute } = useTransport();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div 
        className="fixed inset-0" 
        onClick={onClose} 
      />

      <div className="relative z-10 w-full max-w-md bg-white rounded-card-lg border border-campus-border shadow-modal overflow-hidden p-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-campus-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-campus-primary flex items-center justify-center text-white">
              <Bus className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base text-campus-text">Digital Student Bus Pass</h3>
              <p className="text-[11px] text-campus-muted">Semester Transit Authorization</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-campus-muted hover:text-campus-text hover:bg-gray-100 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Digital Pass Card */}
        <div className="mt-5 rounded-2xl bg-gradient-to-br from-[#1E2540] to-[#121626] text-white p-5 shadow-lg relative overflow-hidden">
          {/* Subtle Background Pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-campus-primary/20 rounded-full blur-xl pointer-events-none" />

          {/* Pass Top Branding */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xs tracking-wider">CAMPUS RIDE PASS</span>
              <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-campus-mint/20 text-campus-mint font-bold">
                VALID
              </span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>RFID Active</span>
            </div>
          </div>

          {/* Student Profile Info */}
          <div className="flex items-center gap-3.5 my-4">
            <div className="w-14 h-14 rounded-xl bg-campus-primary text-white flex items-center justify-center text-lg font-extrabold ring-2 ring-white/20" aria-label="Mathsya N initials avatar">
              MN
            </div>
            <div>
              <div className="font-bold text-base leading-tight">{user?.full_name || 'Mathsya N'}</div>
              <div className="text-xs text-gray-300 mt-0.5">Student ID not provided</div>
              <div className="text-[11px] text-gray-400">{studentData?.department || 'Student profile'}</div>
            </div>
          </div>

          {/* Route & Validity Meta */}
          <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs my-3">
            <div>
              <span className="text-gray-400 block text-[10px] uppercase font-semibold">Authorized Line</span>
              <span className="font-semibold text-gray-100 truncate block">All Campus Corridors</span>
            </div>
            <div>
              <span className="text-gray-400 block text-[10px] uppercase font-semibold">Valid Through</span>
              <span className="font-semibold text-gray-100 block">Dec 31, 2026</span>
            </div>
          </div>

          {/* QR Code Verification Display */}
          <div className="mt-4 flex flex-col items-center justify-center p-4 bg-white rounded-xl text-gray-900">
            {/* Visual QR representation */}
            <div className="w-32 h-32 border-2 border-gray-900 p-2 rounded-lg flex items-center justify-center bg-white relative">
              <QrCode className="w-28 h-28 text-gray-900" />
            </div>
            <div className="mt-2 text-center">
              <span className="font-mono text-xs font-bold text-gray-700 tracking-wider">CR-PASS-2026-88910</span>
              <p className="text-[10px] text-gray-500 mt-0.5">Hold near onboard bus scanner to tap in</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 flex items-center gap-2">
          <button
            onClick={() => alert('Bus Pass saved to Apple / Google Wallet demonstration')}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-campus-primary text-white text-xs font-semibold hover:bg-campus-primary-hover shadow-primary-glow transition active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Add to Wallet</span>
          </button>
          <button
            onClick={onClose}
            className="py-2.5 px-4 rounded-xl bg-campus-bg text-campus-text text-xs font-semibold border border-campus-border hover:bg-gray-100 transition active:scale-95"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
