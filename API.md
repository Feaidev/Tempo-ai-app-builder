# API Documentation - Unified AI Agent Platform

## Overview

The Unified AI Agent Platform provides a comprehensive API for integrating multiple AI development capabilities into a single mobile-first interface. This document outlines the core APIs, integration patterns, and usage examples.

## Core API Structure

### Agent Management API

#### Switch Agent Capability
```typescript
interface AgentSwitchRequest {
  capability: AgentCapability;
  preserveContext?: boolean;
  metadata?: Record<string, any>;
}

type AgentCapability = 
  | "Development" 
  | "Project Planning" 
  | "Code Generation" 
  | "Deployment" 
  | "Visual Design" 
  | "AI Assistant";

// Usage
const switchAgent = async (request: AgentSwitchRequest) => {
  const response = await agentManager.switch(request);
  return response;
};
```

#### Get Agent Status
```typescript
interface AgentStatus {
  currentAgent: AgentCapability;
  availableAgents: AgentCapability[];
  contextPreserved: boolean;
  lastSwitchTime: Date;
  performance: {
    responseTime: number;
    accuracy: number;
    userSatisfaction: number;
  };
}

const getAgentStatus = (): AgentStatus => {
  return agentManager.getStatus();
};
```

### Message Processing API

#### Send Message
```typescript
interface MessageRequest {
  content: string;
  type: "text" | "code" | "file" | "voice";
  agent?: AgentCapability;
  attachments?: Attachment[];
  context?: ConversationContext;
}

interface MessageResponse {
  id: string;
  content: string;
  type: "text" | "code" | "component" | "deployment";
  agent: AgentCapability;
  timestamp: Date;
  metadata?: {
    codeLanguage?: string;
    executionTime?: number;
    confidence?: number;
  };
}

// Usage
const sendMessage = async (request: MessageRequest): Promise<MessageResponse> => {
  return await messageProcessor.send(request);
};
```

#### Message History
```typescript
interface ConversationHistory {
  messages: MessageResponse[];
  totalCount: number;
  filters: {
    agent?: AgentCapability;
    type?: string;
    dateRange?: [Date, Date];
  };
}

const getMessageHistory = (filters?: any): ConversationHistory => {
  return messageProcessor.getHistory(filters);
};
```

### Code Generation API

#### Generate Code
```typescript
interface CodeGenerationRequest {
  prompt: string;
  language: string;
  framework?: string;
  complexity: "simple" | "balanced" | "detailed" | "expert";
  context?: {
    existingCode?: string;
    dependencies?: string[];
    requirements?: string[];
  };
}

interface CodeGenerationResponse {
  code: string;
  language: string;
  explanation: string;
  suggestions: string[];
  quality: {
    score: number;
    metrics: {
      readability: number;
      performance: number;
      security: number;
      maintainability: number;
    };
  };
}

// Usage
const generateCode = async (request: CodeGenerationRequest): Promise<CodeGenerationResponse> => {
  return await codeGenerator.generate(request);
};
```

#### Code Analysis
```typescript
interface CodeAnalysisRequest {
  code: string;
  language: string;
  analysisType: "quality" | "security" | "performance" | "all";
}

interface CodeAnalysisResponse {
  issues: Array<{
    type: "error" | "warning" | "suggestion";
    message: string;
    line?: number;
    severity: "low" | "medium" | "high";
    fix?: string;
  }>;
  metrics: {
    complexity: number;
    maintainability: number;
    testCoverage?: number;
  };
  suggestions: string[];
}

const analyzeCode = async (request: CodeAnalysisRequest): Promise<CodeAnalysisResponse> => {
  return await codeAnalyzer.analyze(request);
};
```

### Deployment API

#### Deploy Project
```typescript
interface DeploymentRequest {
  projectId: string;
  target: "vercel" | "netlify" | "aws" | "firebase";
  config?: {
    buildCommand?: string;
    outputDirectory?: string;
    environmentVariables?: Record<string, string>;
  };
}

interface DeploymentResponse {
  deploymentId: string;
  url: string;
  status: "pending" | "building" | "success" | "failed";
  logs: string[];
  metrics: {
    buildTime: number;
    bundleSize: number;
    performanceScore: number;
  };
}

// Usage
const deployProject = async (request: DeploymentRequest): Promise<DeploymentResponse> => {
  return await deploymentManager.deploy(request);
};
```

