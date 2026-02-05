"use client";

import { useState } from "react";
import {
  getPrediction,
  getAggregate,
  scrapeUrl,
  getBalance,
  calculateRisk,
  PredictionResponse,
  AggregateResponse,
  ScrapeResponse,
  BalanceResponse,
  RiskResponse,
} from "@/lib/services/pythonService";
import { useWallet } from "@/hooks/useWallet";

// This component provides a user interface to test various Python API endpoints. It includes sections for price prediction, market data aggregation, web scraping, balance checking and risk analysis. Each section has input fields and buttons to trigger the respective API calls, and displays the results in a formatted manner. The component also handles loading states and basic error handling for user inputs.

export default function TestPythonAPI() {
  const { account } = useWallet();
  const [predictionData, setPredictionData] = useState<PredictionResponse | null>(null);
  const [aggregateData, setAggregateData] = useState<AggregateResponse | null>(null);
  const [scrapeData, setScrapeData] = useState<ScrapeResponse | null>(null);
  const [balanceData, setBalanceData] = useState<BalanceResponse | null>(null);
  const [riskAnalysisData, setRiskAnalysisData] = useState<RiskResponse | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState<string>("https://example.com");
  const [symbol, setSymbol] = useState<string>("BTC");
  const [riskSymbol, setRiskSymbol] = useState<string>("ETH");
  const [riskDataInput, setRiskDataInput] = useState<string>("100,105,103,108,102,110,115");

  const handlePrediction = async () => {
    if (!symbol) {
      alert("Please enter a symbol");
      return;
    }
    setLoading("prediction");
    try {
      const data = await getPrediction(symbol);
      setPredictionData(data);
    } catch (error) {
      console.error("Prediction error:", error);
    } finally {
      setLoading(null);
    }
  };

  const handleAggregate = async () => {
    setLoading("aggregate");
    try {
      const data = await getAggregate();
      setAggregateData(data);
    } catch (error) {
      console.error("Aggregate error:", error);
    } finally {
      setLoading(null);
    }
  };

  const handleScrape = async () => {
    if (!urlInput) {
      alert("Please enter a URL");
      return;
    }
    setLoading("scrape");
    try {
      const data = await scrapeUrl(urlInput);
      setScrapeData(data);
    } catch (error) {
      console.error("Scrape error:", error);
    } finally {
      setLoading(null);
    }
  };

  const handleBalance = async () => {
    if (!account) {
      alert("Please connect your wallet first");
      return;
    }
    setLoading("balance");
    try {
      const data = await getBalance(account);
      setBalanceData(data);
    } catch (error) {
      console.error("Balance error:", error);
    } finally {
      setLoading(null);
    }
  };

  const handleRisk = async () => {
    if (!riskSymbol || !riskDataInput) {
      alert("Please enter symbol and data");
      return;
    }
    setLoading("risk");
    try {
      const dataPoints = riskDataInput.split(",").map(val => parseFloat(val.trim())).filter(val => !isNaN(val));
      if (dataPoints.length === 0) {
        alert("Please enter valid comma-separated numbers");
        return;
      }
      const data = await calculateRisk(riskSymbol, dataPoints);
      setRiskAnalysisData(data);
    } catch (error) {
      console.error("Risk error:", error);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-3xl font-bold mb-8">Python API Test</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="border rounded-lg p-4">
          <h2 className="text-xl font-semibold mb-3">Prediction</h2>
          <input
            type="text"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            placeholder="BTC"
            className="w-full mb-3 px-3 py-2 border rounded bg-background text-foreground"
          />
          <button
            onClick={handlePrediction}
            disabled={loading === "prediction"}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-gray-400 w-full"
          >
            {loading === "prediction" ? "Loading..." : "Get Price Prediction"}
          </button>
          {predictionData && (
            <pre className="mt-3 text-sm bg-gray-100 dark:bg-gray-800 p-3 rounded overflow-auto max-h-64">
              {JSON.stringify(predictionData, null, 2)}
            </pre>
          )}
        </div>

        <div className="border rounded-lg p-4">
          <h2 className="text-xl font-semibold mb-3">Aggregate</h2>
          <button
            onClick={handleAggregate}
            disabled={loading === "aggregate"}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:bg-gray-400"
          >
            {loading === "aggregate" ? "Loading..." : "Get Market Data"}
          </button>
          {aggregateData && (
            <pre className="mt-3 text-sm bg-gray-100 dark:bg-gray-800 p-3 rounded overflow-auto">
              {JSON.stringify(aggregateData, null, 2)}
            </pre>
          )}
        </div>

        <div className="border rounded-lg p-4">
          <h2 className="text-xl font-semibold mb-3">Scrape</h2>
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://example.com"
            className="w-full mb-3 px-3 py-2 border rounded bg-background text-foreground"
          />
          <button
            onClick={handleScrape}
            disabled={loading === "scrape"}
            className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 disabled:bg-gray-400 w-full"
          >
            {loading === "scrape" ? "Loading..." : "Scrape URL"}
          </button>
          {scrapeData && (
            <pre className="mt-3 text-sm bg-gray-100 dark:bg-gray-800 p-3 rounded overflow-auto max-h-64">
              {JSON.stringify(scrapeData, null, 2)}
            </pre>
          )}
        </div>

        <div className="border rounded-lg p-4">
          <h2 className="text-xl font-semibold mb-3">Balance</h2>
          {account && (
            <p className="text-xs text-muted-foreground mb-2">
              Connected: {account.slice(0, 6)}...{account.slice(-4)}
            </p>
          )}
          <button
            onClick={handleBalance}
            disabled={loading === "balance" || !account}
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 disabled:bg-gray-400"
          >
            {loading === "balance" ? "Loading..." : "Get ETH Balance"}
          </button>
          {!account && (
            <p className="mt-2 text-sm text-yellow-600">Connect wallet to check balance</p>
          )}
          {balanceData && (
            <pre className="mt-3 text-sm bg-gray-100 dark:bg-gray-800 p-3 rounded overflow-auto">
              {JSON.stringify(balanceData, null, 2)}
            </pre>
          )}
        </div>

        <div className="border rounded-lg p-4">
          <h2 className="text-xl font-semibold mb-3">Risk Analysis</h2>
          <input
            type="text"
            value={riskSymbol}
            onChange={(e) => setRiskSymbol(e.target.value.toUpperCase())}
            placeholder="ETH"
            className="w-full mb-2 px-3 py-2 border rounded bg-background text-foreground"
          />
          <input
            type="text"
            value={riskDataInput}
            onChange={(e) => setRiskDataInput(e.target.value)}
            placeholder="100,105,103,108,102,110,115"
            className="w-full mb-3 px-3 py-2 border rounded bg-background text-foreground"
          />
          <button
            onClick={handleRisk}
            disabled={loading === "risk"}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 disabled:bg-gray-400 w-full"
          >
            {loading === "risk" ? "Loading..." : "Calculate Risk"}
          </button>
          {riskAnalysisData && (
            <pre className="mt-3 text-sm bg-gray-100 dark:bg-gray-800 p-3 rounded overflow-auto max-h-64">
              {JSON.stringify(riskAnalysisData, null, 2)}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
