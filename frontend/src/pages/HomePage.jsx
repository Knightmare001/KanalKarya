import { useEffect, useState } from 'react';
import StatusBadge from '../components/StatusBadge';
import { checkBackendHealth } from '../services/api';

export default function HomePage() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    checkBackendHealth()
      .then((data) => setHealth(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <section className="max-w-xl w-full rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl space-y-6">
        <header className="space-y-2">
          <p className="text-xs uppercase tracking-widest text-indigo-400 font-semibold">
            Multimedia Showcase Platform
          </p>
          <h1 className="text-2xl font-bold tracking-tight">
            Project Setup Ready
          </h1>
          <p className="text-sm text-slate-400">
            Frontend React + Vite + Tailwind CSS siap digunakan. Halaman ini
            memverifikasi koneksi ke REST API backend.
          </p>
        </header>

        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-300">
              Backend API
            </span>
            <StatusBadge
              label={health ? 'Connected' : error ? 'Disconnected' : 'Checking...'}
              ok={Boolean(health)}
            />
          </div>

          {health && (
            <div className="text-xs text-slate-400 space-y-1">
              <p>Server: {health.status}</p>
              <p>Database: {health.database?.status ?? 'unknown'}</p>
            </div>
          )}

          {error && (
            <p className="text-xs text-amber-300">
              Tidak dapat terhubung ke backend ({error}). Pastikan server
              backend berjalan.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
