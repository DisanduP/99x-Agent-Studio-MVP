import { Activity, Zap, AlertTriangle, TrendingUp } from 'lucide-react';

const metrics = [
  {
    label: 'Active Agents',
    value: '24',
    change: '+12%',
    trend: 'up',
    icon: Activity,
    color: 'from-[#4A90E2] to-[#14F1F1]',
  },
  {
    label: 'Avg Latency',
    value: '234ms',
    change: '-8%',
    trend: 'up',
    icon: Zap,
    color: 'from-[#14F1F1] to-[#A26BFF]',
  },
  {
    label: 'Error Rate',
    value: '0.8%',
    change: '+0.2%',
    trend: 'down',
    icon: AlertTriangle,
    color: 'from-[#A26BFF] to-[#FF6B9D]',
  },
  {
    label: 'Total Tokens',
    value: '8.4M',
    change: '+24%',
    trend: 'up',
    icon: TrendingUp,
    color: 'from-[#4A90E2] to-[#A26BFF]',
  },
];

export function MetricsOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        const isPositive = metric.trend === 'up';
        
        return (
          <div
            key={metric.label}
            className="relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 hover:bg-white/[0.07] transition-all group"
          >
            {/* Gradient Background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${metric.color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
            
            <div className="relative">
              {/* Icon */}
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${metric.color} flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6" />
              </div>
              
              {/* Label */}
              <p className="text-sm text-white/60 mb-1">{metric.label}</p>
              
              {/* Value and Change */}
              <div className="flex items-end justify-between">
                <span className="text-3xl tracking-tight">{metric.value}</span>
                <span className={`text-sm ${isPositive ? 'text-[#14F1F1]' : 'text-[#FF6B9D]'}`}>
                  {metric.change}
                </span>
              </div>
              
              {/* Sparkline Bar */}
              <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
                <div className={`h-full bg-gradient-to-r ${metric.color} rounded-full`} style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
