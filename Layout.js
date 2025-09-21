import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { TrendingUp, Wallet, Trophy, BarChart3, Zap } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  const navigationItems = [
    { name: "Trading Floor", url: createPageUrl("Dashboard"), icon: TrendingUp },
    { name: "Portfolio", url: createPageUrl("Portfolio"), icon: Wallet },
    { name: "Leaderboard", url: createPageUrl("Leaderboard"), icon: Trophy },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <style>
        {`
          :root {
            --trading-primary: #1a1a1a;
            --trading-secondary: #2a2a2a;
            --trading-accent: #00d4ff;
            --trading-green: #00ff88;
            --trading-red: #ff4757;
            --trading-yellow: #ffd700;
          }
          
          .trading-gradient {
            background: linear-gradient(135deg, var(--trading-primary) 0%, var(--trading-secondary) 100%);
          }
          
          .glow-effect {
            box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
          }
          
          .profit-glow {
            box-shadow: 0 0 15px rgba(0, 255, 136, 0.4);
          }
          
          .loss-glow {
            box-shadow: 0 0 15px rgba(255, 71, 87, 0.4);
          }
        `}
      </style>

      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center glow-effect">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
 