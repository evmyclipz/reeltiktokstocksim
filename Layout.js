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
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  ReelTrader
                </h1>
                <p className="text-xs text-gray-400">Social Media Stock Exchange</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item) => {
                const isActive = location.pathname === item.url;
                return (
                  <Link
                    key={item.name}
                    to={item.url}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-blue-500/20 text-blue-400 glow-effect"
                        : "text-gray-300 hover:text-white hover:bg-gray-800"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 bg-gradient-to-r from-gray-800 to-gray-700 px-4 py-2 rounded-lg">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-semibold text-gray-100">Live Trading</span>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <nav className="md:hidden border-b border-gray-800 bg-gray-900">
        <div className="flex">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.url;
            return (
              <Link
                key={item.name}
                to={item.url}
                className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? "text-blue-400 bg-blue-500/10"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}