import { useState } from 'react';
import { Plus, Search, Filter, Download, Play, Pause, Trash2, Copy, ExternalLink } from 'lucide-react';

const allAgents = [
  {
    id: '1',
    name: 'DataAnalyzer-Pro',
    model: 'GPT-4 Turbo',
    status: 'running',
    category: 'Analytics',
    created: 'Nov 15, 2024',
    requests: 12480,
    uptime: '99.8%',
    cost: '$234.50',
    description: 'Advanced data analysis and sentiment extraction',
  },
  {
    id: '2',
    name: 'ContentWriter-v3',
    model: 'Claude 3 Opus',
    status: 'running',
    category: 'Content',
    created: 'Nov 10, 2024',
    requests: 8920,
    uptime: '98.5%',
    cost: '$189.20',
    description: 'High-quality content generation',
  },
  {
    id: '3',
    name: 'CodeReviewer-AI',
    model: 'GPT-4',
    status: 'paused',
    category: 'Development',
    created: 'Nov 8, 2024',
    requests: 5340,
    uptime: '87.2%',
    cost: '$156.80',
    description: 'Automated code review and suggestions',
  },
  {
    id: '4',
    name: 'ImageGen-Ultra',
    model: 'DALL-E 3',
    status: 'stopped',
    category: 'Creative',
    created: 'Nov 1, 2024',
    requests: 0,
    uptime: '0%',
    cost: '$0.00',
    description: 'High-quality image generation',
  },
  {
    id: '5',
    name: 'SentimentBot-v2',
    model: 'GPT-4',
    status: 'running',
    category: 'Analytics',
    created: 'Oct 28, 2024',
    requests: 21040,
    uptime: '99.9%',
    cost: '$412.30',
    description: 'Customer sentiment analysis',
  },
  {
    id: '6',
    name: 'TranslateMax',
    model: 'Claude 3 Sonnet',
    status: 'running',
    category: 'Language',
    created: 'Oct 20, 2024',
    requests: 7560,
    uptime: '96.4%',
    cost: '$198.40',
    description: 'Multi-language translation service',
  },
  {
    id: '7',
    name: 'SummarizePro',
    model: 'GPT-4',
    status: 'running',
    category: 'Content',
    created: 'Oct 15, 2024',
    requests: 4520,
    uptime: '95.8%',
    cost: '$134.60',
    description: 'Document summarization',
  },
  {
    id: '8',
    name: 'ChatAssist-Plus',
    model: 'Claude 3 Haiku',
    status: 'running',
    category: 'Support',
    created: 'Oct 10, 2024',
    requests: 18900,
    uptime: '98.2%',
    cost: '$289.70',
    description: 'Customer support automation',
  },
];

const statusConfig = {
  running: { label: 'Running', color: 'bg-[#14F1F1]', ring: 'ring-[#14F1F1]/20', text: 'text-[#14F1F1]' },
  paused: { label: 'Paused', color: 'bg-[#FFB547]', ring: 'ring-[#FFB547]/20', text: 'text-[#FFB547]' },
  stopped: { label: 'Stopped', color: 'bg-[#FF6B9D]', ring: 'ring-[#FF6B9D]/20', text: 'text-[#FF6B9D]' },
};

