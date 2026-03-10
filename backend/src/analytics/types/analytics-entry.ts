export interface AnalyticsEntry {
  id: string
  game: string
  player: string
  score: number
  duration: number
  result: "win" | "lose"
  createdAt: string
}
