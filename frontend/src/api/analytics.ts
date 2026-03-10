import axios from 'axios';

export interface AnalyticsEntry {
  id: string;
  game: string;
  player: string;
  score: number;
  duration: number;
  result: 'win' | 'lose';
  createdAt: string;
}

export interface AnalyticsSummary {
  totalGames: number;
  averageScore: number;
  totalPlaytime: number;
  winRate: number;
}

export interface CreateAnalyticsEntryData {
  game: string;
  player: string;
  score: number;
  duration: number;
  result: 'win' | 'lose';
}

const client = axios.create({
  baseURL: 'http://localhost:3000',
});

export function getAnalytics(): Promise<AnalyticsEntry[]> {
  return client.get<AnalyticsEntry[]>('/analytics').then((res) => res.data);
}

export function getSummary(): Promise<AnalyticsSummary> {
  return client.get<AnalyticsSummary>('/analytics/summary').then((res) => res.data);
}

export function createAnalyticsEntry(data: CreateAnalyticsEntryData): Promise<AnalyticsEntry> {
  return client.post<AnalyticsEntry>('/analytics', data).then((res) => res.data);
}
