import { useState } from 'react';
import { Search, Filter, Download, RefreshCw, AlertTriangle, Info, CheckCircle2, XCircle, Clock } from 'lucide-react';

const logLevels = ['all', 'info', 'warning', 'error', 'success'];

const logsData = [
  {
    id: 1,
    level: 'success',
    agent: 'DataAnalyzer-Pro',
    message: 'Successfully completed sentiment analysis on 1,250 records',
    timestamp: '2024-11-23 14:32:15',
    duration: '2.3s',
    details: 'Processed batch job #45821 with 100% success rate',
  },
  {
    id: 2,
    level: 'info',
    agent: 'ContentWriter-v3',
    message: 'Started blog post generation task',
    timestamp: '2024-11-23 14:31:48',
    duration: '-',
    details: 'Task ID: #78452, Estimated completion: 45s',
  },
  {
    id: 3,
    level: 'warning',
    agent: 'CodeReviewer-AI',
    message: 'High latency detected: 1.2s response time',
    timestamp: '2024-11-23 14:30:22',
    duration: '1.2s',
    details: 'Performance degradation on PR review task',
  },
  {
    id: 4,
    level: 'error',
    agent: 'ImageGen-Ultra',
    message: 'Connection timeout to external API',
    timestamp: '2024-11-23 14:28:05',
    duration: '30.0s',
    details: 'Failed after 3 retry attempts. Error code: ETIMEDOUT',
  },
  {
    id: 5,
    level: 'success',
    agent: 'SentimentBot-v2',
    message: 'Analyzed 500 customer feedback entries',
    timestamp: '2024-11-23 14:27:33',
    duration: '1.8s',
    details: 'Batch #45820 completed with 98.5% confidence',
  },
  {
    id: 6,
    level: 'info',
    agent: 'TranslateMax',
    message: 'Translation task queued',
    timestamp: '2024-11-23 14:26:12',
    duration: '-',
    details: 'Queue position: 3, Languages: EN → ES, FR, DE',
  },
  {
    id: 7,
    level: 'warning',
    agent: 'ContentWriter-v3',
    message: 'Token usage approaching limit: 95% consumed',
    timestamp: '2024-11-23 14:25:45',
    duration: '4.5s',
    details: 'Monthly quota: 950K/1M tokens used',
  },
  {
    id: 8,
    level: 'success',
    agent: 'ChatAssist-Plus',
    message: 'Support ticket #12845 resolved',
    timestamp: '2024-11-23 14:24:18',
    duration: '0.9s',
    details: 'Customer satisfaction score: 5/5',
  },
  {
    id: 9,
    level: 'error',
    agent: 'CodeReviewer-AI',
    message: 'Failed to parse repository structure',
    timestamp: '2024-11-23 14:23:02',
    duration: '5.2s',
    details: 'Invalid .git directory structure detected',
  },
  {
    id: 10,
    level: 'info',
    agent: 'DataAnalyzer-Pro',
    message: 'Initiated data cleaning pipeline',
    timestamp: '2024-11-23 14:22:30',
    duration: '-',
    details: 'Processing 15,000 records from data_source_A',
  },
  {
    id: 11,
    level: 'success',
    agent: 'SummarizePro',
    message: 'Research paper summarization complete',
    timestamp: '2024-11-23 14:21:15',
    duration: '3.2s',
    details: 'Original: 12,500 words → Summary: 450 words',
  },
  {
    id: 12,
    level: 'warning',
    agent: 'ImageGen-Ultra',
    message: 'Retry attempt #2 initiated',
    timestamp: '2024-11-23 14:20:48',
    duration: '-',
    details: 'Previous attempt failed with network error',
  },
];

const levelConfig = {
  info: { 
    label: 'Info', 
    color: 'bg-[#4A90E2]', 
    text: 'text-[#4A90E2]', 
    bg: 'bg-[#4A90E2]/10',
    icon: Info,
  },
  warning: { 
    label: 'Warning', 
    color: 'bg-[#FFB547]', 
    text: 'text-[#FFB547]', 
    bg: 'bg-[#FFB547]/10',
    icon: AlertTriangle,
  },
  error: { 
    label: 'Error', 
    color: 'bg-[#FF6B9D]', 
    text: 'text-[#FF6B9D]', 
    bg: 'bg-[#FF6B9D]/10',
    icon: XCircle,
  },
  success: { 
    label: 'Success', 
    color: 'bg-[#14F1F1]', 
    text: 'text-[#14F1F1]', 
    bg: 'bg-[#14F1F1]/10',
    icon: CheckCircle2,
  },
};

