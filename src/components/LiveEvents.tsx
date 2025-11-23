import { CheckCircle2, XCircle, AlertCircle, Clock } from 'lucide-react';

const events = [
  {
    id: 1,
    type: 'success',
    agent: 'DataAnalyzer-Pro',
    action: 'Completed analysis task',
    time: '2s ago',
  },
  {
    id: 2,
    type: 'warning',
    agent: 'ContentWriter-v3',
    action: 'High token usage detected',
    time: '12s ago',
  },
  {
    id: 3,
    type: 'success',
    agent: 'CodeReviewer-AI',
    action: 'PR review completed',
    time: '24s ago',
  },
  {
    id: 4,
    type: 'error',
    agent: 'ImageGen-Ultra',
    action: 'Request timeout',
    time: '45s ago',
  },
  {
    id: 5,
    type: 'pending',
    agent: 'SentimentBot-v2',
    action: 'Processing batch job',
    time: '1m ago',
  },
  {
    id: 6,
    type: 'success',
    agent: 'TranslateMax',
    action: 'Translation complete',
    time: '2m ago',
  },
];

const iconMap = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertCircle,
  pending: Clock,
};

const colorMap = {
  success: 'text-[#14F1F1] bg-[#14F1F1]/10',
  error: 'text-[#FF6B9D] bg-[#FF6B9D]/10',
  warning: 'text-[#FFB547] bg-[#FFB547]/10',
  pending: 'text-[#A26BFF] bg-[#A26BFF]/10',
};

export function LiveEvents() {
  return (
    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 h-full">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg mb-1">Live Events</h3>
          <p className="text-sm text-white/50">Real-time activity stream</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-[#14F1F1] rounded-full animate-pulse"></div>
          <span className="text-xs text-white/60">Live</span>
        </div>
      </div>
      
      <div className="space-y-3 max-h-[320px] overflow-y-auto custom-scrollbar">
        {events.map((event) => {
          const Icon = iconMap[event.type as keyof typeof iconMap];
          const colorClass = colorMap[event.type as keyof typeof colorMap];
          
          return (
            <div
              key={event.id}
              className="flex items-start gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
            >
              <div className={`w-8 h-8 rounded-xl ${colorClass} flex items-center justify-center flex-shrink-0`}>
                <Icon className="w-4 h-4" />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white/90 truncate">{event.agent}</p>
                <p className="text-xs text-white/50 mt-0.5">{event.action}</p>
              </div>
              
              <span className="text-xs text-white/40 flex-shrink-0">{event.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
