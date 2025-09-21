
import React, { useState, useEffect } from "react";
import { User } from "@/entities/User";
import { Trade } from "@/entities/Trade";
import { Reel } from "@/entities/Reel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, X, DollarSign } from "lucide-react";

export default function Portfolio() {
  const [user, setUser] = useState(null);
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
      
      const userTrades = await Trade.filter({ user_id: currentUser.id, is_open: true });
      
      // Get reel details for each trade
      const enrichedPositions = await Promise.all(
        userTrades.map(async (trade) => {
          const reel = await Reel.get(trade.reel_id);
          return { ...trade, reel };
        })
      );
      
      setPositions(enrichedPositions);
    } catch (error) {
      await User.loginWithRedirect(window.location.href);
    } finally {
      setLoading(false);
    }
  };

  const calculateProfitLoss = (trade) => {
    const currentValue = trade.position_size * trade.reel.current_price;
    const initialValue = trade.position_size * trade.entry_price;
    
    if (trade.trade_type === 'buy') {
      return currentValue - initialValue;
    } else {
      return initialValue - currentValue;
    }
  };

  const closePosition = async (trade) => {
    try {
      const profitLoss = calculateProfitLoss(trade);
      const currentValue = trade.position_size * trade.reel.current_price;
      
      // Close the trade
      await Trade.update(trade.id, {
        is_open: false,
        exit_price: trade.reel.current_price,
        profit_loss: profitLoss
      });

      // Return tokens to user (initial investment + profit/loss)
      const tokensToReturn = (trade.position_size * trade.entry_price) + profitLoss;
      await User.updateMyUserData({
        trading_tokens: user.trading_tokens + tokensToReturn,
        total_profit_loss: (user.total_profit_loss || 0) + profitLoss
      });

      loadData();
    } catch (error) {
      console.error("Error closing position:", error);
    }
  };

  const formatTokens = (amount) => {
    if (amount >= 1000000) return `${(amount / 1000000).toFixed(2)}M`;
    if (amount >= 1000) return `${(amount / 1000).toFixed(1)}K`;
    return amount.toLocaleString();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
          <p>Loading your portfolio...</p>
        </div>
      </div>
    );
  }

  const totalPortfolioValue = positions.reduce((sum, trade) => {
    return sum + (trade.position_size * trade.reel.current_price);
  }, 0);

  const totalProfitLoss = positions.reduce((sum, trade) => {
    return sum + calculateProfitLoss(trade);
  }, 0);

  return (
    <div className="min-h-screen bg-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
            Portfolio
          </h1>
          <p className="text-gray-400 text-lg">Manage your trading positions</p>
        </div>

        {/* Portfolio Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-500/20 rounded-lg">
                  <DollarSign className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider">Portfolio Value</p>
                  <p className="text-2xl font-bold text-white">{formatTokens(totalPortfolioValue)}</p>
                  <p className="text-xs text-gray-500">tokens</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-lg ${totalProfitLoss >= 0 ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                  {totalProfitLoss >= 0 ? (
                    <TrendingUp className="w-6 h-6 text-green-400" />
                  ) : (
                    <TrendingDown className="w-6 h-6 text-red-400" />
                  )}
                </div>
                <div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider">Unrealized P&L</p>
                  <p className={`text-2xl font-bold ${totalProfitLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {totalProfitLoss >= 0 ? '+' : ''}{formatTokens(totalProfitLoss)}
                  </p>
                  <p className="text-xs text-gray-500">tokens</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-500/20 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider">Active Positions</p>
                  <p className="text-2xl font-bold text-white">{positions.length}</p>
                  <p className="text-xs text-gray-500">trades</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Positions */}
        <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Active Positions</CardTitle>
          </CardHeader>
          <CardContent>
            {positions.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📊</div>
                <h3 className="text-xl font-semibold text-white mb-2">No Active Positions</h3>
                <p className="text-gray-400">Start trading to see your positions here</p>
              </div>
            ) : (
              <div className="space-y-4">
                {positions.map((trade) => {
                  const profitLoss = calculateProfitLoss(trade);
                  const profitLossPercent = ((profitLoss / (trade.position_size * trade.entry_price)) * 100).toFixed(2);
                  const currentValue = trade.position_size * trade.reel.current_price;

                  return (
                    <div key={trade.id} className="bg-gray-700/50 rounded-lg p-4 border border-gray-600">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-white text-lg">{trade.reel.title}</h3>
                            <Badge className={`${trade.trade_type === 'buy' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                              {trade.trade_type.toUpperCase()}
                            </Badge>
                          </div>
                          <p className="text-gray-400 text-sm mb-3">@{trade.reel.creator}</p>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-gray-400">Shares</p>
                              <p className="text-white font-semibold">{trade.position_size.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-gray-400">Entry Price</p>
                              <p className="text-white font-semibold">{trade.entry_price.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-gray-400">Current Price</p>
                              <p className="text-white font-semibold">{trade.reel.current_price.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-gray-400">Current Value</p>
                              <p className="text-white font-semibold">{formatTokens(currentValue)}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-gray-400 text-sm">P&L</p>
                            <p className={`text-xl font-bold ${profitLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                              {profitLoss >= 0 ? '+' : ''}{formatTokens(profitLoss)}
                            </p>
                            <p className={`text-sm ${profitLoss >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                              {profitLossPercent >= 0 ? '+' : ''}{profitLossPercent}%
                            </p>
                          </div>
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => closePosition(trade)}
                            className="border-gray-600 text-gray-300 hover:bg-gray-700"
                          >
                            <X className="w-4 h-4 mr-2" />
                            Close
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
