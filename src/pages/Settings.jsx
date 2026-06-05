import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { useStore } from '../stores/useStore.js';
import { i18n } from '../lib/i18n.js';

function Settings() {
  const language = useStore((state) => state.language);
  const darkMode = useStore((state) => state.darkMode);
  const setLanguage = useStore((state) => state.setLanguage);
  const toggleTheme = useStore((state) => state.toggleTheme);
  const [apiKey, setApiKey] = useLocalStorage('habitsxd_gemini_key', '');
  const [keyInput, setKeyInput] = useState(apiKey);
  const t = i18n[language];

  const saveKey = () => {
    setApiKey(keyInput.trim());
  };

  return (
    <section className="mx-auto max-w-6xl py-10">
      <div className="rounded-[24px] border border-white/10 bg-[#1C1C28] p-8 shadow-glow">
        <h1 className="text-3xl font-semibold text-white">{t.settings}</h1>
        <p className="mt-3 text-sm leading-7 text-textSecondary">Manage language, theme, and AI configuration here.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-[#111118] p-6">
            <h2 className="text-lg font-semibold text-white">{t.language}</h2>
            <div className="mt-4 flex flex-col gap-3">
              <button onClick={() => setLanguage('id')} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-white hover:bg-white/10">
                Bahasa Indonesia
              </button>
              <button onClick={() => setLanguage('en')} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-white hover:bg-white/10">
                English
              </button>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#111118] p-6">
            <h2 className="text-lg font-semibold text-white">{t.theme}</h2>
            <div className="mt-4 flex gap-3">
              <button onClick={toggleTheme} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white hover:bg-white/10">
                {darkMode ? 'Dark Mode' : 'Light Mode'}
              </button>
            </div>
          </div>
          <div className="md:col-span-2 rounded-3xl border border-white/10 bg-[#111118] p-6">
            <h2 className="text-lg font-semibold text-white">AI Gemini API Key</h2>
            <p className="mt-3 text-sm text-textSecondary">Paste your Gemini 2.5 Flash API key here. The key is stored locally in your browser only.</p>
            <div className="mt-4 flex flex-col gap-3">
              <input
                type="text"
                value={keyInput}
                onChange={(event) => setKeyInput(event.target.value)}
                placeholder="Enter your Gemini API key"
                className="w-full rounded-3xl border border-white/10 bg-[#0F1120] px-4 py-3 text-sm text-white outline-none transition focus:border-[#7C3AED]"
              />
              <button onClick={saveKey} className="inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90">
                Save API key
              </button>
            </div>
            <div className="mt-6 rounded-3xl border border-white/10 bg-[#0E0E16] p-4 text-sm text-textSecondary">
              <p>Instructions:</p>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6">
                <li>Create a free account at aistudio.google.com.</li>
                <li>Get the API key for model <strong>gemini-2.5-flash</strong>.</li>
                <li>Paste the key above and save.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Settings;
