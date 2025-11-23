import { useState } from 'react';
import { Plus, Play, Pause, GitBranch, Clock, CheckCircle2, XCircle, MoreVertical, Zap } from 'lucide-react';

const pipelines = [
  {
    id: '1',
    name: 'Content Generation Pipeline',
    status: 'running',
    stages: 5,
    completedStages: 5,
    agents: ['ContentWriter-v3', 'SentimentBot-v2', 'TranslateMax'],
    lastRun: '2m ago',
    successRate: '98.5%',
    avgDuration: '4.2s',
    runs: 1248,
    description: 'Multi-stage content creation, analysis, and translation workflow',
  },
  {
    id: '2',
    name: 'Data Processing Flow',
    status: 'running',
    stages: 4,
    completedStages: 2,
    agents: ['DataAnalyzer-Pro', 'SummarizePro'],
    lastRun: '5m ago',
    successRate: '96.8%',
    avgDuration: '8.7s',
    runs: 892,
    description: 'Automated data ingestion, analysis, and reporting',
  },
  {
    id: '3',
    name: 'Code Review Automation',
    status: 'paused',
    stages: 3,
    completedStages: 0,
    agents: ['CodeReviewer-AI'],
    lastRun: '2h ago',
    successRate: '94.2%',
    avgDuration: '12.3s',
    runs: 534,
    description: 'PR analysis, code quality checks, and suggestion generation',
  },
  {
    id: '4',
    name: 'Customer Support Chain',
    status: 'running',
    stages: 6,
    completedStages: 4,
    agents: ['ChatAssist-Plus', 'SentimentBot-v2', 'TranslateMax'],
    lastRun: '30s ago',
    successRate: '99.2%',
    avgDuration: '2.8s',
    runs: 3204,
    description: 'Ticket intake, sentiment analysis, response generation, and translation',
  },
  {
    id: '5',
    name: 'Creative Asset Pipeline',
    status: 'failed',
    stages: 4,
    completedStages: 1,
    agents: ['ImageGen-Ultra', 'ContentWriter-v3'],
    lastRun: '45m ago',
    successRate: '67.4%',
    avgDuration: '15.6s',
    runs: 156,
    description: 'Image generation, caption writing, and asset optimization',
  },
];

const recentRuns = [
  { id: 1, pipeline: 'Content Generation Pipeline', status: 'success', duration: '3.8s', time: '2m ago' },
  { id: 2, pipeline: 'Customer Support Chain', status: 'success', duration: '2.1s', time: '5m ago' },
  { id: 3, pipeline: 'Data Processing Flow', status: 'running', duration: '-', time: '8m ago' },
  { id: 4, pipeline: 'Content Generation Pipeline', status: 'success', duration: '4.5s', time: '12m ago' },
  { id: 5, pipeline: 'Creative Asset Pipeline', status: 'failed', duration: '15.2s', time: '45m ago' },
  { id: 6, pipeline: 'Customer Support Chain', status: 'success', duration: '2.9s', time: '1h ago' },
];

const statusConfig = {
  running: { label: 'Running', color: 'bg-[#14F1F1]', ring: 'ring-[#14F1F1]/20', text: 'text-[#14F1F1]' },
  paused: { label: 'Paused', color: 'bg-[#FFB547]', ring: 'ring-[#FFB547]/20', text: 'text-[#FFB547]' },
  failed: { label: 'Failed', color: 'bg-[#FF6B9D]', ring: 'ring-[#FF6B9D]/20', text: 'text-[#FF6B9D]' },
  success: { label: 'Success', color: 'bg-[#14F1F1]', ring: 'ring-[#14F1F1]/20', text: 'text-[#14F1F1]' },
};

