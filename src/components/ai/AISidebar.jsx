import { useMemo, useState } from 'react';
import { MessageSquare, Sparkles, Zap } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { askGemini } from '../../lib/gemini.js';

function AISidebar() {
  const [apiKey] = useLocalStorage('habitsxd_gemini_key', '');
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('Ask Gemini to summarize your note or generate ideas.');
  const [loading, setLoading] = useState(false);

  const isReady = useMemo(() => apiKey.length > 12, [apiKey]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isReady || !prompt.trim()) {
      setResponse('Please paste your Gemini API key in Settings and enter a prompt.');
      return;
    }

    setLoading(true);
    setResponse('Generating response...');

    try {
      const result = await askGemini(prompt.trim(), apiKey);
      setResponse(result || 'No response from Gemini.');
    } catch (error) {
      setResponse(`AI failed: ${error.message || 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="hidden w-full shrink-0 space-y-6 lg:block lg:w-96">
      <div className="rounded-[24px] border border-white/10 bg-[#111118] p-6 shadow-glow">
        <div className="flex items-center gap-3 text-sm font-semibold text-white">
          <Sparkles size={18} /> AI Assistant
        </div>
        <p className="mt-3 text-sm text-textSecondary">
          {isReady ? 'Use Gemini 2.5 Flash with your API key to generate content, summaries, and ideas.' : 'Configure your Gemini API key in Settings to enable AI features.'}
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <textarea
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Type a prompt for AI..."
            className="w-full rounded-3xl border border-white/10 bg-[#0F1120] p-4 text-sm text-white outline-none transition focus:border-[#7C3AED]"
            rows="4"
          />
          <button
            type="submit"
            disabled={!isReady || loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-3xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50"
          >
            <MessageSquare size={16} /> {loading ? 'Generating...' : 'Generate'}
          </button>
        </form>
      </div>
      <div className="rounded-[24px] border border-white/10 bg-[#111118] p-6 shadow-glow">
        <div className="flex items-center gap-3 text-sm font-semibold text-white">
          <Zap size={18} /> Quick actions
        </div>
        <div className="mt-4 grid gap-3">
          <button className="rounded-3xl border border-white/10 bg-[#0F1120] px-4 py-3 text-left text-sm text-white transition hover:border-[#7C3AED]">Summarize this document</button>
          <button className="rounded-3xl border border-white/10 bg-[#0F1120] px-4 py-3 text-left text-sm text-white transition hover:border-[#7C3AED]">Improve writing</button>
          <button className="rounded-3xl border border-white/10 bg-[#0F1120] px-4 py-3 text-left text-sm text-white transition hover:border-[#7C3AED]">Translate to Indonesian</button>
        </div>
      </div>
      <div className="rounded-[24px] border border-white/10 bg-[#111118] p-6 shadow-glow">
        <h3 className="text-sm font-semibold text-white">Recent AI result</h3>
        <p className="mt-3 text-sm leading-6 text-textSecondary whitespace-pre-line">{response}</p>
      </div>
    </aside>
  );
}

export default AISidebar;
