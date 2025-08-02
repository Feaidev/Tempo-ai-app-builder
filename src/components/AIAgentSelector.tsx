import React, { useState } from 'react';
import { Bot, Code, Palette, Rocket, Terminal, Sparkles, Zap, GitBranch } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface Agent {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  capabilities: string[];
  status: 'active' | 'idle' | 'busy';
}

interface AIAgentSelectorProps {
  selectedAgent: string;
  onAgentChange: (agentId: string) => void;
}

const agents: Agent[] = [
  {
    id: 'lovable',
    name: 'Lovable AI',
    description: 'AI-powered code generation and optimization',
    icon: <Sparkles className="w-5 h-5" />,
    color: 'bg-purple-500',
    capabilities: ['Code Generation', 'Debugging', 'Optimization', 'Refactoring'],
    status: 'active'
  },
  {
    id: 'bolt',
    name: 'Bolt Builder',
    description: 'Rapid prototyping and deployment',
    icon: <Zap className="w-5 h-5" />,
    color: 'bg-yellow-500',
    capabilities: ['Quick Deploy', 'Templates', 'Components', 'Hosting'],
    status: 'active'
  },
  {
    id: 'tempo',
    name: 'Tempo Designer',
    description: 'Visual development and collaboration',
    icon: <Palette className="w-5 h-5" />,
    color: 'bg-blue-500',
    capabilities: ['Visual Design', 'Drag & Drop', 'Collaboration', 'Storyboards'],
    status: 'active'
  },
  {
    id: 'replit',
    name: 'Replit IDE',
    description: 'Cloud-based development environment',
    icon: <Terminal className="w-5 h-5" />,
    color: 'bg-green-500',
    capabilities: ['Multi-language', 'Terminal', 'Packages', 'Git Integration'],
    status: 'active'
  },
  {
    id: 'unified',
    name: 'Unified Agent',
    description: 'All capabilities combined',
    icon: <Bot className="w-5 h-5" />,
    color: 'bg-gradient-to-r from-purple-500 to-blue-500',
    capabilities: ['All Features', 'Smart Routing', 'Context Aware', 'Multi-modal'],
    status: 'active'
  }
];

export default function AIAgentSelector({ selectedAgent, onAgentChange }: AIAgentSelectorProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const selectedAgentData = agents.find(agent => agent.id === selectedAgent) || agents[4];

  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900">AI Agent Hub</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Collapse' : 'Expand'}
        </Button>
      </div>

      {/* Current Agent Display */}
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-lg ${selectedAgentData.color} text-white`}>
          {selectedAgentData.icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h4 className="font-medium text-gray-900">{selectedAgentData.name}</h4>
            <Badge variant={selectedAgentData.status === 'active' ? 'default' : 'secondary'}>
              {selectedAgentData.status}
            </Badge>
          </div>
          <p className="text-sm text-gray-600">{selectedAgentData.description}</p>
        </div>
      </div>

      {/* Agent Grid */}
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {agents.map((agent) => (
            <Card
              key={agent.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                selectedAgent === agent.id ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => onAgentChange(agent.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${agent.color} text-white flex-shrink-0`}>
                    {agent.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h5 className="font-medium text-gray-900 truncate">{agent.name}</h5>
                      <Badge 
                        variant={agent.status === 'active' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {agent.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-2 line-clamp-2">{agent.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {agent.capabilities.slice(0, 2).map((capability) => (
                        <Badge key={capability} variant="outline" className="text-xs">
                          {capability}
                        </Badge>
                      ))}
                      {agent.capabilities.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{agent.capabilities.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Quick Actions */}
      <div className="flex gap-2 mt-4 overflow-x-auto">
        <Button size="sm" variant="outline" className="flex-shrink-0">
          <Code className="w-4 h-4 mr-1" />
          Generate Code
        </Button>
        <Button size="sm" variant="outline" className="flex-shrink-0">
          <Rocket className="w-4 h-4 mr-1" />
          Deploy
        </Button>
        <Button size="sm" variant="outline" className="flex-shrink-0">
          <GitBranch className="w-4 h-4 mr-1" />
          Version Control
        </Button>
        <Button size="sm" variant="outline" className="flex-shrink-0">
          <Palette className="w-4 h-4 mr-1" />
          Design
        </Button>
      </div>
    </div>
  );
}