export function Pipelines() {
  const [selectedPipeline, setSelectedPipeline] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Pipelines</h1>
          <p className="text-white/60">Orchestrate multi-agent workflows</p>
        </div>
        <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#4A90E2] to-[#A26BFF] hover:shadow-lg hover:shadow-[#4A90E2]/30 transition-all flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Create Pipeline
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-[#14F1F1]/10 flex items-center justify-center">
              <GitBranch className="w-5 h-5 text-[#14F1F1]" />
            </div>
            <span className="text-sm text-white/60">Total Pipelines</span>
          </div>
          <p className="text-3xl">5</p>
        </div>

        <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-[#4A90E2]/10 flex items-center justify-center">
              <Play className="w-5 h-5 text-[#4A90E2]" />
            </div>
            <span className="text-sm text-white/60">Active</span>
          </div>
          <p className="text-3xl">3</p>
        </div>

        <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-[#A26BFF]/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#A26BFF]" />
            </div>
            <span className="text-sm text-white/60">Avg Duration</span>
          </div>
          <p className="text-3xl">6.7s</p>
        </div>

        <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-[#14F1F1]/10 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-[#14F1F1]" />
            </div>
            <span className="text-sm text-white/60">Success Rate</span>
          </div>
          <p className="text-3xl">96%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipelines List */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl mb-4">All Pipelines</h2>
          
          {pipelines.map((pipeline) => {
            const status = statusConfig[pipeline.status as keyof typeof statusConfig];
            const progress = (pipeline.completedStages / pipeline.stages) * 100;

            return (
              <div
                key={pipeline.id}
                onClick={() => setSelectedPipeline(pipeline.id)}
                className={`rounded-3xl bg-white/5 backdrop-blur-xl border transition-all cursor-pointer ${
                  selectedPipeline === pipeline.id 
                    ? 'border-[#4A90E2] ring-2 ring-[#4A90E2]/20' 
                    : 'border-white/10 hover:bg-white/[0.07]'
                }`}
              >
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg">{pipeline.name}</h3>
                        <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${status.ring} ring-1 bg-[#0A0F1C]`}>
                          <div className={`w-2 h-2 rounded-full ${status.color} ${pipeline.status === 'running' ? 'animate-pulse' : ''}`}></div>
                          <span className="text-xs">{status.label}</span>
                        </div>
                      </div>
                      <p className="text-sm text-white/50">{pipeline.description}</p>
                    </div>
                    <button className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2 text-sm">
                      <span className="text-white/60">Pipeline Progress</span>
                      <span>{pipeline.completedStages}/{pipeline.stages} stages</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-[#4A90E2] to-[#14F1F1] rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Agents */}
                  <div className="mb-4">
                    <p className="text-xs text-white/50 mb-2">Connected Agents</p>
                    <div className="flex flex-wrap gap-2">
                      {pipeline.agents.map((agent, idx) => (
                        <span 
                          key={idx}
                          className="px-3 py-1 rounded-xl bg-white/5 text-sm border border-white/10"
                        >
                          {agent}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-4 gap-3 pt-4 border-t border-white/10">
                    <div>
                      <p className="text-xs text-white/50 mb-1">Last Run</p>
                      <p className="text-sm">{pipeline.lastRun}</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/50 mb-1">Success Rate</p>
                      <p className="text-sm">{pipeline.successRate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/50 mb-1">Avg Duration</p>
                      <p className="text-sm">{pipeline.avgDuration}</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/50 mb-1">Total Runs</p>
                      <p className="text-sm">{pipeline.runs}</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="border-t border-white/10 p-4 flex gap-2">
                  {pipeline.status === 'running' ? (
                    <button className="flex-1 px-4 py-2 rounded-xl bg-[#FFB547]/10 hover:bg-[#FFB547]/20 text-[#FFB547] transition-colors flex items-center justify-center gap-2">
                      <Pause className="w-4 h-4" />
                      Pause
                    </button>
                  ) : (
                    <button className="flex-1 px-4 py-2 rounded-xl bg-[#14F1F1]/10 hover:bg-[#14F1F1]/20 text-[#14F1F1] transition-colors flex items-center justify-center gap-2">
                      <Play className="w-4 h-4" />
                      Start
                    </button>
                  )}
                  <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Runs */}
        <div className="lg:col-span-1">
          <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl">Recent Runs</h2>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#14F1F1] rounded-full animate-pulse"></div>
                <span className="text-xs text-white/60">Live</span>
              </div>
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto custom-scrollbar">
              {recentRuns.map((run) => {
                const runStatus = statusConfig[run.status as keyof typeof statusConfig];
                const StatusIcon = run.status === 'success' ? CheckCircle2 : 
                                  run.status === 'failed' ? XCircle : 
                                  Clock;

                return (
                  <div
                    key={run.id}
                    className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-start gap-3 mb-2">
                      <div className={`w-8 h-8 rounded-xl ${runStatus.color}/10 flex items-center justify-center flex-shrink-0`}>
                        <StatusIcon className={`w-4 h-4 ${runStatus.text}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate mb-1">{run.pipeline}</p>
                        <div className="flex items-center gap-2 text-xs text-white/50">
                          <Clock className="w-3 h-3" />
                          <span>{run.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="pl-11">
                      <span className={`text-xs ${runStatus.text}`}>
                        {run.status === 'running' ? 'In progress...' : `Duration: ${run.duration}`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
