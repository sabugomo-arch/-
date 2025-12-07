import React, { useState } from 'react';
import { Loader2, Link as LinkIcon } from 'lucide-react';
import { analyzeUrl } from '../services/geminiService';
import { LinkItem, Translation, Language } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface AddLinkFormProps {
  onAdd: (item: LinkItem) => void;
  onResult: (shortUrl: string, originalUrl: string) => void;
  t: Translation;
  lang: Language;
}

// Custom Short URL Generator (Mocking the SC domain request)
const generateMockShortUrl = (): string => {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let id = '';
  // Generate a 5-character ID
  for (let i = 0; i < 5; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `https://SC/${id}`;
};

export const AddLinkForm: React.FC<AddLinkFormProps> = ({ onAdd, onResult, t, lang }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    let validUrl = url.trim();
    if (!/^https?:\/\//i.test(validUrl)) {
        validUrl = 'https://' + validUrl;
    }

    try {
      setLoading(true);
      
      // 1. Generate Custom Short URL (Synchronous & Instant)
      const shortUrl = generateMockShortUrl();
      
      // Show result immediately to user
      onResult(shortUrl, validUrl);

      // 2. Analyze with Gemini (Background process)
      const analysis = await analyzeUrl(validUrl, lang);

      const newItem: LinkItem = {
        id: uuidv4(),
        originalUrl: validUrl,
        shortUrl: shortUrl,
        title: analysis.title,
        description: analysis.description,
        emoji: analysis.emoji,
        category: analysis.category,
        createdAt: Date.now(),
      };

      onAdd(newItem);
      setUrl(''); // Clear input
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-6 relative z-10 px-2 sm:px-0">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 rounded-2xl blur opacity-30 group-hover:opacity-80 transition duration-1000 group-hover:duration-200 hidden sm:block"></div>
        
        {/* Mobile: Vertical Stack / Desktop: Horizontal Flex */}
        <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center bg-slate-900 rounded-2xl p-2 sm:border sm:border-slate-700 sm:shadow-2xl gap-3 sm:gap-0">
          
          <div className="flex items-center bg-slate-800 sm:bg-transparent rounded-xl sm:rounded-none border border-slate-700 sm:border-0 flex-grow p-1 sm:p-0">
              <div className="pl-3 pr-2 text-slate-400">
                {loading ? <Loader2 className="animate-spin text-indigo-400" size={20} /> : <LinkIcon size={20} className="text-indigo-400" />}
              </div>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder={t.pasteLabel}
                className="flex-grow bg-transparent text-white placeholder-slate-500 focus:outline-none py-3 sm:py-4 px-2 text-base sm:text-lg font-medium font-mono w-full"
                disabled={loading}
              />
          </div>

          <button
            type="submit"
            disabled={loading || !url.trim()}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white px-6 sm:px-10 py-3 sm:py-4 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20 whitespace-nowrap text-lg sm:text-xl w-full sm:w-auto active:scale-95 touch-manipulation"
          >
            {loading ? (
              <span>...</span>
            ) : (
              <>
                <span>{t.execute}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};