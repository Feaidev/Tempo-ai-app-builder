import React, { useState, useCallback, useMemo } from 'react';
import { 
  MessageSquare, 
  Eye, 
  Settings, 
  Search,
  Menu,
  X,
  Zap,
  Code,
  Palette,
  Terminal,
  Bot
} from 'lucide-react';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { useToast } from './ui/use-toast';
import useLocalStorage from '../hooks/useLocalStorage';
import ChatInterface from './ChatInterface';
import PreviewPane from './PreviewPane';
import AIAgentSelector from './AIAgentSelector';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'component' | 'template' | 'code' | 'deployment';
  relevance: number;
}

interface UnifiedAIHubProps {
  className?: string;
}

const UnifiedAIHub: React.FC<UnifiedAIHubProps> = ({ className = '' }) => {
  const [activeMode, setActiveMode] = useLocalStorage('active-mode', 'chat');
  const [selectedAgent, setSelectedAgent] = useLocalStorage('selected-agent', 'unified');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  
  const { toast } = useToast();

  // Deep search functionality
  const performDeepSearch = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    
    try {
      // Simulate deep analysis search
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const mockResults: SearchResult[] = [
        {
          id: '1',
          title: 'React Component Generator',
          description: 'AI-powered component generation with TypeScript support',
          type: 'component',
          relevance: 0.95
        },
        {
          id: '2', 
          title: 'Next.js Deployment Template',
          description: 'Production-ready deployment configuration',
          type: 'deployment',
          relevance: 0.87
        },
        {
          id: '3',
          title: 'Tailwind UI Components',
          description: 'Pre-built responsive components library',
          type: 'template',
          relevance: 0.82
        },
        {
          id: '4',
          title: 'API Integration Code',
          description: 'RESTful API integration patterns and examples',
          type: 'code',
          relevance: 0.78
        }
      ].filter(result => 
        result.title.toLowerCase().includes(query.toLowerCase()) ||
        result.description.toLowerCase().includes(query.toLowerCase())
      );

      setSearchResults(mockResults);
      
      if (mockResults.length > 0) {
        toast({
          title: "Search completed",
          description: `Found ${mockResults.length} relevant results`,
        });
      }
    } catch (error) {
      toast({
        title: "Search failed",
        description: "Unable to perform search. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  }, [toast]);

  // Debounced search
  React.useEffect(() => {
    const timeoutId = setTimeout(() => {
      performDeepSearch(searchQuery);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, performDeepSearch]);

  const getAgentIcon = useCallback((agentId: string) => {
    switch (agentId) {
      case 'lovable': return <Zap className="w-4 h-4" />;
      case 'bolt': return <Code className="w-4 h-4" />;
      case 'tempo': return <Palette className="w-4 h-4" />;
      case 'replit': return <Terminal className="w-4 h-4" />;
      default: return <Bot className="w-4 h-4" />;
    }
  }, []);

  const getTypeColor = useCallback((type: string) => {
    switch (type) {
      case 'component': return 'bg-blue-100 text-blue-800';
      case 'template': return 'bg-green-100 text-green-800';
      case 'code': return 'bg-purple-100 text-purple-800';
      case 'deployment': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }, []);

  const memoizedSearchResults = useMemo(() => searchResults, [searchResults]);

  return (
    <div className={`flex flex-col h-screen bg-gray-50 ${className}`}>
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-semibold text-gray-900">
              Lovable AI Hub
            </h1>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mt-4 space-y-3">
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={activeMode === 'chat' ? 'default' : 'outline'}
                onClick={() => {
                  setActiveMode('chat');
                  setIsMobileMenuOpen(false);
                }}
                className="flex-1"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Chat
              </Button>
              <Button
                size="sm"
                variant={activeMode === 'preview' ? 'default' : 'outline'}
                onClick={() => {
                  setActiveMode('preview');
                  setIsMobileMenuOpen(false);
                }}
                className="flex-1"
              >
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
            </div>
            
            {/* Mobile Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Deep search analysis..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        )}
      </div>

      {/* Desktop Header */}
      <div className="hidden lg:block bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  Lovable AI Agent Hub
                </h1>
                <p className="text-sm text-gray-600">
                  Unified AI development platform
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Search Bar */}
            <div className="relative w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Deep search analysis..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
              {isSearching && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                </div>
              )}
            </div>

            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Mode Selector */}
        <Tabs value={activeMode} onValueChange={setActiveMode}>
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="chat" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Chat Mode
            </TabsTrigger>
            <TabsTrigger value="preview" className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Preview Mode
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Search Results */}
      {memoizedSearchResults.length > 0 && (
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="text-sm font-medium text-gray-900 mb-3">
            Search Results ({memoizedSearchResults.length})
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {memoizedSearchResults.map((result) => (
              <Card key={result.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-3">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-sm text-gray-900 line-clamp-1">
                      {result.title}
                    </h4>
                    <Badge className={`text-xs ${getTypeColor(result.type)}`}>
                      {result.type}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 line-clamp-2 mb-2">
                    {result.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-500">
                      {Math.round(result.relevance * 100)}% match
                    </div>
                    <Button size="sm" variant="ghost" className="h-6 px-2 text-xs">
                      Use
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeMode} onValueChange={setActiveMode} className="h-full">
          {/* Chat Mode */}
          <TabsContent value="chat" className="h-full m-0 p-0">
            <div className="h-full flex flex-col lg:flex-row">
              {/* Agent Selector - Hidden on mobile, shown on desktop */}
              <div className="hidden lg:block w-80 border-r border-gray-200 bg-white">
                <AIAgentSelector
                  selectedAgent={selectedAgent}
                  onAgentChange={setSelectedAgent}
                />
              </div>

              {/* Chat Interface */}
              <div className="flex-1">
                <ChatInterface
                  onSwitchToPreview={() => setActiveMode('preview')}
                  capabilities={[
                    'Development',
                    'Code Generation', 
                    'Visual Design',
                    'Project Planning',
                    'Deployment',
                    'Cloud IDE'
                  ]}
                />
              </div>
            </div>
          </TabsContent>

          {/* Preview Mode */}
          <TabsContent value="preview" className="h-full m-0 p-0">
            <div className="h-full">
              <PreviewPane />
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden bg-white border-t border-gray-200 p-2">
        <div className="flex justify-around">
          <Button
            variant={activeMode === 'chat' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveMode('chat')}
            className="flex-1 mx-1"
          >
            <MessageSquare className="w-4 h-4 mr-1" />
            Chat
          </Button>
          <Button
            variant={activeMode === 'preview' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveMode('preview')}
            className="flex-1 mx-1"
          >
            <Eye className="w-4 h-4 mr-1" />
            Preview
          </Button>
        </div>
      </div>

      {/* Current Agent Indicator */}
      <div className="fixed bottom-4 right-4 lg:bottom-6 lg:right-6">
        <Card className="shadow-lg">
          <CardContent className="p-3">
            <div className="flex items-center gap-2">
              {getAgentIcon(selectedAgent)}
              <div className="text-sm">
                <div className="font-medium text-gray-900">
                  {selectedAgent === 'unified' ? 'Unified Agent' : 
                   selectedAgent === 'lovable' ? 'Lovable AI' :
                   selectedAgent === 'bolt' ? 'Bolt Builder' :
                   selectedAgent === 'tempo' ? 'Tempo Designer' :
                   selectedAgent === 'replit' ? 'Replit IDE' : 'AI Agent'}
                </div>
                <div className="text-xs text-gray-600">Active</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UnifiedAIHub;