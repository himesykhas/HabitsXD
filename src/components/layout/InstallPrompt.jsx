import { useEffect, useState } from 'react';

function InstallPrompt() {
  const [promptEvent, setPromptEvent] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = (event) => {
      event.preventDefault();
      setPromptEvent(event);
      setVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!promptEvent) return;
    promptEvent.prompt();
    const { outcome } = await promptEvent.userChoice;
    if (outcome === 'accepted') {
      setVisible(false);
      setPromptEvent(null);
    }
  };

  const dismiss = () => {
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-24 left-1/2 z-40 w-[min(92vw,420px)] -translate-x-1/2 rounded-3xl border border-white/10 bg-[#111118]/95 p-4 text-white shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl md:bottom-10">
      <div className="flex items-start gap-4">
        <div className="mt-1 h-11 w-11 rounded-3xl bg-gradient-to-br from-[#7C3AED] to-[#2563EB] p-3 text-white shadow-glow">
          <span className="text-xl font-bold">H</span>
        </div>
        <div className="min-w-0 space-y-2">
          <p className="text-sm font-semibold">Install HabitsXD</p>
          <p className="text-xs leading-5 text-textSecondary">Add HabitsXD to your home screen for a fast, app-like experience.</p>
          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={handleInstall}
              className="rounded-3xl bg-[#7C3AED] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#6b3ad8]"
            >
              Install
            </button>
            <button
              type="button"
              onClick={dismiss}
              className="rounded-3xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
            >
              Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InstallPrompt;
