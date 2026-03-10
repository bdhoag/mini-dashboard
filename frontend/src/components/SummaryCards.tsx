import type { AnalyticsSummary } from '../api/analytics';

interface Props {
  summary: AnalyticsSummary;
}

interface CardProps {
  label: string;
  value: string | number;
  sub?: string;
}

function Card({ label, value, sub }: CardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col gap-1">
      <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">{label}</span>
      <span className="text-3xl font-semibold text-gray-800">{value}</span>
      {sub && <span className="text-xs text-gray-400">{sub}</span>}
    </div>
  );
}

export default function SummaryCards({ summary }: Props) {
  const { totalGames, averageScore, totalPlaytime, winRate } = summary;
  const hours = Math.floor(totalPlaytime / 3600);
  const minutes = Math.floor((totalPlaytime % 3600) / 60);
  const playtimeLabel = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Card label="Total Games" value={totalGames} />
      <Card label="Avg Score" value={averageScore.toLocaleString()} />
      <Card label="Total Playtime" value={playtimeLabel} sub={`${totalPlaytime}s total`} />
      <Card label="Win Rate" value={`${winRate}%`} />
    </div>
  );
}
