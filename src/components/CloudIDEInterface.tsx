import React, { useState, useCallback } from 'react';
import { 
  Terminal, 
  Play, 
  Square, 
  RotateCcw, 
  Download, 
  Upload,
  FolderOpen,
  Save,
  GitBranch,
  Settings,
  Package,
  Database,
  Globe
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { useToast } from './ui/use-toast';

interface CloudIDEInterfaceProps {
  onSave?: (code: string) => void;
  onRun?: (code: string) => void;
}

interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  content?: string;
  children?: FileItem[];
}

interface TerminalLine {
  id: string;
  content: string;
  type: 'input' | 'output' | 'error';
  timestamp: Date;
}

const CloudIDEInterface: React.FC<CloudIDEInterfaceProps> = ({
  onSave = () => {},
  onRun = () => {}
}) => {
  const [activeFile, setActiveFile] = useState<string>('app.tsx');
  const [isRunning, setIsRunning] = useState(false);
  const [terminalLines, setTerminalLines] = useState<TerminalLine[]>([
    {
      id: '1',
      content: 'Welcome to Replit Cloud IDE',
      type: 'output',
      timestamp: new Date()
    },
    {
      id: '2', 
      content: 'Environment ready. Type commands or run your code.',
      type: 'output',
      timestamp: new Date()
    }
  ]);
  const [terminalInput, setTerminalInput] = useState('');
  
  const { toast } = useToast();

  const [fileSystem] = useState<FileItem[]>([
    {
      id: 'src',
      name: 'src',
      type: 'folder',
      children: [
        {
          id: 'app.tsx',
          name: 'app.tsx',
          type: 'file',
          content: `import React, { useState } from 'react';
import { Button } from './components/ui/button';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Unified AI Agent
      </h1>
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <p className="text-xl mb-4">Count: {count}</p>
        <div className="flex gap-4">
          <Button onClick={() => setCount(count + 1)}>
            Increment
          </Button>
          <Button 
            variant="outline" 
            onClick={() => setCount(count - 1)}
          >
            Decrement
          </Button>
          <Button 
            variant="destructive" 
            onClick={() => setCount(0)}
          >
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}

export default App;`
        },
        {
          id: 'index.tsx',
          name: 'index.tsx',
          type: 'file',
          content: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`
        }
      ]
    },
    {
      id: 'package.json',
      name: 'package.json',
      type: 'file',
      content: `{
  "name": "unified-ai-agent",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "vite": "^4.4.0",
    "typescript": "^5.0.0"
  }
}`
    },
    {
      id: 'README.md',
      name: 'README.md',
      type: 'file',
      content: `# Unified AI Agent

A comprehensive AI development platform combining:
- Lovable.dev - AI-powered code generation
- Bolt.new - Rapid deployment
- Tempo.new - Visual development
- Replit.com - Cloud IDE

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

## Features

- Multi-agent AI capabilities
- Real-time collaboration
- Visual design tools
- One-click deployment
- Cloud-based development environment
`
    }
  ]);

  const [codeContent, setCodeContent] = useState<Record<string, string>>({
    'app.tsx': fileSystem[0].children?.[0]?.content || '',
    'index.tsx': fileSystem[0].children?.[1]?.content || '',
    'package.json': fileSystem[1].content || '',
    'README.md': fileSystem[2].content || ''
  });

  const handleRunCode = useCallback(async () => {
    setIsRunning(true);
    
    const newLine: TerminalLine = {
      id: Date.now().toString(),
      content: '$ npm run dev',
      type: 'input',
      timestamp: new Date()
    };
    
    setTerminalLines(prev => [...prev, newLine]);
    
    try {
      // Simulate build process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const outputLines: TerminalLine[] = [
        {
          id: (Date.now() + 1).toString(),
          content: '> unified-ai-agent@1.0.0 dev',
          type: 'output',
          timestamp: new Date()
        },
        {
          id: (Date.now() + 2).toString(),
          content: '> vite',
          type: 'output',
          timestamp: new Date()
        },
        {
          id: (Date.now() + 3).toString(),
          content: '✓ Server started at http://localhost:3000',
          type: 'output',
          timestamp: new Date()
        },
        {
          id: (Date.now() + 4).toString(),
          content: '✓ Hot reload enabled',
          type: 'output',
          timestamp: new Date()
        }
      ];
      
      setTerminalLines(prev => [...prev, ...outputLines]);
      onRun(codeContent[activeFile] || '');
      
      toast({
        title: "Code executed",
        description: "Your application is now running",
      });
    } catch (error) {
      const errorLine: TerminalLine = {
        id: (Date.now() + 5).toString(),
        content: 'Error: Build failed',
        type: 'error',
        timestamp: new Date()
      };
      
      setTerminalLines(prev => [...prev, errorLine]);
      
      toast({
        title: "Execution failed",
        description: "There was an error running your code",
        variant: "destructive",
      });
    } finally {
      setIsRunning(false);
    }
  }, [activeFile, codeContent, onRun, toast]);

  const handleTerminalCommand = useCallback((command: string) => {
    const inputLine: TerminalLine = {
      id: Date.now().toString(),
      content: `$ ${command}`,
      type: 'input',
      timestamp: new Date()
    };
    
    setTerminalLines(prev => [...prev, inputLine]);
    
    // Simulate command execution
    setTimeout(() => {
      let output = '';
      
      switch (command.toLowerCase()) {
        case 'ls':
          output = 'src/  package.json  README.md  node_modules/';
          break;
        case 'pwd':
          output = '/home/user/unified-ai-agent';
          break;
        case 'npm install':
          output = 'Dependencies installed successfully';
          break;
        case 'git status':
          output = 'On branch main\nnothing to commit, working tree clean';
          break;
        default:
          output = `Command '${command}' not found`;
      }
      
      const outputLine: TerminalLine = {
        id: (Date.now() + 1).toString(),
        content: output,
        type: 'output',
        timestamp: new Date()
      };
      
      setTerminalLines(prev => [...prev, outputLine]);
    }, 500);
    
    setTerminalInput('');
  }, []);

  const handleSaveFile = useCallback(() => {
    onSave(codeContent[activeFile] || '');
    toast({
      title: "File saved",
      description: `${activeFile} has been saved successfully`,
    });
  }, [activeFile, codeContent, onSave, toast]);

  const renderFileTree = (items: FileItem[], level = 0) => {
    return items.map(item => (
      <div key={item.id} style={{ marginLeft: level * 16 }}>
        <div
          className={`flex items-center gap-2 px-2 py-1 text-sm cursor-pointer hover:bg-gray-100 rounded ${
            activeFile === item.id ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
          }`}
          onClick={() => item.type === 'file' && setActiveFile(item.id)}
        >
          {item.type === 'folder' ? (
            <FolderOpen className="w-4 h-4 text-blue-500" />
          ) : (
            <div className="w-4 h-4 bg-gray-400 rounded-sm" />
          )}
          <span>{item.name}</span>
        </div>
        {item.children && renderFileTree(item.children, level + 1)}
      </div>
    ));
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Cloud IDE</h2>
              <p className="text-sm text-gray-600">Full-featured development environment</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={handleSaveFile}>
              <Save className="w-4 h-4 mr-1" />
              Save
            </Button>
            <Button 
              size="sm" 
              onClick={handleRunCode}
              disabled={isRunning}
            >
              {isRunning ? (
                <Square className="w-4 h-4 mr-1" />
              ) : (
                <Play className="w-4 h-4 mr-1" />
              )}
              {isRunning ? 'Stop' : 'Run'}
            </Button>
            <Button size="sm" variant="outline">
              <GitBranch className="w-4 h-4 mr-1" />
              Git
            </Button>
            <Button size="sm" variant="outline">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Status Bar */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Online
            </Badge>
            <span className="text-gray-600">Node.js v18.17.0</span>
            <span className="text-gray-600">TypeScript v5.0.0</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">UTF-8</span>
            <span className="text-gray-600">Ln 1, Col 1</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* File Explorer */}
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-3 border-b border-gray-200">
            <h3 className="font-medium text-gray-900 mb-2">Explorer</h3>
            <div className="flex gap-1">
              <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                <Upload className="w-3 h-3" />
              </Button>
              <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                <Download className="w-3 h-3" />
              </Button>
              <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                <RotateCcw className="w-3 h-3" />
              </Button>
            </div>
          </div>
          <div className="flex-1 p-2 overflow-auto">
            {renderFileTree(fileSystem)}
          </div>
        </div>

        {/* Editor and Terminal */}
        <div className="flex-1 flex flex-col">
          {/* Code Editor */}
          <div className="flex-1 bg-white border-b border-gray-200">
            <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-900">{activeFile}</span>
                <Badge variant="outline" className="text-xs">TypeScript</Badge>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                  <Package className="w-3 h-3" />
                </Button>
                <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                  <Database className="w-3 h-3" />
                </Button>
                <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                  <Globe className="w-3 h-3" />
                </Button>
              </div>
            </div>
            
            <div className="h-full bg-gray-900 text-gray-100 p-4 overflow-auto font-mono text-sm">
              <textarea
                value={codeContent[activeFile] || ''}
                onChange={(e) => setCodeContent(prev => ({
                  ...prev,
                  [activeFile]: e.target.value
                }))}
                className="w-full h-full bg-transparent border-none outline-none resize-none text-gray-100"
                style={{ minHeight: '400px' }}
                spellCheck={false}
              />
            </div>
          </div>

          {/* Terminal */}
          <div className="h-64 bg-black text-green-400 flex flex-col">
            <div className="flex items-center justify-between px-4 py-2 border-b border-gray-700">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                <span className="text-sm font-medium">Terminal</span>
              </div>
              <div className="flex items-center gap-1">
                <Button size="sm" variant="ghost" className="h-6 w-6 p-0 text-gray-400 hover:text-white">
                  <RotateCcw className="w-3 h-3" />
                </Button>
              </div>
            </div>
            
            <div className="flex-1 p-4 overflow-auto font-mono text-sm">
              {terminalLines.map(line => (
                <div 
                  key={line.id} 
                  className={`mb-1 ${
                    line.type === 'error' ? 'text-red-400' : 
                    line.type === 'input' ? 'text-yellow-400' : 
                    'text-green-400'
                  }`}
                >
                  {line.content}
                </div>
              ))}
              
              <div className="flex items-center">
                <span className="text-blue-400 mr-2">$</span>
                <Input
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleTerminalCommand(terminalInput);
                    }
                  }}
                  className="bg-transparent border-none outline-none text-green-400 p-0 h-auto"
                  placeholder="Type a command..."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CloudIDEInterface;