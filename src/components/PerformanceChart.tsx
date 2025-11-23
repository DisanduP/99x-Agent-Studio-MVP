import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

const data = [
  { time: '00:00', requests: 340, latency: 245, tokens: 12400 },
  { time: '04:00', requests: 280, latency: 198, tokens: 9800 },
  { time: '08:00', requests: 520, latency: 267, tokens: 18600 },
  { time: '12:00', requests: 680, latency: 312, tokens: 24200 },
  { time: '16:00', requests: 590, latency: 289, tokens: 21000 },
  { time: '20:00', requests: 450, latency: 234, tokens: 16100 },
  { time: '24:00', requests: 380, latency: 221, tokens: 13500 },
];

export function PerformanceChart() {
  return (
    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
      <div className="mb-6">
        <h3 className="text-lg mb-1">Performance Overview</h3>
        <p className="text-sm text-white/50">Real-time agent metrics • Last 24 hours</p>
      </div>
      
      {/* Legend */}
      <div className="flex gap-6 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#4A90E2]"></div>
          <span className="text-sm text-white/70">Requests</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#14F1F1]"></div>
          <span className="text-sm text-white/70">Latency</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#A26BFF]"></div>
          <span className="text-sm text-white/70">Tokens</span>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4A90E2" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#4A90E2" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#14F1F1" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#14F1F1" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#A26BFF" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#A26BFF" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis 
            dataKey="time" 
            stroke="rgba(255,255,255,0.3)"
            tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
          />
          <YAxis 
            stroke="rgba(255,255,255,0.3)"
            tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: '#111319',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '16px',
              padding: '12px',
            }}
            labelStyle={{ color: 'rgba(255,255,255,0.7)' }}
          />
          <Area 
            type="monotone" 
            dataKey="requests" 
            stroke="#4A90E2" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorRequests)" 
          />
          <Area 
            type="monotone" 
            dataKey="latency" 
            stroke="#14F1F1" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorLatency)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
