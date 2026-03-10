import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { AnalyticsEntry } from '../analytics/analytics.dto';

const DATA_FILE = join(process.cwd(), 'src', 'data', 'analytics.json');

export function readAnalyticsData(): AnalyticsEntry[] {
  try {
    const raw = readFileSync(DATA_FILE, 'utf-8').trim();
    if (!raw) return [];
    return JSON.parse(raw) as AnalyticsEntry[];
  } catch {
    return [];
  }
}

export function writeAnalyticsData(data: AnalyticsEntry[]): void {
  writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}
