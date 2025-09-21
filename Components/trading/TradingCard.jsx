
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Instagram, Zap, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function TradingCard({ reel, onTrade }) {
  const priceChange = reel.current_price - reel.initial_price;
  const priceChangePercent = reel.initial_price > 0
    ? ((priceChange / reel.initial_price) * 100).toFixed(2)
    : "0.00";
  const isPositive = priceChange >= 0;

  const formatPrice = (price) => {
    if (price >= 1000000) return `${(price / 1000000).toFixed(1)}M`;
    if (price >= 1000) return `${(price / 1000).toFixed(1)}K`;
    return price.toFixed(0);
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const categoryColors = {
    dance: "bg-pink-500/20 text-pink-400",
    comedy: "bg-yellow-500/20 text-yellow-400",
    education: "bg-blue-500/20 text-blue-400",
    lifestyle: "bg-purple-500/20 text-purple-400",
    music: "bg-green-500/20 text-green-400",
    sports: "bg-orange-500/20 text-orange-400",
    food: "bg-red-500/20 text-red-400",
    travel: "bg-cyan-500/20 text-cyan-400",
    tech: "bg-indigo-500/20 text-indigo-400",
    other: "bg-gray-500/20 text-gray-400"
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-blue-500/50 transition-all duration-300 overflow-hidden">
        <CardContent className="p-0">
          {/* Header with thumbnail and basic info */}
          <div className="relative">
            <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
              {reel.thumbnail_url ? (
                <img
                  src={reel.thumbnail_url}
                  alt={reel.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-6xl opacity-20">
                  {reel.platform === 'instagram' ? <Instagram /> : <Zap />}
                </div>
              )}
            </div>

            <div className="absolute top-3 left-3 flex gap-2">
              <Badge className={`${categoryColors[reel.category]} border-0 font-medium`}>
                {reel.category}
              </Badge>
              <Badge className={`${reel.platform === 'instagram' ? 'bg-gradient-to-r from-pink-500 to-orange-500' : 'bg-black'} text-white border-0`}>
                {reel.platform === 'instagram' ? <Instagram className="w-3 h-3 mr-1" /> : <Zap className="w-3 h-3 mr-1" />}
                {reel.platform}
              </Badge>
            </div>

            <div className="absolute top-3 right-3">
              <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                isPositive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
              }`}>
                {isPositive ? '+' : ''}{priceChangePercent}%
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 space-y-4">
            <div>
              <h3 className="font-bold text-white text-lg mb-1 line-clamp-2">
                {reel.title}
              </h3>
              <p className="text-gray-400 text-sm">@{reel.creator}</p>
            </div>

            {/* Price and Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Current Price</p>
                <p className="text-2xl font-bold text-white">
                  {formatPrice(reel.current_price)}
                  <span className="text-sm text-gray-400 ml-1">tokens</span>
                </p>
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Likes</p>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4 text-gray-400" />
                  <p className="text-lg font-semibold text-white">
                    {formatNumber(reel.current_likes)}
                  </p>
                </div>
              </div>
            </div>

            {/* Trading Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <Button
                onClick={() => onTrade(reel, 'buy')}
                className="bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white border-0 font-semibold profit-glow"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                BUY
              </Button>
              <Button
                onClick={() => onTrade(reel, 'sell')}
                className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white border-0 font-semibold loss-glow"
              >
                <TrendingDown className="w-4 h-4 mr-2" />
                SELL
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
