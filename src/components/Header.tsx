import { Bell, Search, User } from 'lucide-react';

export function Header() {
  return (
    <header className="h-16 border-b border-white/10 bg-[#111319]/80 backdrop-blur-xl sticky top-0 z-40">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#4A90E2] via-[#14F1F1] to-[#A26BFF] flex items-center justify-center">
            <span className="text-lg">99</span>
          </div>
          <div>
            <h1 className="text-xl tracking-tight">99x Agent Studio</h1>
            <p className="text-xs text-white/50">AI Observability Platform</p>
          </div>
        </div>
        
        {/* Search and Actions */}
        <div className="flex items-center gap-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search agents, logs, metrics..."
              className="w-80 h-10 pl-10 pr-4 bg-white/5 border border-white/10 rounded-2xl text-sm placeholder:text-white/30 focus:outline-none focus:border-[#4A90E2] transition-colors"
            />
          </div>
          
          {/* Notifications */}
          <button className="relative w-10 h-10 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#14F1F1] rounded-full"></span>
          </button>
          
          {/* Profile */}
          <button className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#A26BFF] to-[#4A90E2] flex items-center justify-center">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
