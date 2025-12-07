import React, { useState } from 'react';
import { LinkItem, ViewMode } from '../types';
import { Trash2, ExternalLink, Copy, QrCode, Check } from 'lucide-react';

interface LinkCardProps {
  item: LinkItem;
  viewMode: ViewMode;
  onDelete: (id: string) => void;
}

export const LinkCard: React.FC<LinkCardProps> = ({ item, viewMode, onDelete }) => {
  const [showQr, setShowQr] = useState(false);
  const [copied, setCopied] = useState(false);

  // Use Short URL if available, else original
  const displayUrl = item.shortUrl || item.originalUrl;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(displayUrl)}`;

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    navigator.clipboard.writeText(displayUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onDelete(item.id);
  };

  const toggleQr = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setShowQr(!showQr);
  };

  // Intercept SC links to open original URL (Mock launcher behavior)
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (displayUrl.startsWith('https://SC/')) {
        e.preventDefault();
        window.open(item.originalUrl, '_blank');
    }
  };

  if (viewMode === ViewMode.LIST) {
    return (
      <div className="relative group flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-glass border border-glassBorder rounded-xl hover:bg-white/5 active:scale-[0.99] transition-all duration-200">
        <div 
            onClick={toggleQr}
            className="cursor-pointer flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center bg-white/10 rounded-lg border border-white/5 hover:bg-white/20 transition-colors overflow-hidden active:scale-95 touch-manipulation"
        >
            {showQr ? (
                <img src={qrCodeUrl} alt="QR" className="w-full h-full object-cover" />
            ) : (
                <span className="text-2xl sm:text-3xl select-none">{item.emoji}</span>
            )}
        </div>
        
        <div className="flex-grow min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-bold text-white truncate text-base sm:text-lg">{item.title}</h3>
            <span className="text-[9px] sm:text-[10px] uppercase px-1.5 py-0.5 rounded-full bg-slate-700 text-slate-300 border border-slate-600 flex-shrink-0">
              {item.category}
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <a 
                href={displayUrl} 
                onClick={handleLinkClick}
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-indigo-400 hover:text-indigo-300 text-xs sm:text-sm font-mono truncate hover:underline block max-w-full"
            >
                {displayUrl}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1">
          <button onClick={toggleQr} className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors active:scale-95 touch-manipulation" title="Toggle QR">
            <QrCode size={16} />
          </button>
          <button onClick={handleCopy} className="p-2 hover:bg-indigo-500/20 rounded-lg text-slate-400 hover:text-indigo-400 transition-colors active:scale-95 touch-manipulation" title="Copy URL">
            {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
          </button>
          <a href={item.originalUrl} target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors active:scale-95 touch-manipulation" title="Open Original">
            <ExternalLink size={16} />
          </a>
          <button onClick={handleDelete} className="p-2 hover:bg-red-500/20 rounded-lg text-slate-400 hover:text-red-400 transition-colors active:scale-95 touch-manipulation" title="Remove">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    );
  }

  // Grid Mode
  return (
    <div className="relative h-full perspective-1000">
      <div className={`relative flex flex-col h-full bg-glass border border-glassBorder rounded-2xl p-4 sm:p-5 hover:border-indigo-500/30 transition-all duration-300 active:scale-[0.98] ${showQr ? 'bg-white/10' : ''}`}>
        
        {/* Header */}
        <div className="flex justify-between items-start mb-3 sm:mb-4">
            <div className="relative">
                <div 
                    onClick={toggleQr}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center text-3xl sm:text-4xl bg-gradient-to-br from-indigo-500/20 to-purple-500/10 border border-white/10 shadow-inner cursor-pointer hover:scale-105 active:scale-95 transition-transform touch-manipulation"
                >
                    {item.emoji}
                </div>
                {/* QR Overlay when active */}
                {showQr && (
                    <div className="absolute top-0 left-0 w-48 z-20 bg-white p-2 rounded-xl shadow-2xl animate-in fade-in zoom-in duration-200 origin-top-left border-4 border-white">
                         <img src={qrCodeUrl} alt="QR Code" className="w-full h-auto rounded-lg" />
                         <div className="text-center mt-2">
                            <p className="text-[10px] text-slate-800 font-mono break-all leading-tight">{displayUrl}</p>
                         </div>
                    </div>
                )}
            </div>
            
            <div className="flex gap-1">
                <button 
                    onClick={handleCopy}
                    className={`p-2 rounded-lg transition-colors active:scale-95 touch-manipulation ${copied ? 'bg-green-500/20 text-green-400' : 'hover:bg-white/10 text-slate-400 hover:text-white'}`}
                    title="Copy Link"
                >
                   {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <button 
                    onClick={toggleQr}
                    className={`p-2 rounded-lg transition-colors active:scale-95 touch-manipulation ${showQr ? 'bg-indigo-500 text-white' : 'hover:bg-white/10 text-slate-400 hover:text-white'}`}
                    title="Show QR"
                >
                   <QrCode size={16} />
                </button>
            </div>
        </div>

        {/* Content */}
        <div className="flex-grow">
          <h3 className="font-bold text-base sm:text-lg text-white mb-2 leading-tight">{item.title}</h3>
          
          <div className="bg-black/30 rounded-lg p-2 mb-3 border border-white/5">
             <a 
                href={displayUrl}
                onClick={handleLinkClick}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[10px] sm:text-xs text-indigo-300 font-mono truncate cursor-pointer hover:text-indigo-200 hover:underline"
             >
                {displayUrl}
             </a>
          </div>

          <p className="text-xs text-slate-400 line-clamp-2">{item.description}</p>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-3 sm:mt-4 pt-3 border-t border-white/5">
          <span className="text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold text-slate-500">
            {item.category}
          </span>
          <div className="flex gap-2">
            <a 
                href={item.originalUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-white transition-colors p-1 active:scale-95 touch-manipulation"
                title="Open Original URL"
            >
                <ExternalLink size={14} />
            </a>
            <button 
                onClick={handleDelete}
                className="text-slate-500 hover:text-red-400 transition-colors p-1 active:scale-95 touch-manipulation"
            >
                <Trash2 size={14} />
            </button>
          </div>
        </div>

      </div>
      
      {/* Click outside closer for QR */}
      {showQr && (
        <div className="fixed inset-0 z-10 bg-transparent" onClick={() => setShowQr(false)} />
      )}
    </div>
  );
};