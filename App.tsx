import React, { useState, useEffect } from 'react';
import { LinkItem, ViewMode, Language } from './types';
import { translations } from './utils/translations';
import { AddLinkForm } from './components/AddLinkForm';
import { LinkCard } from './components/LinkCard';
import { ResultDisplay } from './components/ResultDisplay';
import { LayoutGrid, List as ListIcon, Search, Zap, QrCode, Globe } from 'lucide-react';

const STORAGE_KEY = 'smart_launcher_links_v2';
const LANG_KEY = 'smart_launcher_lang';

const App: React.FC = () => {
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.GRID);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Default to Japanese as requested
  const [lang, setLang] = useState<Language>('ja');
  
  // Result Display State
  const [lastResult, setLastResult] = useState<{short: string, original: string} | null>(null);

  // Load from local storage
  useEffect(() => {
    const savedLinks = localStorage.getItem(STORAGE_KEY);
    if (savedLinks) {
      try {
        setLinks(JSON.parse(savedLinks));
      } catch (e) {
        console.error("Failed to parse saved links");
      }
    }
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang && ['ja', 'en', 'zh', 'ko'].includes(savedLang)) {
        setLang(savedLang as Language);
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
  }, [links]);

  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
  }, [lang]);

  const handleAddLink = (item: LinkItem) => {
    setLinks(prev => [item, ...prev]);
  };

  const handleResult = (shortUrl: string, originalUrl: string) => {
    setLastResult({ short: shortUrl, original: originalUrl });
  };

  const handleDeleteLink = (id: string) => {
    if (window.confirm(translations[lang].deleteConfirm)) {
      setLinks(prev => prev.filter(l => l.id !== id));
    }
  };

  const t = translations[lang];

  // Filter Logic
  const categories = [t.categoryAll, ...Array.from(new Set(links.map(l => l.category)))];

  const filteredLinks = links.filter(link => {
    const matchesSearch = 
      link.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      link.originalUrl.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (link.shortUrl && link.shortUrl.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (link.description && link.description.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === t.categoryAll || link.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen pb-20 px-4 sm:px-6 lg:px-8 font-sans selection:bg-indigo-500/30 relative overflow-x-hidden">
      
      {/* Language Switcher (Top Right) */}
      <div className="absolute top-4 right-3 sm:right-4 z-50">
        <div className="relative group">
            <button className="flex items-center gap-2 bg-slate-800/80 backdrop-blur-md hover:bg-slate-700 text-slate-300 px-3 py-2 rounded-full text-xs sm:text-sm border border-slate-700 transition-colors shadow-lg active:scale-95 touch-manipulation">
                <Globe size={14} />
                <span className="uppercase font-bold">{lang}</span>
            </button>
            <div className="absolute right-0 mt-2 w-32 bg-slate-800 border border-slate-700 rounded-lg shadow-xl overflow-hidden hidden group-hover:block animate-in fade-in zoom-in-95 duration-200 z-50">
                {(['ja', 'en', 'zh', 'ko'] as Language[]).map((l) => (
                    <button
                        key={l}
                        onClick={() => setLang(l)}
                        className={`w-full text-left px-4 py-3 sm:py-2 text-sm hover:bg-slate-700 border-b border-slate-700/50 last:border-0 touch-manipulation ${lang === l ? 'text-indigo-400 font-bold' : 'text-slate-300'}`}
                    >
                        {l === 'ja' && '日本語'}
                        {l === 'en' && 'English'}
                        {l === 'zh' && '中文'}
                        {l === 'ko' && '한국어'}
                    </button>
                ))}
            </div>
        </div>
      </div>

      {/* Header Section */}
      <header className="pt-16 sm:pt-20 pb-6 sm:pb-8 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center justify-center p-2 bg-indigo-500/10 rounded-full mb-4 ring-1 ring-indigo-500/30 backdrop-blur-sm">
          <Zap size={14} className="text-yellow-400 mr-2" />
          <span className="text-indigo-200 text-[10px] sm:text-xs font-bold tracking-wider uppercase">{t.appDesc}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-indigo-300 mb-6 tracking-tight leading-tight px-2">
          {t.appTitle}
        </h1>

        {/* Input Form */}
        <AddLinkForm onAdd={handleAddLink} onResult={handleResult} t={t} lang={lang} />
      </header>

      {/* Result Area (Prominent) */}
      {lastResult && (
        <ResultDisplay 
            shortUrl={lastResult.short} 
            originalUrl={lastResult.original} 
            t={t}
            onClose={() => setLastResult(null)} 
        />
      )}

      {/* Main Content Area (History) */}
      <main className="max-w-7xl mx-auto border-t border-slate-800 pt-8 sm:pt-10">
        
        {/* Toolbar */}
        {links.length > 0 && (
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6 sm:mb-8 bg-glass border border-glassBorder p-3 sm:p-4 rounded-2xl backdrop-blur-md">
            
            {/* Search */}
            <div className="relative w-full md:w-auto md:min-w-[300px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder={t.searchPlaceholder} 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700 text-slate-200 rounded-xl pl-10 pr-4 py-3 sm:py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all text-sm sm:text-base"
              />
            </div>

            {/* Filters & View Toggle */}
            <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 no-scrollbar">
              <div className="flex gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-2 sm:py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex-shrink-0 touch-manipulation ${
                      selectedCategory === cat 
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' 
                        : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              
              <div className="h-6 w-px bg-slate-700 mx-2 hidden md:block"></div>

              <div className="flex bg-slate-800/50 p-1 rounded-lg border border-slate-700 ml-auto md:ml-0">
                <button 
                  onClick={() => setViewMode(ViewMode.GRID)}
                  className={`p-2 sm:p-1.5 rounded-md transition-all touch-manipulation ${viewMode === ViewMode.GRID ? 'bg-slate-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                >
                  <LayoutGrid size={18} />
                </button>
                <button 
                  onClick={() => setViewMode(ViewMode.LIST)}
                  className={`p-2 sm:p-1.5 rounded-md transition-all touch-manipulation ${viewMode === ViewMode.LIST ? 'bg-slate-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                >
                  <ListIcon size={18} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {links.length === 0 && !lastResult && (
          <div className="text-center py-20 opacity-30 px-4">
            <div className="flex justify-center mb-4">
                <QrCode size={64} className="text-slate-600"/>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">{t.readyTitle}</h3>
            <p className="text-slate-400 text-sm">{t.readyDesc}</p>
          </div>
        )}

        {/* Content Grid/List */}
        <div className={
          viewMode === ViewMode.GRID 
            ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6" 
            : "flex flex-col gap-3"
        }>
          {filteredLinks.map(link => (
            <LinkCard 
              key={link.id} 
              item={link} 
              viewMode={viewMode}
              onDelete={handleDeleteLink}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default App;