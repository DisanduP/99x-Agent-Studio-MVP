import { useState } from 'react';
import { MetricsOverview } from '../MetricsOverview';
import { AgentsGrid } from '../AgentsGrid';
import { PerformanceChart } from '../PerformanceChart';
import { AgentTable } from '../AgentTable';
import { AgentDetailsPanel } from '../AgentDetailsPanel';
import { LiveEvents } from '../LiveEvents';

export function Dashboard() {
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Metrics Overview */}
      <MetricsOverview />
      
      {/* Charts and Events Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PerformanceChart />
        </div>
        <div>
          <LiveEvents />
        </div>
      </div>
      
      {/* Active Agents Grid */}
      <AgentsGrid onSelectAgent={setSelectedAgent} />
      
      {/* Agent Table */}
      <AgentTable onSelectAgent={setSelectedAgent} />
      
      {/* Agent Details Slide-in Panel */}
      {selectedAgent && (
        <AgentDetailsPanel 
          agentId={selectedAgent} 
          onClose={() => setSelectedAgent(null)} 
        />
      )}
    </div>
  );
}
