
import React from 'react';
import { useApp, Language, Theme } from '../store';
import { Globe, Palette, Languages, Monitor, CheckCircle2 } from 'lucide-react';

const SettingsPage = () => {
  const { language, setLanguage, theme, setTheme } = useApp();

  const languages: { code: Language; name: string; native: string }[] = [
    { code: 'ENG', name: 'English', native: 'English' },
    { code: 'HINDI', name: 'Hindi', native: 'हिन्दी' },
    { code: 'CHINESE', name: 'Chinese', native: '中文' },
    { code: 'SPANISH', name: 'Spanish', native: 'Español' },
    { code: 'FRENCH', name: 'French', native: 'Français' },
  ];

  const themes: { id: Theme; name: string; color: string }[] = [
    { id: 'light', name: 'Standard Light', color: 'bg-white border-slate-200' },
    { id: 'dark', name: 'Deep Carbon', color: 'bg-slate-900 border-slate-700' },
    { id: 'midnight', name: 'Midnight Indigo', color: 'bg-indigo-950 border-indigo-800' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Panel Settings</h1>
        <p className="text-slate-500">Customize your workspace experience and localization.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Language Selection */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center"><Languages size={20} /></div>
            <h3 className="text-lg font-black text-slate-800 dark:text-white">Panel Language</h3>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLanguage(l.code)}
                className={`flex items-center justify-between p-5 rounded-3xl border-2 transition-all ${
                  language === l.code 
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20' 
                    : 'border-slate-100 bg-white dark:bg-slate-800 dark:border-slate-700 hover:border-slate-200'
                }`}
              >
                <div className="text-left">
                  <p className="font-bold text-slate-900 dark:text-white">{l.name}</p>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{l.native}</p>
                </div>
                {language === l.code && <CheckCircle2 className="text-indigo-600" size={24} />}
              </button>
            ))}
          </div>
        </div>

        {/* Theme Selection */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center"><Palette size={20} /></div>
            <h3 className="text-lg font-black text-slate-800 dark:text-white">Visual Theme</h3>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`group relative h-32 rounded-[32px] overflow-hidden border-2 transition-all ${
                  theme === t.id ? 'border-indigo-600 shadow-xl' : 'border-transparent'
                }`}
              >
                <div className={`absolute inset-0 ${t.color} p-6 flex flex-col justify-between`}>
                   <span className={`text-sm font-black uppercase tracking-[0.2em] ${t.id === 'light' ? 'text-slate-400' : 'text-slate-500'}`}>{t.name}</span>
                   <div className="flex gap-2">
                     <div className="w-8 h-8 rounded-full bg-indigo-600"></div>
                     <div className="w-8 h-8 rounded-full bg-slate-400 opacity-50"></div>
                   </div>
                </div>
                {theme === t.id && (
                  <div className="absolute top-4 right-4 text-indigo-600">
                    <CheckCircle2 size={24} />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-12 border-t border-slate-100 flex items-center gap-4 text-slate-400">
        <Monitor size={18} />
        <p className="text-sm font-medium italic">All preferences are saved locally to your browser and synced across tabs.</p>
      </div>
    </div>
  );
};

export default SettingsPage;
