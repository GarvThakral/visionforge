import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopNav from '../components/layout/TopNav';
import { 
  User, Users, CreditCard, Key, Link as LinkIcon, Shield,
  Mail, Bell, Trash2, Plus, Copy
} from 'lucide-react';

interface SettingsProps {
  onNavigate: (page: any) => void;
  onLogout: () => void;
}

export default function Settings({ onNavigate, onLogout }: SettingsProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<'account' | 'workspace' | 'billing' | 'api-keys' | 'team' | 'integrations'>('account');

  const tabs = [
    { id: 'account' as const, icon: User, label: 'Account' },
    { id: 'workspace' as const, icon: Users, label: 'Workspace' },
    { id: 'billing' as const, icon: CreditCard, label: 'Billing' },
    { id: 'api-keys' as const, icon: Key, label: 'API Keys' },
    { id: 'team' as const, icon: Users, label: 'Team' },
    { id: 'integrations' as const, icon: LinkIcon, label: 'Integrations' }
  ];

  const apiKeys = [
    { id: 1, name: 'Production API', key: 'vf_prod_••••••••••••5a7f', created: '2024-01-15', lastUsed: '2 hours ago' },
    { id: 2, name: 'Development', key: 'vf_dev_••••••••••••2b3c', created: '2024-01-20', lastUsed: '5 days ago' },
    { id: 3, name: 'Mobile App', key: 'vf_mobile_••••••••••••9d1e', created: '2024-02-01', lastUsed: 'Never' }
  ];

  const teamMembers = [
    { id: 1, name: 'Sarah Chen', email: 'sarah@company.com', role: 'Admin', status: 'Active', avatar: '👩‍💻' },
    { id: 2, name: 'Michael Roberts', email: 'michael@company.com', role: 'Member', status: 'Active', avatar: '👨‍⚕️' },
    { id: 3, name: 'Emily Zhang', email: 'emily@company.com', role: 'Member', status: 'Active', avatar: '👩‍🔬' },
    { id: 4, name: 'David Kim', email: 'david@company.com', role: 'Member', status: 'Pending', avatar: '👨‍💼' }
  ];

  const integrations = [
    { id: 'aws', name: 'Amazon Web Services', description: 'Deploy models to AWS infrastructure', icon: '☁️', connected: true },
    { id: 'azure', name: 'Microsoft Azure', description: 'Azure cloud integration', icon: '🔷', connected: true },
    { id: 'gcp', name: 'Google Cloud Platform', description: 'GCP services and storage', icon: '🔴', connected: false },
    { id: 'github', name: 'GitHub', description: 'Version control integration', icon: '🐙', connected: true },
    { id: 'slack', name: 'Slack', description: 'Team notifications and updates', icon: '💬', connected: false },
    { id: 'docker', name: 'Docker Hub', description: 'Container registry', icon: '🐳', connected: false }
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        currentPage="settings" 
        onNavigate={onNavigate} 
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav onLogout={onLogout} />
        
        <main className="flex-1 overflow-hidden bg-gray-950 flex">
          {/* Left Menu */}
          <div className="w-64 bg-gray-900 border-r border-gray-800">
            <div className="p-4 border-b border-gray-800">
              <h2 className="text-xl text-white">Settings</h2>
            </div>
            <nav className="p-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    <Icon size={20} />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'account' && (
              <div className="max-w-3xl">
                <h1 className="text-3xl text-white mb-6">Account Settings</h1>
                
                <div className="space-y-6">
                  {/* Profile */}
                  <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                    <h3 className="text-white mb-4">Profile Information</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-20 h-20 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-full flex items-center justify-center text-3xl">
                          👤
                        </div>
                        <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors">
                          Change Avatar
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-gray-300 mb-2">First Name</label>
                          <input
                            type="text"
                            defaultValue="John"
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-300 mb-2">Last Name</label>
                          <input
                            type="text"
                            defaultValue="Doe"
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-gray-300 mb-2">Email</label>
                        <input
                          type="email"
                          defaultValue="john.doe@company.com"
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Security */}
                  <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                    <h3 className="text-white mb-4">Security</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-gray-300 mb-2">Current Password</label>
                        <input
                          type="password"
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-300 mb-2">New Password</label>
                        <input
                          type="password"
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-300 mb-2">Confirm New Password</label>
                        <input
                          type="password"
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                        <div>
                          <div className="text-white mb-1">Two-Factor Authentication</div>
                          <div className="text-gray-400 text-sm">Add an extra layer of security</div>
                        </div>
                        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                          Enable
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3">
                    <button className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors">
                      Cancel
                    </button>
                    <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'billing' && (
              <div className="max-w-3xl">
                <h1 className="text-3xl text-white mb-6">Billing & Usage</h1>
                
                <div className="space-y-6">
                  {/* Current Plan */}
                  <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-white mb-1">Current Plan</h3>
                        <p className="text-gray-400">Professional Plan - $49/month</p>
                      </div>
                      <button 
                        onClick={() => onNavigate('pricing')}
                        className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors"
                      >
                        Change Plan
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mt-6">
                      <div className="p-4 bg-gray-800/50 rounded-lg">
                        <div className="text-gray-400 text-sm mb-1">Projects</div>
                        <div className="text-white text-2xl">12 / ∞</div>
                      </div>
                      <div className="p-4 bg-gray-800/50 rounded-lg">
                        <div className="text-gray-400 text-sm mb-1">Images</div>
                        <div className="text-white text-2xl">45K / 50K</div>
                      </div>
                      <div className="p-4 bg-gray-800/50 rounded-lg">
                        <div className="text-gray-400 text-sm mb-1">GPU Hours</div>
                        <div className="text-white text-2xl">142 / ∞</div>
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                    <h3 className="text-white mb-4">Payment Method</h3>
                    <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-8 bg-gray-700 rounded flex items-center justify-center text-xs">
                          💳
                        </div>
                        <div>
                          <div className="text-white">•••• •••• •••• 4242</div>
                          <div className="text-gray-400 text-sm">Expires 12/25</div>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors">
                        Update
                      </button>
                    </div>
                  </div>

                  {/* Invoices */}
                  <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                    <h3 className="text-white mb-4">Recent Invoices</h3>
                    <div className="space-y-3">
                      {[
                        { date: 'Feb 1, 2024', amount: '$49.00', status: 'Paid' },
                        { date: 'Jan 1, 2024', amount: '$49.00', status: 'Paid' },
                        { date: 'Dec 1, 2023', amount: '$49.00', status: 'Paid' }
                      ].map((invoice, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                          <div>
                            <div className="text-white">{invoice.date}</div>
                            <div className="text-gray-400 text-sm">{invoice.amount}</div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="px-3 py-1 bg-green-600/10 text-green-400 border border-green-600/20 rounded-full text-xs">
                              {invoice.status}
                            </span>
                            <button className="text-blue-400 hover:text-blue-300">Download</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'api-keys' && (
              <div className="max-w-3xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h1 className="text-3xl text-white mb-2">API Keys</h1>
                    <p className="text-gray-400">Manage your API keys for programmatic access</p>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2">
                    <Plus size={18} />
                    Create Key
                  </button>
                </div>

                <div className="space-y-4">
                  {apiKeys.map((apiKey) => (
                    <div key={apiKey.id} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-white mb-1">{apiKey.name}</h3>
                          <div className="flex items-center gap-2">
                            <code className="text-gray-400 font-mono text-sm">{apiKey.key}</code>
                            <button className="p-1 hover:bg-gray-800 rounded text-gray-400 hover:text-white transition-colors">
                              <Copy size={14} />
                            </button>
                          </div>
                        </div>
                        <button className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-red-400 transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <div className="flex items-center gap-6 text-sm text-gray-400">
                        <span>Created: {apiKey.created}</span>
                        <span>Last used: {apiKey.lastUsed}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'team' && (
              <div className="max-w-3xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h1 className="text-3xl text-white mb-2">Team Members</h1>
                    <p className="text-gray-400">Manage your team and permissions</p>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2">
                    <Plus size={18} />
                    Invite Member
                  </button>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-800/50">
                      <tr>
                        <th className="text-left px-6 py-3 text-gray-400">Member</th>
                        <th className="text-left px-6 py-3 text-gray-400">Role</th>
                        <th className="text-left px-6 py-3 text-gray-400">Status</th>
                        <th className="text-left px-6 py-3 text-gray-400">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {teamMembers.map((member) => (
                        <tr key={member.id} className="border-t border-gray-800">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="text-3xl">{member.avatar}</div>
                              <div>
                                <div className="text-white">{member.name}</div>
                                <div className="text-gray-400 text-sm">{member.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <select className="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded text-gray-300 text-sm">
                              <option>{member.role}</option>
                              <option>Admin</option>
                              <option>Member</option>
                              <option>Viewer</option>
                            </select>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-xs ${
                              member.status === 'Active'
                                ? 'bg-green-600/10 text-green-400 border border-green-600/20'
                                : 'bg-yellow-600/10 text-yellow-400 border border-yellow-600/20'
                            }`}>
                              {member.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <button className="text-red-400 hover:text-red-300 text-sm">
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'integrations' && (
              <div className="max-w-3xl">
                <h1 className="text-3xl text-white mb-6">Integrations</h1>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {integrations.map((integration) => (
                    <div key={integration.id} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="text-4xl">{integration.icon}</div>
                          <div>
                            <h3 className="text-white mb-1">{integration.name}</h3>
                            <p className="text-gray-400 text-sm">{integration.description}</p>
                          </div>
                        </div>
                      </div>
                      {integration.connected ? (
                        <div className="flex items-center justify-between">
                          <span className="text-green-400 text-sm flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                            Connected
                          </span>
                          <button className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg text-sm transition-colors">
                            Disconnect
                          </button>
                        </div>
                      ) : (
                        <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                          Connect
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
