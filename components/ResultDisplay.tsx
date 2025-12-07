import React, { useState } from 'react';
import { Copy, Check, X, QrCode } from 'lucide-react';
import { Translation } from '../types';

interface ResultDisplayProps {
  shortUrl: string;
  originalUrl: string;
  t: Translation;
  onClose: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ shortUrl, originalUrl, t, onClose }) => {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedQr, setCopiedQr] = useState(false);

  // Large QR Code
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(shortUrl)}`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleCopyQrUrl = async () => {
     try {
       await navigator.clipboard.writeText(qrCodeUrl);
       setCopiedQr(true);
       setTimeout(() => setCopiedQr(false), 2000);
     } catch (err) {
       console.error(err);
     }
  };

  return (
    <div className="w-full max-w-5xl mx-auto mb-10 animate-in slide-in-from-top-4 fade-in duration-500 px-2 sm:px-0">
      <div className="bg-slate-900 border border-indigo-500/50 rounded-3xl p-4 sm:p-6 md:p-10 shadow-2xl relative overflow-hidden">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors z-10 active:scale-95 touch-manipulation"
          title={t.close}
        >
          <X size={24} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          
          {/* LEFT: QR CODE (Large) */}
          <div className="flex flex-col items-center pt-6 md:pt-0">
             <div className="bg-white p-3 sm:p-4 rounded-3xl shadow-lg shadow-black/50 mb-6 transform hover:scale-[1.02] transition-transform duration-300 w-full max-w-[240px] sm:max-w-[280px] md:max-w-[320px] aspect-square flex items-center justify-center">
                <img 
                    src={qrCodeUrl} 
                    alt="QR Code" 
                    className="w-full h-full object-contain" 
                />
             </div>
             
             {/* QR Copy Button */}
             <button 
              onClick={handleCopyQrUrl}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all active:scale-95 touch-manipulation text-base sm:text-lg ${
                copiedQr 
                  ? 'bg-green-500 text-white' 
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
              }`}
            >
              {copiedQr ? <Check size={20} /> : <QrCode size={20} />}
              <span>QR {t.copy}</span>
            </button>
          </div>

          {/* RIGHT: SHORT URL (Large) */}
          <div className="flex flex-col justify-center h-full">
            <h3 className="text-slate-400 font-medium mb-4 uppercase tracking-widest text-xs sm:text-sm text-center md:text-left">
                {t.shortUrlLabel}
            </h3>

            <div className="bg-black/30 rounded-2xl border border-indigo-500/30 p-4 sm:p-6 md:p-8 mb-6 relative group hover:bg-black/40 transition-colors">
                <p className="text-3xl sm:text-5xl md:text-6xl font-black text-indigo-300 tracking-tighter break-all font-mono leading-none text-center md:text-left">
                    {shortUrl}
                </p>
            </div>

            {/* URL Copy Button */}
            <div className="flex justify-center md:justify-start">
                 <button 
                  onClick={handleCopyUrl}
                  className={`flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg sm:text-xl transition-all shadow-lg transform active:scale-95 w-full md:w-auto justify-center touch-manipulation ${
                    copiedUrl 
                      ? 'bg-green-500 text-white shadow-green-500/20' 
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/30'
                  }`}
                >
                  {copiedUrl ? <Check size={24} /> : <Copy size={24} />}
                  <span>{copiedUrl ? t.copied : t.copy}</span>
                </button>
            </div>
            
            <p className="mt-6 sm:mt-8 text-slate-500 text-xs sm:text-sm text-center md:text-left break-all px-2 md:px-0">
               {originalUrl.length > 50 ? originalUrl.substring(0, 50) + '...' : originalUrl}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};