export function Agents() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedAgents, setSelectedAgents] = useState<string[]>([]);

  const categories = ['all', 'Analytics', 'Content', 'Development', 'Creative', 'Language', 'Support'];

  const filteredAgents = allAgents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         agent.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || agent.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleAgentSelection = (id: string) => {
    setSelectedAgents(prev =>
      prev.includes(id) ? prev.filter(agentId => agentId !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">AI Agents</h1>
          <p className="text-white/60">Manage and deploy your AI agents</p>
        </div>
        <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#4A90E2] to-[#A26BFF] hover:shadow-lg hover:shadow-[#4A90E2]/30 transition-all flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Create New Agent
        </button>
      </div>

      {/* Filters and Search */}
      <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              placeholder="Search agents by name or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 bg-white/5 border border-white/10 rounded-2xl text-sm placeholder:text-white/30 focus:outline-none focus:border-[#4A90E2] transition-colors"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-[#4A90E2] to-[#A26BFF]'
                    : 'bg-white/5 hover:bg-white/10'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors flex items-center gap-2">
              <Filter className="w-4 h-4" />
              <span className="hidden lg:inline">Filter</span>
            </button>
            <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              <span className="hidden lg:inline">Export</span>
            </button>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedAgents.length > 0 && (
          <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-sm text-white/60">{selectedAgents.length} agent(s) selected</span>
            <div className="flex gap-2">
              <button className="px-4 py-2 rounded-xl bg-[#14F1F1]/10 hover:bg-[#14F1F1]/20 text-[#14F1F1] transition-colors flex items-center gap-2">
                <Play className="w-4 h-4" />
                Start
              </button>
              <button className="px-4 py-2 rounded-xl bg-[#FFB547]/10 hover:bg-[#FFB547]/20 text-[#FFB547] transition-colors flex items-center gap-2">
                <Pause className="w-4 h-4" />
                Pause
              </button>
              <button className="px-4 py-2 rounded-xl bg-[#FF6B9D]/10 hover:bg-[#FF6B9D]/20 text-[#FF6B9D] transition-colors flex items-center gap-2">
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAgents.map((agent) => {
          const status = statusConfig[agent.status as keyof typeof statusConfig];
          const isSelected = selectedAgents.includes(agent.id);

          return (
            <div
              key={agent.id}
              className={`rounded-3xl bg-white/5 backdrop-blur-xl border transition-all cursor-pointer group ${
                isSelected ? 'border-[#4A90E2] ring-2 ring-[#4A90E2]/20' : 'border-white/10 hover:bg-white/[0.07]'
              }`}
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3 flex-1">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleAgentSelection(agent.id)}
                      className="mt-1 w-5 h-5 rounded-lg bg-white/10 border-white/20 checked:bg-gradient-to-br checked:from-[#4A90E2] checked:to-[#A26BFF]"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg mb-1 group-hover:text-[#4A90E2] transition-colors">{agent.name}</h3>
                      <p className="text-sm text-white/50">{agent.description}</p>
                    </div>
                  </div>
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${status.ring} ring-2 bg-[#0A0F1C]`}>
                    <div className={`w-2 h-2 rounded-full ${status.color} ${agent.status === 'running' ? 'animate-pulse' : ''}`}></div>
                    <span className="text-xs">{status.label}</span>
                  </div>
                </div>

                {/* Model Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 mb-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#4A90E2]"></div>
                  <span className="text-sm text-white/70">{agent.model}</span>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="rounded-xl bg-white/5 p-3">
                    <p className="text-xs text-white/50 mb-1">Requests</p>
                    <p className="text-sm">{agent.requests.toLocaleString()}</p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3">
                    <p className="text-xs text-white/50 mb-1">Uptime</p>
                    <p className="text-sm">{agent.uptime}</p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3">
                    <p className="text-xs text-white/50 mb-1">Cost</p>
                    <p className="text-sm">{agent.cost}</p>
                  </div>
                </div>

                {/* Meta Info */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs text-white/50">
                  <span>{agent.category}</span>
                  <span>Created {agent.created}</span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="border-t border-white/10 p-4 flex gap-2">
                <button className="flex-1 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center gap-2 text-sm">
                  <Copy className="w-4 h-4" />
                  Clone
                </button>
                <button className="flex-1 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center gap-2 text-sm">
                  <ExternalLink className="w-4 h-4" />
                  Details
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredAgents.length === 0 && (
        <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-12 text-center">
          <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
            <Search className="w-10 h-10 text-white/30" />
          </div>
          <h3 className="text-xl mb-2">No agents found</h3>
          <p className="text-white/50 mb-6">Try adjusting your search or filter criteria</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
