import { useState } from 'react';
import { Moon, Sun, Zap, Shield, Target, Users } from 'lucide-react';

export default function TankiOnline() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      isDark 
        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900' 
        : 'bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100'
    }`}>
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent animate-pulse"></div>
        <nav className={`relative px-8 py-6 flex items-center justify-between ${
          isDark ? 'bg-black/20' : 'bg-white/30'
        } backdrop-blur-sm border-b ${isDark ? 'border-cyan-500/20' : 'border-cyan-500/30'}`}>
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-lg ${
              isDark 
                ? 'bg-gradient-to-br from-cyan-500 to-blue-600' 
                : 'bg-gradient-to-br from-cyan-400 to-blue-500'
            } flex items-center justify-center shadow-lg`}>
              <Shield className="w-7 h-7 text-white" />
            </div>
            <h1 className={`text-3xl font-black tracking-tight ${
              isDark 
                ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400' 
                : 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600'
            }`}>
              TANKI ONLINE
            </h1>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`relative w-20 h-10 rounded-full transition-all duration-300 ${
              isDark ? 'bg-cyan-500/20' : 'bg-cyan-500/30'
            } border-2 ${isDark ? 'border-cyan-500' : 'border-cyan-600'} hover:scale-105 shadow-lg`}
          >
            <div className={`absolute top-1 w-6 h-6 rounded-full transition-all duration-300 flex items-center justify-center ${
              isDark 
                ? 'left-12 bg-gradient-to-br from-blue-500 to-purple-600' 
                : 'left-1 bg-gradient-to-br from-yellow-400 to-orange-500'
            }`}>
              {isDark ? <Moon className="w-4 h-4 text-white" /> : <Sun className="w-4 h-4 text-white" />}
            </div>
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-8 py-16">
        <div className="text-center mb-16 relative">
          <div className={`absolute inset-0 blur-3xl ${
            isDark ? 'bg-cyan-500/10' : 'bg-cyan-500/20'
          }`}></div>
          <h2 className={`relative text-6xl md:text-7xl font-black mb-6 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            JOIN THE BATTLE
          </h2>
          <p className={`relative text-xl md:text-2xl ${
            isDark ? 'text-cyan-300' : 'text-cyan-700'
          } max-w-2xl mx-auto`}>
            Experience intense PvP tank battles with stunning graphics and tactical gameplay
          </p>
          <button className={`relative mt-8 px-12 py-4 text-xl font-bold rounded-xl ${
            isDark
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500'
              : 'bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600'
          } text-white shadow-2xl transform hover:scale-105 transition-all duration-300`}>
            PLAY NOW
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {[
            { icon: Zap, title: 'Fast-Paced Action', desc: 'Dynamic battles with quick respawns' },
            { icon: Target, title: 'Strategic Combat', desc: 'Master different turrets and hulls' },
            { icon: Users, title: 'Massive Community', desc: 'Join millions of players worldwide' }
          ].map((feature, i) => (
            <div
              key={i}
              className={`group relative p-8 rounded-2xl ${
                isDark 
                  ? 'bg-gray-800/50 hover:bg-gray-800/70 border border-cyan-500/30' 
                  : 'bg-white/50 hover:bg-white/70 border border-cyan-500/40'
              } backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
            >
              <div className={`w-16 h-16 mb-6 rounded-xl ${
                isDark
                  ? 'bg-gradient-to-br from-cyan-500/20 to-blue-600/20'
                  : 'bg-gradient-to-br from-cyan-500/30 to-blue-600/30'
              } flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-8 h-8 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`} />
              </div>
              <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {feature.title}
              </h3>
              <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className={`mt-20 p-12 rounded-3xl ${
          isDark 
            ? 'bg-gradient-to-r from-gray-800/60 to-gray-900/60 border border-cyan-500/20' 
            : 'bg-gradient-to-r from-white/60 to-gray-50/60 border border-cyan-500/30'
        } backdrop-blur-md`}>
          <div className="grid md:grid-cols-3 gap-12 text-center">
            {[
              { value: '50M+', label: 'Players' },
              { value: '100+', label: 'Game Modes' },
              { value: '24/7', label: 'Online Battles' }
            ].map((stat, i) => (
              <div key={i}>
                <div className={`text-5xl font-black mb-2 ${
                  isDark 
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400' 
                    : 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600'
                }`}>
                  {stat.value}
                </div>
                <div className={`text-xl font-semibold ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className={`mt-20 py-8 text-center ${
        isDark ? 'bg-black/20 border-t border-cyan-500/20' : 'bg-white/20 border-t border-cyan-500/30'
      } backdrop-blur-sm`}>
        <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          © 2024 Tanki Online. All rights reserved.
        </p>
      </footer>
    </div>
  );
}