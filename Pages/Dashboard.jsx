
import React, { useState, useEffect, useCallback } from "react";
import { User } from "@/entities/User";
import { Reel } from "@/entities/Reel";
import { Trade } from "@/entities/Trade";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Zap } from "lucide-react";
import { motion } from "framer-motion";

import TradingCard from "@/components/trading/TradingCard";
import TradeModal from "@/components/trading/TradeModal";
import UserStats from "@/components/trading/UserStats";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [reels, setReels] = useState([]);
  const [filteredReels, setFilteredReels] = useState([]);
  const [trades, setTrades] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPlatform, setSelectedPlatform] = useState("all");
  const [sortBy, setSortBy] = useState("trending");
  
  // Trading modal state
  const [showTradeModal, setShowTradeModal] = useState(false);
  const [selectedReel, setSelectedReel] = useState(null);
  const [tradeType, setTradeType] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const filterReels = useCallback(() => {
    let filtered = [...reels];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(reel => 
        reel.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reel.creator.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter(reel => reel.category === selectedCategory);
    }

    // Platform filter
    if (selectedPlatform !== "all") {
      filtered = filtered.filter(reel => reel.platform === selectedPlatform);
    }

    // Sort
    switch (sortBy) {
      case "trending":
        filtered.sort((a, b) => {
          const aGrowth = (a.current_price - a.initial_price) / a.initial_price;
          const bGrowth = (b.current_price - b.initial_price) / b.initial_price;
          return bGrowth - aGrowth;
        });
        break;
      case "price_high":
        filtered.sort((a, b) => b.current_price - a.current_price);
        break;
      case "price_low":
        filtered.sort((a, b) => a.current_price - b.current_price);
        break;
      case "likes":
        filtered.sort((a, b) => b.current_likes - a.current_likes);
        break;
      default:
        break;
    }

    setFilteredReels(filtered);
  }, [reels, searchTerm, selectedCategory, selectedPlatform, sortBy]);

  useEffect(() => {
    filterReels();
  }, [filterReels]);

  const loadData = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
      
      const reelsData = await Reel.list('-created_date', 50);
      setReels(reelsData);
      
      const userTrades = await Trade.filter({ user_id: currentUser.id, is_open: true });
      setTrades(userTrades);
    } catch (error) {
      // User might not be logged in, redirect to login
      await User.loginWithRedirect(window.location.href);
    }
  };

  const handleTrade = (reel, type) => {
    setSelectedReel(reel);
    setTradeType(type);
    setShowTradeModal(true);
  };

  const confirmTrade = async (reel, type, positionSize) => {
    try {
      const totalCost = positionSize * reel.current_price;
      
      // Create the trade
      await Trade.create({
        user_id: user.id,
        reel_id: reel.id,
        trade_type: type,
        position_size: positionSize,
        entry_price: reel.current_price,
        current_price: reel.current_price
      });

      // Update user's token balance
      await User.updateMyUserData({
        trading_tokens: user.trading_tokens - totalCost
      });

      // Reload data to reflect changes
      loadData();
    } catch (error) {
      console.error("Error executing trade:", error);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Loading Trading Platform...</h2>
          <p className="text-gray-400">Preparing your trading floor</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Trading Floor
            </h1>
            <div className="px-3 py-1 bg-gradient-to-r from-green-500/20 to-green-400/20 rounded-full">
              <span className="text-green-400 text-sm font-semibold">● LIVE</span>
            </div>
          </div>
          <p className="text-gray-400 text-lg">
            Trade the hottest social media content like stocks
          </p>
        </div>

        {/* User Stats */}
        <UserStats user={user} totalPositions={trades.length} />

        {/* Filters */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-6 mb-8 border border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search content or creators..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              />
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="dance">Dance</SelectItem>
                <SelectItem value="comedy">Comedy</SelectItem>
                <SelectItem value="education">Education</SelectItem>
                <SelectItem value="lifestyle">Lifestyle</SelectItem>
                <SelectItem value="music">Music</SelectItem>
                <SelectItem value="sports">Sports</SelectItem>
                <SelectItem value="food">Food</SelectItem>
                <SelectItem value="travel">Travel</SelectItem>
                <SelectItem value="tech">Tech</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
              <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="all">All Platforms</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="tiktok">TikTok</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="trending">🔥 Trending</SelectItem>
                <SelectItem value="price_high">💰 Price: High to Low</SelectItem>
                <SelectItem value="price_low">💸 Price: Low to High</SelectItem>
                <SelectItem value="likes">❤️ Most Liked</SelectItem>
              </SelectContent>
            </Select>

            <Button 
              variant="outline" 
              className="border-gray-600 text-gray-300 hover:bg-gray-700"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
                setSelectedPlatform("all");
                setSortBy("trending");
              }}
            >
              <Filter className="w-4 h-4 mr-2" />
              Clear Filters
            </Button>
          </div>
        </div>

        {/* Trading Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredReels.map((reel, index) => (
            <motion.div
              key={reel.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <TradingCard
                reel={reel}
                onTrade={handleTrade}
              />
            </motion.div>
          ))}
        </div>

        {filteredReels.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📈</div>
            <h3 className="text-xl font-semibold text-white mb-2">No content found</h3>
            <p className="text-gray-400">Try adjusting your filters or search terms</p>
          </div>
        )}

        {/* Trade Modal */}
        <TradeModal
          reel={selectedReel}
          tradeType={tradeType}
          isOpen={showTradeModal}
          onClose={() => setShowTradeModal(false)}
          onConfirmTrade={confirmTrade}
          userTokens={user?.trading_tokens || 0}
        />
      </div>
    </div>
  );
}
