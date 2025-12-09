'use client';

import { useState } from 'react';

export default function Home() {
  const [joke, setJoke] = useState<{ setup: string; punchline: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchJoke = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/joke');
      const data = await response.json();
      setJoke(data);
    } catch (error) {
      console.error('Error fetching joke:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col items-center gap-8 p-8">
        <h1 className="text-4xl font-bold text-black dark:text-white">
          Random Joke Generator
        </h1>
        
        <button
          onClick={fetchJoke}
          disabled={loading}
          className="rounded-full bg-blue-600 px-8 py-3 text-white font-semibold transition-colors hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? 'Loading...' : 'Get a Joke'}
        </button>

        {joke && (
          <div className="w-full rounded-lg bg-white dark:bg-zinc-900 p-6 shadow-lg">
            <p className="text-xl font-semibold text-black dark:text-white mb-4">
              {joke.setup}
            </p>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              {joke.punchline}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}