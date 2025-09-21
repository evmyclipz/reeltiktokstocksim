
import React, { useState, useEffect } from "react";
import { User } from "@/entities/User";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award, TrendingUp, TrendingDown } from "lucide-react";

export default function Leaderboard() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    try {
      const me = await User.me();
      setCurrentUser(me);
      
      const allUsers = await User.list();
      // Sort by total profit/loss descending
      const sortedUsers = allUsers
        .filter(user => user.total_profit_loss !== undefined)
        .sort((a, b) => (b.total_profit_loss || 0) - (a.total_profit_loss || 0));
      
      setUsers(sortedUsers);
    } catch (error) {
      await User.loginWithRedirect(window.location.href);
    } finally {
      setLoading(false);
    }
  };

  const formatTokens = (amount) => {
    if (amount >= 1000000) return `${(amount / 1000000).toFixed(2)}M`;
    if (amount >= 1000) return `${(amount / 1000).toFixed(1)}K`;
    return amount.toLocaleString();
  };

  const getRankIcon = (position) => {
    switch (position) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-400" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-300" />;
      case 3:
        return <Award className="w-6 h-6 text-orange-400" />;
      default:
        return <span className="text-xl font-bold text-gray-400">#{position}</span>;
    }
  };

  const getRankBadge = (position) => {
    if (position <= 3) {
      const colors = {
        1: "bg-gradient-to-r from-yellow-400 to-yellow-600 text-white",
        2: "bg-gradient-to-r from-gray-300 to-gray-500 text-white", 
        3: "bg-gradient-to-r from-orange-400 to-orange-600 text-white"
      };
      return `${colors[position]} font-bold`;
    }
    return "bg-gray-600 text-gray-300";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
          <p>Loading leaderboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-2">
            🏆 Leaderboard
          </h1>
          <p className="text-gray-400 text-lg">Top traders on ReelTrader</p>
        </div>

        {/* Top 3 Podium */}
        {users.length >= 3 && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[1, 0, 2].map((index) => {
              const user = users[index];
              const position = index === 1 ? 1 : index === 0 ? 2 : 3;
              const heights = { 1: 'h-32', 2: 'h-24', 3: 'h-20' };
              
              return (
                <Card key={user.id} className={`bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 ${position === 1 ? 'transform scale-105' : ''}`}>
                  <CardContent className="p-4 text-center">
                    <div className="mb-3">
                      {getRankIcon(position)}
                    </div>
                    <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {user.full_name?.[0] || user.email[0].toUpperCase()}
                      </span>
                    </div>
                    <h3 className="font-semibold text-white mb-1">
                      {user.full_name || user.email.split('@')[0]}
                    </h3>
                    <p className={`text-lg font-bold ${(user.total_profit_loss || 0) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {(user.total_profit_loss || 0) >= 0 ? '+' : ''}{formatTokens(user.total_profit_loss || 0)}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Full Leaderboard */}
        <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              All Traders
            </CardTitle>
          </CardHeader>
          <CardContent>
            {users.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🎯</div>
                <h3 className="text-xl font-semibold text-white mb-2">No Traders Yet</h3>
                <p className="text-gray-400">Be the first to start trading!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {users.map((user, index) => {
                  const position = index + 1;
                  const profitLoss = user.total_profit_loss || 0;
                  const isCurrentUser = currentUser && user.id === currentUser.id;
                  const profitLossPercent = ((profitLoss / (user.total_portfolio_value || 1000000)) * 100).toFixed(2); // Calculate percentage based on initial capital or portfolio value

                  return (
                    <div 
                      key={user.id} 
                      className={`flex items-center justify-between p-4 rounded-lg border ${
                        isCurrentUser 
                          ? 'bg-blue-500/10 border-blue-500/50' 
                          : 'bg-gray-700/50 border-gray-600'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-12">
                          {position <= 3 ? (
                            getRankIcon(position)
                          ) : (
                            <Badge className={getRankBadge(position)}>
                              #{position}
                            </Badge>
                          )}
                        </div>
                        
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold">
                            {user.full_name?.[0] || user.email[0].toUpperCase()}
                          </span>
                        </div>
                        
                        <div>
                          <h3 className="font-semibold text-white flex items-center gap-2">
                            {user.full_name || user.email.split('@')[0]}
                            {isCurrentUser && (
                              <Badge className="bg-blue-500/20 text-blue-400 text-xs">YOU</Badge>
                            )}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-gray-400">
                            <span>Portfolio: {formatTokens(user.total_portfolio_value || 1000000)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center gap-2">
                          {profitLoss >= 0 ? (
                            <TrendingUp className="w-4 h-4 text-green-400" />
                          ) : (
                            <TrendingDown className="w-4 h-4 text-red-400" />
                          )}
                          <div>
                            <p className={`text-lg font-bold ${profitLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                              {profitLoss >= 0 ? '+' : ''}{formatTokens(profitLoss)}
                            </p>
                            <p className={`text-xs ${profitLoss >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                              {profitLossPercent >= 0 ? '+' : ''}{profitLossPercent}%
                            </p>
                          </div>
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
