import { useState } from 'react';
import { Save, Key, Bell, Shield, Database, Users, Mail, Globe, Moon, Palette, Terminal } from 'lucide-react';

export function Settings() {
  const [activeTab, setActiveTab] = useState('general');
  const [notifications, setNotifications] = useState({
    email: true,
    slack: false,
    errors: true,
    warnings: true,
    success: false,
  });

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'api', label: 'API Keys', icon: Key },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'advanced', label: 'Advanced', icon: Terminal },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl mb-2">Settings</h1>
        <p className="text-white/60">Manage your platform configuration</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1">
          <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-4 space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-[#4A90E2] to-[#A26BFF]'
                      : 'bg-transparent hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
                <h2 className="text-xl mb-6">General Settings</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Organization Name</label>
                    <input
                      type="text"
                      defaultValue="99x Agent Studio"
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-[#4A90E2] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">Workspace URL</label>
                    <input
                      type="text"
                      defaultValue="99x-agent-studio.app"
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-[#4A90E2] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">Timezone</label>
                    <select className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-[#4A90E2] focus:outline-none transition-colors">
                      <option>UTC (Coordinated Universal Time)</option>
                      <option>EST (Eastern Standard Time)</option>
                      <option>PST (Pacific Standard Time)</option>
                      <option>GMT (Greenwich Mean Time)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">Default Language</label>
                    <select className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-[#4A90E2] focus:outline-none transition-colors">
                      <option>English (US)</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>German</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
                <h3 className="text-lg mb-4">Appearance</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#4A90E2]/10 flex items-center justify-center">
                        <Moon className="w-5 h-5 text-[#4A90E2]" />
                      </div>
                      <div>
                        <p className="text-sm">Dark Mode</p>
                        <p className="text-xs text-white/50">Currently enabled</p>
                      </div>
                    </div>
                    <button className="w-12 h-6 rounded-full bg-gradient-to-r from-[#4A90E2] to-[#A26BFF] relative">
                      <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white"></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#14F1F1]/10 flex items-center justify-center">
                        <Palette className="w-5 h-5 text-[#14F1F1]" />
                      </div>
                      <div>
                        <p className="text-sm">Accent Color</p>
                        <p className="text-xs text-white/50">Customize theme colors</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="w-8 h-8 rounded-full bg-[#4A90E2] ring-2 ring-white/20"></button>
                      <button className="w-8 h-8 rounded-full bg-[#14F1F1]"></button>
                      <button className="w-8 h-8 rounded-full bg-[#A26BFF]"></button>
                      <button className="w-8 h-8 rounded-full bg-[#FF6B9D]"></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* API Keys */}
          {activeTab === 'api' && (
            <div className="space-y-6">
              <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl">API Keys</h2>
                  <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#4A90E2] to-[#A26BFF] hover:shadow-lg transition-all">
                    Generate New Key
                  </button>
                </div>

                <div className="space-y-4">
                  {['Production Key', 'Development Key', 'Testing Key'].map((keyName, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="text-sm mb-1">{keyName}</p>
                          <p className="text-xs text-white/50">Created Nov {20 - idx}, 2024</p>
                        </div>
                        <button className="px-3 py-1.5 rounded-xl bg-[#FF6B9D]/10 text-[#FF6B9D] hover:bg-[#FF6B9D]/20 transition-colors text-sm">
                          Revoke
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 px-3 py-2 rounded-xl bg-black/30 text-sm text-white/70 font-mono">
                          sk_live_••••••••••••••••••••{Math.random().toString(36).substring(7)}
                        </code>
                        <button className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-sm">
                          Copy
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
                <h3 className="text-lg mb-4">Model Provider Keys</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-white/60 mb-2">OpenAI API Key</label>
                    <input
                      type="password"
                      defaultValue="sk-proj-••••••••••••••••••••"
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-[#4A90E2] focus:outline-none transition-colors font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">Anthropic API Key</label>
                    <input
                      type="password"
                      defaultValue="sk-ant-••••••••••••••••••••"
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-[#4A90E2] focus:outline-none transition-colors font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeTab === 'notifications' && (
            <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
              <h2 className="text-xl mb-6">Notification Preferences</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg mb-4">Channels</h3>
                  <div className="space-y-4">
                    {[
                      { key: 'email', label: 'Email Notifications', icon: Mail, desc: 'Receive notifications via email' },
                      { key: 'slack', label: 'Slack Integration', icon: Bell, desc: 'Send alerts to Slack workspace' },
                    ].map((channel) => {
                      const Icon = channel.icon;
                      return (
                        <div key={channel.key} className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#4A90E2]/10 flex items-center justify-center">
                              <Icon className="w-5 h-5 text-[#4A90E2]" />
                            </div>
                            <div>
                              <p className="text-sm">{channel.label}</p>
                              <p className="text-xs text-white/50">{channel.desc}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => setNotifications({ ...notifications, [channel.key]: !notifications[channel.key as keyof typeof notifications] })}
                            className={`w-12 h-6 rounded-full relative transition-all ${
                              notifications[channel.key as keyof typeof notifications]
                                ? 'bg-gradient-to-r from-[#4A90E2] to-[#A26BFF]'
                                : 'bg-white/10'
                            }`}
                          >
                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                              notifications[channel.key as keyof typeof notifications] ? 'right-1' : 'left-1'
                            }`}></div>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg mb-4">Alert Types</h3>
                  <div className="space-y-4">
                    {[
                      { key: 'errors', label: 'Error Alerts', desc: 'Agent failures and critical errors' },
                      { key: 'warnings', label: 'Warning Alerts', desc: 'Performance degradation and warnings' },
                      { key: 'success', label: 'Success Notifications', desc: 'Completed tasks and milestones' },
                    ].map((alert) => (
                      <div key={alert.key} className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                        <div>
                          <p className="text-sm">{alert.label}</p>
                          <p className="text-xs text-white/50">{alert.desc}</p>
                        </div>
                        <button
                          onClick={() => setNotifications({ ...notifications, [alert.key]: !notifications[alert.key as keyof typeof notifications] })}
                          className={`w-12 h-6 rounded-full relative transition-all ${
                            notifications[alert.key as keyof typeof notifications]
                              ? 'bg-gradient-to-r from-[#4A90E2] to-[#A26BFF]'
                              : 'bg-white/10'
                          }`}
                        >
                          <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                            notifications[alert.key as keyof typeof notifications] ? 'right-1' : 'left-1'
                          }`}></div>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Security */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
                <h2 className="text-xl mb-6">Security Settings</h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Two-Factor Authentication</label>
                    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                      <div>
                        <p className="text-sm mb-1">2FA Status</p>
                        <p className="text-xs text-white/50">Add an extra layer of security</p>
                      </div>
                      <button className="px-4 py-2 rounded-xl bg-[#14F1F1]/10 text-[#14F1F1] hover:bg-[#14F1F1]/20 transition-colors">
                        Enable 2FA
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">Session Timeout</label>
                    <select className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-[#4A90E2] focus:outline-none transition-colors">
                      <option>30 minutes</option>
                      <option>1 hour</option>
                      <option>4 hours</option>
                      <option>Never</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">IP Whitelist</label>
                    <textarea
                      rows={4}
                      placeholder="Enter IP addresses (one per line)"
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-[#4A90E2] focus:outline-none transition-colors resize-none font-mono text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
                <h3 className="text-lg mb-4">Active Sessions</h3>
                <div className="space-y-3">
                  {[
                    { device: 'Chrome on MacBook Pro', location: 'San Francisco, US', active: true },
                    { device: 'Safari on iPhone 15', location: 'New York, US', active: false },
                  ].map((session, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                      <div>
                        <p className="text-sm mb-1">{session.device}</p>
                        <p className="text-xs text-white/50">{session.location}</p>
                      </div>
                      {session.active ? (
                        <span className="px-3 py-1 rounded-full bg-[#14F1F1]/10 text-[#14F1F1] text-xs">
                          Active Now
                        </span>
                      ) : (
                        <button className="px-3 py-1 rounded-full bg-[#FF6B9D]/10 text-[#FF6B9D] hover:bg-[#FF6B9D]/20 text-xs">
                          Revoke
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Team */}
          {activeTab === 'team' && (
            <div className="space-y-6">
              <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl">Team Members</h2>
                  <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#4A90E2] to-[#A26BFF] hover:shadow-lg transition-all">
                    Invite Member
                  </button>
                </div>

                <div className="space-y-3">
                  {[
                    { name: 'Sarah Johnson', email: 'sarah@99x.io', role: 'Owner', avatar: 'SJ' },
                    { name: 'Mike Chen', email: 'mike@99x.io', role: 'Admin', avatar: 'MC' },
                    { name: 'Emily Rodriguez', email: 'emily@99x.io', role: 'Developer', avatar: 'ER' },
                    { name: 'David Kim', email: 'david@99x.io', role: 'Developer', avatar: 'DK' },
                  ].map((member, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A90E2] to-[#A26BFF] flex items-center justify-center">
                          <span className="text-sm">{member.avatar}</span>
                        </div>
                        <div>
                          <p className="text-sm">{member.name}</p>
                          <p className="text-xs text-white/50">{member.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 rounded-xl bg-white/5 text-sm">{member.role}</span>
                        {member.role !== 'Owner' && (
                          <button className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center">
                            ⋯
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Advanced */}
          {activeTab === 'advanced' && (
            <div className="space-y-6">
              <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
                <h2 className="text-xl mb-6">Advanced Settings</h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Data Retention Period</label>
                    <select className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-[#4A90E2] focus:outline-none transition-colors">
                      <option>7 days</option>
                      <option>30 days</option>
                      <option>90 days</option>
                      <option>1 year</option>
                      <option>Forever</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">Webhook URL</label>
                    <input
                      type="text"
                      placeholder="https://your-domain.com/webhook"
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-[#4A90E2] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">Custom Domain</label>
                    <input
                      type="text"
                      placeholder="studio.yourdomain.com"
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-[#4A90E2] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
                <h3 className="text-lg mb-4 text-[#FF6B9D]">Danger Zone</h3>
                
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl border border-[#FF6B9D]/20 bg-[#FF6B9D]/5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm mb-1">Export All Data</p>
                        <p className="text-xs text-white/50">Download a complete backup of your data</p>
                      </div>
                      <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-sm">
                        Export
                      </button>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl border border-[#FF6B9D]/20 bg-[#FF6B9D]/5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm mb-1 text-[#FF6B9D]">Delete Workspace</p>
                        <p className="text-xs text-white/50">Permanently delete this workspace and all data</p>
                      </div>
                      <button className="px-4 py-2 rounded-xl bg-[#FF6B9D]/10 text-[#FF6B9D] hover:bg-[#FF6B9D]/20 transition-colors text-sm">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="flex justify-end">
            <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#4A90E2] to-[#A26BFF] hover:shadow-lg hover:shadow-[#4A90E2]/30 transition-all flex items-center gap-2">
              <Save className="w-5 h-5" />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
