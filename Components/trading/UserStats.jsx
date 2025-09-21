import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Wallet, TrendingUp, TrendingDown, Target } from "lucide-react";

export default function UserStats({ user, totalPositions }) {
  const formatTokens = (amount) => {
    if (amount === undefined || amount === null) return "0";
    if (amount >= 1000000) return `${(amount / 1000000).toFixed(2)}M`;
    if (amount >= 1000) return `${(amount / 1000).toFixed(1)}K`;
    return amount.toLocaleString();
  };

  const tradingTokens = user?.trading_tokens ?? 0;
  const portfolioValue = user?.total_portfolio_value ?? 0;
  const profitLoss = user?.total_profit_loss ?? 0;
  const profitLossPercent = ((profitLoss / 1000000) * 100).toFixed(2);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Wallet className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider">Available</p>
              <p className="text-xl font-bold text-white">{formatTokens(tradingTokens)}</p>
              <p className="text-xs text-gray-500">tokens</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Target className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider">Portfolio</p>
              <p className="text-xl font-bold text-white">{formatTokens(portfolioValue)}</p>
              <p className="text-xs text-gray-500">total value</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${profitLoss >= 0 ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
              {profitLoss >= 0 ? (
                <TrendingUp className="w-5 h-5 text-green-400" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-400" />
              )}
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider">P&L</p>
              <p className={`text-xl font-bold ${profitLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {profitLoss >= 0 ? '+' : ''}{formatTokens(profitLoss)}
              </p>
              <p className={`text-xs ${profitLoss >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {profitLossPercent >= 0 ? '+' : ''}{profitLossPercent}%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-500/20 rounded-lg">
              <TrendingUp className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider">Positions</p>
              <p className="text-xl font-bold text-white">{totalPositions}</p>
              <p className="text-xs text-gray-500">active trades</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}