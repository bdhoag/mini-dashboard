import { useState } from 'react';
import { createAnalyticsEntry, type CreateAnalyticsEntryData } from '../api/analytics';

interface Props {
  onSuccess: () => void;
}

const defaultForm: CreateAnalyticsEntryData = {
  game: '',
  player: '',
  score: 0,
  duration: 0,
  result: 'win',
};

const inputClass =
  'w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent transition';

export default function AddEntryForm({ onSuccess }: Props) {
  const [form, setForm] = useState<CreateAnalyticsEntryData>(defaultForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function set<K extends keyof CreateAnalyticsEntryData>(key: K, value: CreateAnalyticsEntryData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await createAnalyticsEntry(form);
      setForm(defaultForm);
      onSuccess();
    } catch {
      setError('Failed to add entry. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-4">
        Add Entry
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400">Game</label>
            <input
              className={inputClass}
              placeholder="e.g. Chess"
              value={form.game}
              onChange={(e) => set('game', e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400">Player</label>
            <input
              className={inputClass}
              placeholder="e.g. Alice"
              value={form.player}
              onChange={(e) => set('player', e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400">Score</label>
            <input
              className={inputClass}
              type="number"
              min={0}
              placeholder="0"
              value={form.score === 0 ? '' : form.score}
              onChange={(e) => set('score', Number(e.target.value))}
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400">Duration (seconds)</label>
            <input
              className={inputClass}
              type="number"
              min={0}
              placeholder="0"
              value={form.duration === 0 ? '' : form.duration}
              onChange={(e) => set('duration', Number(e.target.value))}
              required
            />
          </div>

          <div className="flex flex-col gap-1 sm:col-span-2">
            <label className="text-xs text-gray-400">Result</label>
            <select
              className={inputClass}
              value={form.result}
              onChange={(e) => set('result', e.target.value as 'win' | 'lose')}
            >
              <option value="win">Win</option>
              <option value="lose">Lose</option>
            </select>
          </div>
        </div>

        {error && <p className="text-xs text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 text-white text-sm font-medium px-4 py-2 transition cursor-pointer"
        >
          {loading ? 'Adding…' : 'Add Entry'}
        </button>
      </form>
    </div>
  );
}
