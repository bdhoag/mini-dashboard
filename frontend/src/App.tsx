import { useEffect, useState, useCallback } from 'react';
import {
  getAnalytics,
  getSummary,
  type AnalyticsEntry,
  type AnalyticsSummary,
} from './api/analytics';
import SummaryCards from './components/SummaryCards';
import ScoreChart from './components/ScoreChart';
import AnalyticsTable from './components/AnalyticsTable';
import AddEntryForm from './components/AddEntryForm';

const emptySummary: AnalyticsSummary = {
  totalGames: 0,
  averageScore: 0,
  totalPlaytime: 0,
  winRate: 0,
};

export default function App() {
  const [entries, setEntries] = useState<AnalyticsEntry[]>([]);
  const [summary, setSummary] = useState<AnalyticsSummary>(emptySummary);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const [fetchedEntries, fetchedSummary] = await Promise.all([
        getAnalytics(),
        getSummary(),
      ]);
      setEntries(fetchedEntries);
      setSummary(fetchedSummary);
      setFetchError(null);
    } catch {
      setFetchError('Could not connect to the API. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 px-6 py-4">
        <h1 className="text-lg font-semibold text-gray-800">Analytics Dashboard</h1>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        {fetchError && (
          <div className="rounded-lg bg-red-50 border border-red-100 text-red-500 text-sm px-4 py-3">
            {fetchError}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center h-40 text-gray-300 text-sm">
            Loading…
          </div>
        ) : (
          <>
            <SummaryCards summary={summary} />

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <ScoreChart analytics={entries} />
              </div>
              <div className="xl:col-span-1">
                <AddEntryForm onSuccess={fetchData} />
              </div>
            </div>

            <AnalyticsTable analytics={entries} />
          </>
        )}
      </main>
    </div>
  );
}
