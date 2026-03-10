import { useMemo, useState } from 'react';
import type { AnalyticsEntry } from '../api/analytics';

interface Props {
  analytics: AnalyticsEntry[];
}

const selectClass =
  'rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent transition';

export default function AnalyticsTable({ analytics }: Props) {
  const [search, setSearch] = useState('');
  const [resultFilter, setResultFilter] = useState<'all' | 'win' | 'lose'>('all');
  const [gameFilter, setGameFilter] = useState('all');

  const games = useMemo(
    () => ['all', ...Array.from(new Set(analytics.map((e) => e.game))).sort()],
    [analytics],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...analytics]
      .reverse()
      .filter((e) => {
        if (resultFilter !== 'all' && e.result !== resultFilter) return false;
        if (gameFilter !== 'all' && e.game !== gameFilter) return false;
        if (q && !e.game.toLowerCase().includes(q) && !e.player.toLowerCase().includes(q))
          return false;
        return true;
      });
  }, [analytics, search, resultFilter, gameFilter]);

  const hasFilters = search !== '' || resultFilter !== 'all' || gameFilter !== 'all';

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header + filters */}
      <div className="px-5 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center gap-3">
        <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wide shrink-0">
          Entries
        </h2>
        <div className="flex flex-wrap gap-2 sm:ml-auto">
          {/* Search */}
          <input
            type="text"
            placeholder="Search game or player…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-600 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent transition w-48"
          />

          {/* Game filter */}
          <select
            value={gameFilter}
            onChange={(e) => setGameFilter(e.target.value)}
            className={selectClass}
          >
            {games.map((g) => (
              <option key={g} value={g}>
                {g === 'all' ? 'All games' : g}
              </option>
            ))}
          </select>

          {/* Result filter */}
          <select
            value={resultFilter}
            onChange={(e) => setResultFilter(e.target.value as 'all' | 'win' | 'lose')}
            className={selectClass}
          >
            <option value="all">All results</option>
            <option value="win">Win</option>
            <option value="lose">Lose</option>
          </select>

          {/* Clear */}
          {hasFilters && (
            <button
              onClick={() => { setSearch(''); setResultFilter('all'); setGameFilter('all'); }}
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-400 hover:text-gray-600 hover:border-gray-300 transition"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex items-center justify-center h-24 text-sm text-gray-300">
          {analytics.length === 0 ? 'No entries yet' : 'No entries match the filters'}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100">
              <tr className="text-left text-xs text-gray-400 uppercase tracking-wide">
                <th className="px-5 py-3 font-medium">Game</th>
                <th className="px-5 py-3 font-medium">Player</th>
                <th className="px-5 py-3 font-medium text-right">Score</th>
                <th className="px-5 py-3 font-medium text-right">Duration</th>
                <th className="px-5 py-3 font-medium text-center">Result</th>
                <th className="px-5 py-3 font-medium text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((entry) => (
                <tr key={entry.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3 text-gray-700">{entry.game}</td>
                  <td className="px-5 py-3 font-medium text-gray-700">{entry.player}</td>
                  <td className="px-5 py-3 text-right text-gray-700 tabular-nums">
                    {entry.score.toLocaleString()}
                  </td>
                  <td className="px-5 py-3 text-right text-gray-500 tabular-nums">
                    {entry.duration}s
                  </td>
                  <td className="px-5 py-3 text-center">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                        entry.result === 'win'
                          ? 'bg-emerald-50 text-emerald-600'
                          : 'bg-red-50 text-red-500'
                      }`}
                    >
                      {entry.result}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right text-gray-400 tabular-nums">
                    {new Date(entry.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