export function Logs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedLog, setSelectedLog] = useState<number | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const filteredLogs = logsData.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.agent.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = selectedLevel === 'all' || log.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  const logStats = {
    total: logsData.length,
    info: logsData.filter(l => l.level === 'info').length,
    warning: logsData.filter(l => l.level === 'warning').length,
    error: logsData.filter(l => l.level === 'error').length,
    success: logsData.filter(l => l.level === 'success').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">System Logs</h1>
          <p className="text-white/60">Monitor agent activity and system events</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
              autoRefresh 
                ? 'bg-[#14F1F1]/10 text-[#14F1F1] ring-1 ring-[#14F1F1]/20' 
                : 'bg-white/5 hover:bg-white/10'
            }`}
          >
            <RefreshCw className={`w-4 h-4 ${autoRefresh ? 'animate-spin' : ''}`} />
            {autoRefresh ? 'Live' : 'Paused'}
          </button>
          <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-4">
          <p className="text-sm text-white/60 mb-1">Total Logs</p>
          <p className="text-2xl">{logStats.total}</p>
        </div>
        <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-4">
          <p className="text-sm text-white/60 mb-1">Info</p>
          <p className="text-2xl text-[#4A90E2]">{logStats.info}</p>
        </div>
        <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-4">
          <p className="text-sm text-white/60 mb-1">Warnings</p>
          <p className="text-2xl text-[#FFB547]">{logStats.warning}</p>
        </div>
        <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-4">
          <p className="text-sm text-white/60 mb-1">Errors</p>
          <p className="text-2xl text-[#FF6B9D]">{logStats.error}</p>
        </div>
        <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-4">
          <p className="text-sm text-white/60 mb-1">Success</p>
          <p className="text-2xl text-[#14F1F1]">{logStats.success}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              placeholder="Search logs by message or agent..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 bg-white/5 border border-white/10 rounded-2xl text-sm placeholder:text-white/30 focus:outline-none focus:border-[#4A90E2] transition-colors"
            />
          </div>

          {/* Level Filter */}
          <div className="flex gap-2 overflow-x-auto">
            {logLevels.map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all capitalize ${
                  selectedLevel === level
                    ? 'bg-gradient-to-r from-[#4A90E2] to-[#A26BFF]'
                    : 'bg-white/5 hover:bg-white/10'
                }`}
              >
                {level}
                {level !== 'all' && (
                  <span className="ml-2 text-xs opacity-60">
                    ({logStats[level as keyof typeof logStats]})
                  </span>
                )}
              </button>
            ))}
          </div>

          <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <span>More Filters</span>
          </button>
        </div>
      </div>

      {/* Logs Table */}
      <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-4 px-6 text-sm text-white/60">Level</th>
                <th className="text-left py-4 px-6 text-sm text-white/60">Agent</th>
                <th className="text-left py-4 px-6 text-sm text-white/60">Message</th>
                <th className="text-left py-4 px-6 text-sm text-white/60">Timestamp</th>
                <th className="text-left py-4 px-6 text-sm text-white/60">Duration</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => {
                const config = levelConfig[log.level as keyof typeof levelConfig];
                const Icon = config.icon;
                const isSelected = selectedLog === log.id;

                return (
                  <tr
                    key={log.id}
                    onClick={() => setSelectedLog(isSelected ? null : log.id)}
                    className={`border-b border-white/5 transition-all cursor-pointer ${
                      isSelected ? 'bg-white/10' : 'hover:bg-white/5'
                    }`}
                  >
                    <td className="py-4 px-6">
                      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl ${config.bg}`}>
                        <Icon className={`w-4 h-4 ${config.text}`} />
                        <span className={`text-sm ${config.text}`}>{config.label}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#4A90E2]"></div>
                        <span className="text-sm">{log.agent}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-sm text-white/90">{log.message}</p>
                      {isSelected && (
                        <p className="text-xs text-white/50 mt-2">{log.details}</p>
                      )}
                    </td>
                    <td className="py-4 px-6 text-sm text-white/70">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-white/40" />
                        {log.timestamp}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-white/70">{log.duration}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredLogs.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-white/30" />
            </div>
            <h3 className="text-xl mb-2">No logs found</h3>
            <p className="text-white/50 mb-6">Try adjusting your search or filter criteria</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedLevel('all');
              }}
              className="px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Footer */}
        {filteredLogs.length > 0 && (
          <div className="p-4 border-t border-white/10 flex items-center justify-between text-sm text-white/50">
            <span>Showing {filteredLogs.length} of {logsData.length} logs</span>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                Previous
              </button>
              <button className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
