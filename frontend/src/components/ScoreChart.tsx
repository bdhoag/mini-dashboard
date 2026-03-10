import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import type { AnalyticsEntry } from '../api/analytics';

interface Props {
  analytics: AnalyticsEntry[];
}

interface GameStat {
  game: string;
  score: number;
  count: number;
}

const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

export default function ScoreChart({ analytics }: Props) {
  const gameMap = new Map<string, GameStat>();

  for (const entry of analytics) {
    const existing = gameMap.get(entry.game);
    if (existing) {
      existing.score += entry.score;
      existing.count += 1;
    } else {
      gameMap.set(entry.game, { game: entry.game, score: entry.score, count: 1 });
    }
  }

  const data: GameStat[] = Array.from(gameMap.values()).map((stat) => ({
    ...stat,
    score: Math.round(stat.score / stat.count),
  }));

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-4">
        Avg Score by Game
      </h2>
      {data.length === 0 ? (
        <div className="flex items-center justify-center h-40 text-gray-300 text-sm">
          No data yet
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis
              dataKey="game"
              tick={{ fontSize: 11, fill: '#9ca3af' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#9ca3af' }}
              axisLine={false}
              tickLine={false}
              width={40}
            />
            <Tooltip
              cursor={{ fill: '#f9fafb' }}
              contentStyle={{
                border: '1px solid #e5e7eb',
                borderRadius: 8,
                fontSize: 12,
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              }}
              formatter={(value) => [Number(value).toLocaleString(), 'Avg Score']}
              labelFormatter={(label) => `Game: ${label}`}
            />
            <Bar dataKey="score" radius={[4, 4, 0, 0]} maxBarSize={56}>
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
