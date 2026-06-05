import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase.js';

function Auth() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    let subscription;

    const loadUser = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user ?? null);
    };

    loadUser();

    subscription = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      if (subscription?.subscription) {
        subscription.subscription.unsubscribe();
      }
    };
  }, []);

  const signInWithEmail = async (event) => {
    event.preventDefault();
    setMessage('Sending magic link...');
    const { error } = await supabase.auth.signInWithOtp({ email });
    setMessage(error ? `Error: ${error.message}` : `Magic link sent to ${email}.`);
  };

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({ provider: 'google' });
    if (error) setMessage(`Error: ${error.message}`);
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    setMessage(error ? `Error: ${error.message}` : 'Signed out successfully.');
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-xl items-center justify-center py-14 px-4">
      <div className="w-full rounded-[24px] border border-white/10 bg-[#1C1C28] p-8 shadow-glow">
        {user ? (
          <>
            <h1 className="text-3xl font-semibold text-white">Welcome back</h1>
            <p className="mt-3 text-sm leading-7 text-textSecondary">Signed in as {user.email}</p>
            <button onClick={signOut} className="mt-8 rounded-3xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] px-5 py-4 text-sm font-semibold text-white transition hover:opacity-90">
              Sign out
            </button>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-semibold text-white">Login to HabitsXD</h1>
            <p className="mt-3 text-sm leading-7 text-textSecondary">Sign in with email or Google to continue.</p>
            <form onSubmit={signInWithEmail} className="mt-8 space-y-4">
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-3xl border border-white/10 bg-[#0F1120] px-4 py-4 text-sm text-white outline-none transition focus:border-[#7C3AED]"
              />
              <button type="submit" className="w-full rounded-3xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] px-5 py-4 text-sm font-semibold text-white transition hover:opacity-90">
                Send magic link
              </button>
            </form>
            <button onClick={signInWithGoogle} className="mt-4 w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-semibold text-white transition hover:bg-white/10">
              Continue with Google
            </button>
          </>
        )}
        <p className="mt-6 text-center text-sm text-textSecondary">{message}</p>
        <p className="mt-4 text-center text-sm text-textSecondary">
          <Link to="/" className="text-white underline">Back to Home</Link>
        </p>
      </div>
    </section>
  );
}

export default Auth;
