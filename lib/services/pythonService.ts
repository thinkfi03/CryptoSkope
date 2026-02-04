import axios from "axios";

const BASE = process.env.NEXT_PUBLIC_PYTHON_URL || "http://127.0.0.1:8000";

export interface PredictionResponse {
  symbol: string;
  predicted_price: number;
  confidence: number;
  model: string;
  prediction_horizon: string;
}

export interface AggregateResponse {
  total_market_cap: number;
  avg_price: number;
  total_volume_24h: number;
  avg_price_change_24h: number;
  top_coin: string;
  timestamp: string;
  coins_analyzed: number;
}

export interface ScrapeResponse {
  url: string;
  title: string;
  description: string;
  status_code: number;
  content_length: number;
  headings: string[];
  external_links_count: number;
  sample_links: string[];
  scraped_at: string;
}

export interface RiskResponse {
  symbol: string;
  risk_score: number;
}

export interface BalanceResponse {
  address: string;
  balance: number;
}

export async function getPrediction(symbol: string): Promise<PredictionResponse> {
  const { data } = await axios.post(`${BASE}/predict`, { symbol });
  return data;
}

export async function getAggregate(): Promise<AggregateResponse> {
  const { data } = await axios.get(`${BASE}/aggregate`);
  return data;
}

export async function scrapeUrl(url: string): Promise<ScrapeResponse> {
  const { data } = await axios.post(`${BASE}/scrape`, { url });
  return data;
}

export async function getBalance(address: string): Promise<BalanceResponse> {
  const { data } = await axios.post(`${BASE}/blockchain/balance`, { address });
  return data;
}

export async function calculateRisk(symbol: string, dataPoints: number[]): Promise<RiskResponse> {
  const { data } = await axios.post(`${BASE}/risk`, { symbol, data: dataPoints });
  return data;
}
