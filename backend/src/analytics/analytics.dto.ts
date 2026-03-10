import { IsString, IsNumber, IsIn, Min } from 'class-validator';

export class CreateAnalyticsEntryDto {
  @IsString()
  game: string;

  @IsString()
  player: string;

  @IsNumber()
  @Min(0)
  score: number;

  @IsNumber()
  @Min(0)
  duration: number;

  @IsIn(['win', 'lose'])
  result: 'win' | 'lose';
}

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
