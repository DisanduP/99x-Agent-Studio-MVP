import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, DollarSign, Zap, Activity, Download, Calendar } from 'lucide-react';

const performanceData = [
  { date: 'Nov 16', requests: 3400, latency: 245, tokens: 124000, cost: 23.4 },
  { date: 'Nov 17', requests: 2800, latency: 198, tokens: 98000, cost: 18.5 },
  { date: 'Nov 18', requests: 5200, latency: 267, tokens: 186000, cost: 35.2 },
  { date: 'Nov 19', requests: 6800, latency: 312, tokens: 242000, cost: 45.8 },
  { date: 'Nov 20', requests: 5900, latency: 289, tokens: 210000, cost: 39.7 },
  { date: 'Nov 21', requests: 4500, latency: 234, tokens: 161000, cost: 30.5 },
  { date: 'Nov 22', requests: 7200, latency: 221, tokens: 256000, cost: 48.3 },
  { date: 'Nov 23', requests: 8100, latency: 215, tokens: 289000, cost: 54.6 },
];

const agentDistribution = [
  { name: 'DataAnalyzer-Pro', value: 28, color: '#4A90E2' },
  { name: 'ContentWriter-v3', value: 22, color: '#14F1F1' },
  { name: 'SentimentBot-v2', value: 18, color: '#A26BFF' },
  { name: 'ChatAssist-Plus', value: 15, color: '#FF6B9D' },
  { name: 'TranslateMax', value: 10, color: '#FFB547' },
  { name: 'Others', value: 7, color: '#6B7280' },
];

const modelUsage = [
  { model: 'GPT-4 Turbo', requests: 45200, tokens: '12.4M', cost: '$234.50' },
  { model: 'Claude 3 Opus', requests: 28900, tokens: '8.2M', cost: '$189.20' },
  { model: 'GPT-4', requests: 34100, tokens: '9.8M', cost: '$198.40' },
  { model: 'Claude 3 Sonnet', requests: 19800, tokens: '5.6M', cost: '$112.30' },
  { model: 'Claude 3 Haiku', requests: 52400, tokens: '4.2M', cost: '$78.90' },
];

const hourlyActivity = [
  { hour: '00:00', activity: 120 },
  { hour: '03:00', activity: 80 },
  { hour: '06:00', activity: 150 },
  { hour: '09:00', activity: 420 },
  { hour: '12:00', activity: 680 },
  { hour: '15:00', activity: 590 },
  { hour: '18:00', activity: 450 },
  { hour: '21:00', activity: 280 },
];

export function Analytics() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Analytics</h1>
          <p className="text-white/60">Insights and performance metrics</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Last 7 Days
          </button>
          <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#4A90E2] to-[#14F1F1] flex items-center justify-center">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-white/60">Total Requests</p>
              <p className="text-2xl">180.4K</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4 text-[#14F1F1]" />
            <span className="text-[#14F1F1]">+24.5%</span>
            <span className="text-white/50">vs last week</span>
          </div>
        </div>

        <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#14F1F1] to-[#A26BFF] flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-white/60">Avg Latency</p>
              <p className="text-2xl">248ms</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4 text-[#14F1F1]" />
            <span className="text-[#14F1F1]">-12.3%</span>
            <span className="text-white/50">vs last week</span>
          </div>
        </div>

        <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#A26BFF] to-[#FF6B9D] flex items-center justify-center">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-white/60">Total Tokens</p>
              <p className="text-2xl">40.2M</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4 text-[#14F1F1]" />
            <span className="text-[#14F1F1]">+18.7%</span>
            <span className="text-white/50">vs last week</span>
          </div>
        </div>

        <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF6B9D] to-[#FFB547] flex items-center justify-center">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-white/60">Total Cost</p>
              <p className="text-2xl">$813.20</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4 text-[#FF6B9D]" />
            <span className="text-[#FF6B9D]">+15.2%</span>
            <span className="text-white/50">vs last week</span>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Trend */}
        <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
          <h3 className="text-lg mb-6">Request Volume Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorRequests2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4A90E2" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#4A90E2" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis 
                dataKey="date" 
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
              />
              <Area 
                type="monotone" 
                dataKey="requests" 
                stroke="#4A90E2" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorRequests2)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Agent Distribution */}
        <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
          <h3 className="text-lg mb-6">Agent Usage Distribution</h3>
          <div className="flex items-center gap-8">
            <ResponsiveContainer width="50%" height={300}>
              <PieChart>
                <Pie
                  data={agentDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {agentDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#111319',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '16px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-3">
              {agentDistribution.map((agent, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: agent.color }}
                    ></div>
                    <span className="text-sm text-white/70">{agent.name}</span>
                  </div>
                  <span className="text-sm">{agent.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cost Over Time */}
        <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
          <h3 className="text-lg mb-6">Cost Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis 
                dataKey="date" 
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
              />
              <Bar dataKey="cost" fill="#A26BFF" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Hourly Activity */}
        <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
          <h3 className="text-lg mb-6">Hourly Activity Pattern</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={hourlyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis 
                dataKey="hour" 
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
              />
              <Line 
                type="monotone" 
                dataKey="activity" 
                stroke="#14F1F1" 
                strokeWidth={3}
                dot={{ fill: '#14F1F1', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Model Usage Table */}
      <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h3 className="text-lg">Model Usage Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-4 px-6 text-sm text-white/60">Model</th>
                <th className="text-left py-4 px-6 text-sm text-white/60">Requests</th>
                <th className="text-left py-4 px-6 text-sm text-white/60">Total Tokens</th>
                <th className="text-left py-4 px-6 text-sm text-white/60">Total Cost</th>
                <th className="text-left py-4 px-6 text-sm text-white/60">Avg Cost/Request</th>
              </tr>
            </thead>
            <tbody>
              {modelUsage.map((model, idx) => (
                <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#4A90E2]"></div>
                      <span>{model.model}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-white/70">{model.requests.toLocaleString()}</td>
                  <td className="py-4 px-6 text-white/70">{model.tokens}</td>
                  <td className="py-4 px-6">
                    <span className="px-3 py-1 rounded-full bg-[#A26BFF]/10 text-[#A26BFF] text-sm">
                      {model.cost}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-white/70">
                    ${(parseFloat(model.cost.replace('$', '')) / model.requests).toFixed(4)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