#### Get Deployment Status
```typescript
const getDeploymentStatus = async (deploymentId: string): Promise<DeploymentResponse> => {
  return await deploymentManager.getStatus(deploymentId);
};
```

### Visual Development API

#### Create Component
```typescript
interface ComponentCreationRequest {
  name: string;
  type: "functional" | "class" | "hook";
  props?: Array<{
    name: string;
    type: string;
    required: boolean;
    defaultValue?: any;
  }>;
  styling?: {
    framework: "tailwind" | "styled-components" | "css-modules";
    theme?: string;
  };
  template?: string;
}

interface ComponentCreationResponse {
  code: string;
  files: Array<{
    path: string;
    content: string;
  }>;
  dependencies: string[];
  documentation: string;
}

const createComponent = async (request: ComponentCreationRequest): Promise<ComponentCreationResponse> => {
  return await visualDeveloper.createComponent(request);
};
```

### Template Management API

#### Apply Template
```typescript
interface TemplateApplication {
  templateId: string;
  customization?: {
    name?: string;
    description?: string;
    features?: string[];
    styling?: any;
  };
}

interface TemplateResult {
  files: Array<{
    path: string;
    content: string;
  }>;
  dependencies: string[];
  scripts: Record<string, string>;
  documentation: string;
  nextSteps: string[];
}

const applyTemplate = async (request: TemplateApplication): Promise<TemplateResult> => {
  return await templateManager.apply(request);
};
```

### Collaboration API

#### Start Collaboration Session
```typescript
interface CollaborationSession {
  sessionId: string;
  participants: Array<{
    id: string;
    name: string;
    role: "owner" | "editor" | "viewer";
    status: "active" | "idle" | "offline";
  }>;
  permissions: {
    canEdit: boolean;
    canDeploy: boolean;
    canInvite: boolean;
  };
}

const startCollaboration = async (projectId: string): Promise<CollaborationSession> => {
  return await collaborationManager.start(projectId);
};
```

#### Real-time Updates
```typescript
interface RealtimeUpdate {
  type: "code_change" | "cursor_move" | "chat_message" | "file_create";
  userId: string;
  timestamp: Date;
  data: any;
}

// WebSocket connection for real-time updates
const subscribeToUpdates = (sessionId: string, callback: (update: RealtimeUpdate) => void) => {
  return collaborationManager.subscribe(sessionId, callback);
};
```

### Analytics API

#### Get Performance Metrics
```typescript
interface PerformanceMetrics {
  responseTime: {
    average: number;
    p95: number;
    p99: number;
  };
  accuracy: {
    codeGeneration: number;
    problemSolving: number;
    userSatisfaction: number;
  };
  usage: {
    totalMessages: number;
    activeUsers: number;
    popularFeatures: Array<{
      feature: string;
      usage: number;
    }>;
  };
}

const getMetrics = async (timeRange?: [Date, Date]): Promise<PerformanceMetrics> => {
  return await analytics.getMetrics(timeRange);
};
```

### Mobile API Extensions

#### Device Integration
```typescript
interface DeviceCapabilities {
  touchSupport: boolean;
  voiceInput: boolean;
  camera: boolean;
  geolocation: boolean;
  notifications: boolean;
  offline: boolean;
}

const getDeviceCapabilities = (): DeviceCapabilities => {
  return deviceManager.getCapabilities();
};
```

#### Voice Input API
```typescript
interface VoiceInputRequest {
  language?: string;
  continuous?: boolean;
  interimResults?: boolean;
}

interface VoiceInputResponse {
  transcript: string;
  confidence: number;
  isFinal: boolean;
}

const startVoiceInput = (
  request: VoiceInputRequest,
  callback: (response: VoiceInputResponse) => void
): void => {
  voiceManager.start(request, callback);
};
```

### Error Handling

