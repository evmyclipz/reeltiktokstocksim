import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

export default function TradeModal({ reel, tradeType, isOpen, onClose, onConfirmTrade, userTokens }) {
  const [positionSize, setPositionSize] = useState(1000);
  const [sliderValue, setSliderValue] = useState([10]);

  const maxAffordable = Math.floor(userTokens / reel.current_price);
  const actualPositionSize = Math.min(positionSize, maxAffordable);
  const totalCost = actualPositionSize * reel.current_price;

  const handleSliderChange = (value) => {
    setSliderValue(value);
    const percentage = value[0];
    const maxTokens = userTokens * (percentage / 100);
    const shares = Math.floor(maxTokens / reel.current_price);
    setPositionSize(shares);
  };

  const handleTrade = () => {
    if (actualPositionSize > 0) {
      onConfirmTrade(reel, tradeType, actualPositionSize);
      onClose();
      setPositionSize(1000);
      setSliderValue([10]);
    }
  };

  if (!reel) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gray-900 border-gray-700 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            {tradeType === 'buy' ? (
              <>
                <TrendingUp className="w-6 h-6 text-green-400" />
                <span className="text-green-400">BUY Position</span>
              </>
            ) : (
              <>
                <TrendingDown className="w-6 h-6 text-red-400" />
                <span className="text-red-400">SELL Position</span>
              </>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Reel Info */}
          <div className="bg-gray-800 rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">{reel.title}</h3>
            <p className="text-gray-400 text-sm mb-2">@{reel.creator}</p>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Current Price:</span>
              <span className="text-xl font-bold">{reel.current_price.toLocaleString()} tokens</span>
            </div>
          </div>

          {/* Portfolio Percentage Slider */}
          <div className="space-y-3">
            <Label className="text-white">Portfolio Allocation</Label>
            <Slider
              value={sliderValue}
              onValueChange={handleSliderChange}
              max={100}
              min={1}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-400">
              <span>{sliderValue[0]}% of portfolio</span>
              <span>{(userTokens * sliderValue[0] / 100).toLocaleString()} tokens</span>
            </div>
          </div>

          {/* Position Size */}
          <div className="space-y-2">
            <Label htmlFor="positionSize" className="text-white">Position Size (Shares)</Label>
            <Input
              id="positionSize"
              type="number"
              value={positionSize}
              onChange={(e) => setPositionSize(Math.max(1, parseInt(e.target.value) || 1))}
              className="bg-gray-800 border-gray-600 text-white"
              min="1"
              max={maxAffordable}
            />
            <p className="text-xs text-gray-400">
              Max affordable: {maxAffordable.toLocaleString()} shares
            </p>
          </div>

          {/* Trade Summary */}
          <div className="bg-gray-800 rounded-lg p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Shares:</span>
              <span className="text-white font-semibold">{actualPositionSize.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Price per share:</span>
              <span className="text-white">{reel.current_price.toLocaleString()} tokens</span>
            </div>
            <div className="border-t border-gray-700 pt-2 flex justify-between">
              <span className="text-gray-400">Total Cost:</span>
              <span className="text-xl font-bold text-white">{totalCost.toLocaleString()} tokens</span>
            </div>
          </div>

          {/* Available Balance */}
          <div className="flex items-center gap-2 text-gray-300">
            <Wallet className="w-4 h-4" />
            <span className="text-sm">Available: {userTokens.toLocaleString()} tokens</span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800"
            >
              Cancel
            </Button>
            <Button
              onClick={handleTrade}
              disabled={actualPositionSize === 0 || totalCost > userTokens}
              className={`flex-1 font-semibold ${
