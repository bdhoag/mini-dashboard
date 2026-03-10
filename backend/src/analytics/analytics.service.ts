import { Injectable, OnModuleInit } from '@nestjs/common';
import { promises as fs } from 'fs';
import { join } from 'path';
import { v4 as uuidv4 } from 'uuid';
import {
  AnalyticsEntry,
  AnalyticsSummary,
  CreateAnalyticsEntryDto,
} from './analytics.dto';

const DATA_FILE = join(process.cwd(), 'src', 'data', 'analytics.json');

@Injectable()
export class AnalyticsService implements OnModuleInit {
  private entries: AnalyticsEntry[] = [];

  async onModuleInit() {
    await this.loadFromFile();
  }

  private async loadFromFile(): Promise<void> {
    try {
      const raw = await fs.readFile(DATA_FILE, 'utf-8');
      this.entries = JSON.parse(raw);
    } catch {
      this.entries = [];
    }
  }

  private async saveToFile(): Promise<void> {
    await fs.writeFile(DATA_FILE, JSON.stringify(this.entries, null, 2), 'utf-8');
  }

  getAll(): AnalyticsEntry[] {
    return this.entries;
  }

  async create(dto: CreateAnalyticsEntryDto): Promise<AnalyticsEntry> {
    const entry: AnalyticsEntry = {
      id: uuidv4(),
      ...dto,
      createdAt: new Date().toISOString(),
    };
    this.entries.push(entry);
    await this.saveToFile();
    return entry;
  }

  getSummary(): AnalyticsSummary {
    const totalGames = this.entries.length;

    if (totalGames === 0) {
      return { totalGames: 0, averageScore: 0, totalPlaytime: 0, winRate: 0 };
    }

    const totalScore = this.entries.reduce((sum, e) => sum + e.score, 0);
    const totalPlaytime = this.entries.reduce((sum, e) => sum + e.duration, 0);
    const wins = this.entries.filter((e) => e.result === 'win').length;

    return {
      totalGames,
      averageScore: Math.round((totalScore / totalGames) * 100) / 100,
      totalPlaytime,
      winRate: Math.round((wins / totalGames) * 10000) / 100,
    };
  }
}