#### Standard Error Response
```typescript
interface APIError {
  code: string;
  message: string;
  details?: any;
  timestamp: Date;
  requestId: string;
}

// Common error codes
const ERROR_CODES = {
  AGENT_UNAVAILABLE: "AGENT_001",
  INVALID_REQUEST: "REQ_001",
  RATE_LIMIT_EXCEEDED: "RATE_001",
  DEPLOYMENT_FAILED: "DEPLOY_001",
  CODE_GENERATION_FAILED: "CODE_001",
  NETWORK_ERROR: "NET_001",
  AUTHENTICATION_FAILED: "AUTH_001"
} as const;
```

### Rate Limiting

#### Request Limits
```typescript
interface RateLimits {
  messagesPerMinute: 60;
  codeGenerationPerHour: 100;
  deploymentsPerDay: 10;
  collaborationSessions: 5;
}

// Headers returned with rate limit info
interface RateLimitHeaders {
  "X-RateLimit-Limit": string;
  "X-RateLimit-Remaining": string;
  "X-RateLimit-Reset": string;
}
```

### WebSocket Events

#### Real-time Communication
```typescript
// Client to Server Events
interface ClientEvents {
  "message:send": MessageRequest;
  "agent:switch": AgentSwitchRequest;
  "collaboration:join": { sessionId: string };
  "code:change": { file: string; content: string };
  "cursor:move": { position: { line: number; column: number } };
}

// Server to Client Events
interface ServerEvents {
  "message:response": MessageResponse;
  "agent:switched": { agent: AgentCapability };
  "collaboration:update": RealtimeUpdate;
  "system:notification": { type: string; message: string };
  "metrics:update": Partial<PerformanceMetrics>;
}
```

### Integration Examples

#### Basic Chat Integration
```typescript
import { UnifiedAIAgent } from '@lovable/ai-agent-hub';

const agent = new UnifiedAIAgent({
  apiKey: 'your-api-key',
  defaultAgent: 'AI Assistant'
});

// Send a message
const response = await agent.sendMessage({
  content: "Create a React component for a login form",
  type: "text"
});

console.log(response.content);
```

#### Advanced Multi-Agent Workflow
```typescript
// Switch to Code Generation agent
await agent.switchAgent({ capability: "Code Generation" });

// Generate component code
const codeResponse = await agent.sendMessage({
  content: "Create a responsive navbar with dark mode toggle",
  type: "text"
});

// Switch to Deployment agent
await agent.switchAgent({ capability: "Deployment" });

// Deploy the generated code
const deployResponse = await agent.deploy({
  projectId: "my-project",
  target: "vercel"
});
```

#### Mobile-Specific Integration
```typescript
// Check device capabilities
const capabilities = agent.getDeviceCapabilities();

if (capabilities.voiceInput) {
  // Enable voice input
  agent.startVoiceInput({
    language: 'en-US',
    continuous: true
  }, (result) => {
    if (result.isFinal) {
      agent.sendMessage({
        content: result.transcript,
        type: "voice"
      });
    }
  });
}
```

### SDK Installation

#### NPM Package
```bash
npm install @lovable/ai-agent-hub
```

#### CDN Usage
```html
<script src="https://cdn.lovable.dev/ai-agent-hub/v1/index.js"></script>
```

### Configuration

#### Environment Variables
```bash
# Optional - for enhanced AI features
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key

# Deployment integrations
VERCEL_TOKEN=your_vercel_token
NETLIFY_TOKEN=your_netlify_token

# Analytics (optional)
ANALYTICS_API_KEY=your_analytics_key
```

#### Configuration File
```typescript
// lovable.config.ts
export default {
  agents: {
    default: "AI Assistant",
    enabled: ["Development", "Code Generation", "Deployment"],
    customAgents: []
  },
  ui: {
    theme: "auto",
    mobileFirst: true,
    animations: true
  },
  features: {
    voiceInput: true,
    collaboration: true,
    offline: true,
    analytics: true
  },
  integrations: {
    deployment: ["vercel", "netlify"],
    ai: ["openai", "anthropic"],
    analytics: ["mixpanel"]
  }
};
```

---

*This API documentation is continuously updated. For the latest version, visit our documentation portal or check the GitHub repository.*