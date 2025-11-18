'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  // Primary input
  const [conversations, setConversations] = useState(921);

  // Configurable rates
  const [tokensPerConversation, setTokensPerConversation] = useState(7500);
  const [costPerMillionTokens, setCostPerMillionTokens] = useState(1.25);
  const [transcriptionRate, setTranscriptionRate] = useState(0.00618);
  const [scorecardRate, setScorecardRate] = useState(0.0025);
  const [storageRate, setStorageRate] = useState(0.01);

  // Calculated costs
  const [transcriptionCost, setTranscriptionCost] = useState(0);
  const [scorecardCost, setScorecardCost] = useState(0);
  const [storageCost, setStorageCost] = useState(0);
  const [cost1Day, setCost1Day] = useState(0);
  const [cost7Day, setCost7Day] = useState(0);
  const [cost30Day, setCost30Day] = useState(0);
  const [dailyInsightsCost, setDailyInsightsCost] = useState(0);
  const [totalCost, setTotalCost] = useState(0);

  // Calculate costs whenever inputs change
  useEffect(() => {
    const conversationsPerDay = conversations / 30;
    
    // Calculate Topics & Insights costs based on tokens
    const tokens1Day = conversationsPerDay * tokensPerConversation;
    const tokens7Day = conversationsPerDay * 7 * tokensPerConversation;
    const tokens30Day = conversations * tokensPerConversation;
    
    const cost1DayCalc = (tokens1Day / 1000000) * costPerMillionTokens;
    const cost7DayCalc = (tokens7Day / 1000000) * costPerMillionTokens;
    const cost30DayCalc = (tokens30Day / 1000000) * costPerMillionTokens;
    
    // Per-conversation costs
    const transcription = conversations * transcriptionRate;
    const scorecard = conversations * scorecardRate;
    const storage = conversations * storageRate;
    
    // Daily insights: sum of all three period costs, run every day for 30 days
    const dailyInsights = (cost1DayCalc + cost7DayCalc + cost30DayCalc) * 30;
    const total = transcription + scorecard + storage + dailyInsights;

    setTranscriptionCost(transcription);
    setScorecardCost(scorecard);
    setStorageCost(storage);
    setCost1Day(cost1DayCalc);
    setCost7Day(cost7DayCalc);
    setCost30Day(cost30DayCalc);
    setDailyInsightsCost(dailyInsights);
    setTotalCost(total);
  }, [
    conversations,
    tokensPerConversation,
    costPerMillionTokens,
    transcriptionRate,
    scorecardRate,
    storageRate,
  ]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatRate = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 6,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            vConGPT Cost Calculator
          </h1>
          <p className="text-gray-600 text-lg">
            Calculate your monthly vConGPT costs based on conversation volume
          </p>
        </div>

        {/* Main Calculator Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          {/* Primary Input */}
          <div className="mb-8 pb-8 border-b border-gray-200">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Conversations per Month
            </label>
            <input
              type="number"
              value={conversations}
              onChange={(e) => setConversations(Number(e.target.value))}
              className="w-full text-3xl font-bold text-indigo-600 border-2 border-indigo-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              min="0"
            />
            <p className="text-sm text-gray-500 mt-2">
              Total number of conversations in a month
            </p>
          </div>

          {/* Configuration Section */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Configuration Settings
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Token Configuration */}
              <div className="bg-gray-50 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tokens per Conversation
                </label>
                <input
                  type="number"
                  value={tokensPerConversation}
                  onChange={(e) => setTokensPerConversation(Number(e.target.value))}
                  className="w-full text-lg font-semibold text-gray-900 bg-white border-2 border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  min="0"
                />
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cost per Million Tokens ($)
                </label>
                <input
                  type="number"
                  value={costPerMillionTokens}
                  onChange={(e) => setCostPerMillionTokens(Number(e.target.value))}
                  className="w-full text-lg font-semibold text-gray-900 bg-white border-2 border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  min="0"
                  step="0.01"
                />
              </div>

              {/* Per-Conversation Rates */}
              <div className="bg-gray-50 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Transcription Rate ($)
                </label>
                <input
                  type="number"
                  value={transcriptionRate}
                  onChange={(e) => setTranscriptionRate(Number(e.target.value))}
                  className="w-full text-lg font-semibold text-gray-900 bg-white border-2 border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  min="0"
                  step="0.00001"
                />
                <p className="text-xs text-gray-500 mt-1">Per conversation</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Scorecard/CSAT Rate ($)
                </label>
                <input
                  type="number"
                  value={scorecardRate}
                  onChange={(e) => setScorecardRate(Number(e.target.value))}
                  className="w-full text-lg font-semibold text-gray-900 bg-white border-2 border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  min="0"
                  step="0.00001"
                />
                <p className="text-xs text-gray-500 mt-1">Per conversation</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  vCon Storage Rate ($)
                </label>
                <input
                  type="number"
                  value={storageRate}
                  onChange={(e) => setStorageRate(Number(e.target.value))}
                  className="w-full text-lg font-semibold text-gray-900 bg-white border-2 border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  min="0"
                  step="0.00001"
                />
                <p className="text-xs text-gray-500 mt-1">Per conversation</p>
              </div>
            </div>
          </div>

          {/* Topics & Insights Display (Calculated) */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Daily Topics & Insights Costs (Calculated)
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              These costs are automatically calculated based on tokens per conversation and cost per million tokens
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-sm font-medium text-blue-900 mb-2">
                  1-Day Cost
                </div>
                <div className="text-2xl font-bold text-blue-700">
                  {formatCurrency(cost1Day)}
                </div>
                <p className="text-xs text-blue-600 mt-1">
                  {formatNumber(Math.round((conversations / 30) * tokensPerConversation))} tokens
                </p>
                <p className="text-xs text-blue-700 mt-1">Run daily × 30 days</p>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-sm font-medium text-blue-900 mb-2">
                  7-Day Cost
                </div>
                <div className="text-2xl font-bold text-blue-700">
                  {formatCurrency(cost7Day)}
                </div>
                <p className="text-xs text-blue-600 mt-1">
                  {formatNumber(Math.round((conversations / 30) * 7 * tokensPerConversation))} tokens
                </p>
                <p className="text-xs text-blue-700 mt-1">Run daily × 30 days</p>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-sm font-medium text-blue-900 mb-2">
                  30-Day Cost
                </div>
                <div className="text-2xl font-bold text-blue-700">
                  {formatCurrency(cost30Day)}
                </div>
                <p className="text-xs text-blue-600 mt-1">
                  {formatNumber(Math.round(conversations * tokensPerConversation))} tokens
                </p>
                <p className="text-xs text-blue-700 mt-1">Run daily × 30 days</p>
              </div>
            </div>
          </div>
        </div>

        {/* Cost Breakdown Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Monthly Cost Breakdown
          </h2>

          <div className="space-y-4">
            {/* Individual Cost Items */}
            <div className="flex justify-between items-center py-3 border-b border-gray-200">
              <div>
                <p className="font-medium text-gray-900">Transcription and Basic Analysis</p>
                <p className="text-sm text-gray-500">
                  {formatNumber(conversations)} × {formatRate(transcriptionRate)}
                </p>
              </div>
              <p className="text-xl font-semibold text-gray-900">
                {formatCurrency(transcriptionCost)}
              </p>
            </div>

            <div className="flex justify-between items-center py-3 border-b border-gray-200">
              <div>
                <p className="font-medium text-gray-900">Scorecard, Resolution, CSAT Inference</p>
                <p className="text-sm text-gray-500">
                  {formatNumber(conversations)} × {formatRate(scorecardRate)}
                </p>
              </div>
              <p className="text-xl font-semibold text-gray-900">
                {formatCurrency(scorecardCost)}
              </p>
            </div>

            <div className="flex justify-between items-center py-3 border-b border-gray-200">
              <div>
                <p className="font-medium text-gray-900">vCon Storage</p>
                <p className="text-sm text-gray-500">
                  {formatNumber(conversations)} × {formatRate(storageRate)}
                </p>
              </div>
              <p className="text-xl font-semibold text-gray-900">
                {formatCurrency(storageCost)}
              </p>
            </div>

            <div className="flex justify-between items-center py-3 border-b border-gray-200">
              <div>
                <p className="font-medium text-gray-900">Daily Topics & Insights</p>
                <p className="text-sm text-gray-500">
                  ({formatCurrency(cost1Day)} + {formatCurrency(cost7Day)} + {formatCurrency(cost30Day)}) × 30 days
                </p>
              </div>
              <p className="text-xl font-semibold text-gray-900">
                {formatCurrency(dailyInsightsCost)}
              </p>
            </div>

            {/* Total */}
            <div className="flex justify-between items-center py-6 mt-4 bg-indigo-50 rounded-lg px-6">
              <div>
                <p className="text-2xl font-bold text-indigo-900">Total Monthly Cost</p>
                <p className="text-sm text-indigo-700">
                  Based on {formatNumber(conversations)} conversations
                </p>
              </div>
              <p className="text-4xl font-bold text-indigo-600">
                {formatCurrency(totalCost)}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>1 vCon = {formatNumber(tokensPerConversation)} tokens (OpenAI)</p>
          <p className="mt-1">Token cost: {formatCurrency(costPerMillionTokens)} per million tokens</p>
        </div>
      </div>
    </div>
  );
}
