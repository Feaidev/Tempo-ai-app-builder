import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Monitor,
  Smartphone,
  Tablet,
  Code,
  Eye,
  Play,
  Download,
  Share,
  Settings,
  Maximize,
  RefreshCw,
  Terminal,
  AlertTriangle,
  CheckCircle,
  Clock,
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { useToast } from "./ui/use-toast";
import { Alert, AlertDescription } from "./ui/alert";

interface PreviewDevice {
  id: string;
  name: string;
  icon: React.ReactNode;
  width: number;
  height: number;
  scale: number;
}

const devices: PreviewDevice[] = [
  {
    id: "desktop",
    name: "Desktop",
    icon: <Monitor className="w-4 h-4" />,
    width: 1200,
    height: 800,
    scale: 0.5,
  },
  {
    id: "tablet",
    name: "Tablet",
    icon: <Tablet className="w-4 h-4" />,
    width: 768,
    height: 1024,
    scale: 0.6,
  },
  {
    id: "mobile",
    name: "Mobile",
    icon: <Smartphone className="w-4 h-4" />,
    width: 375,
    height: 667,
    scale: 0.8,
  },
];

interface DeploymentTarget {
  id: string;
  name: string;
  status: "ready" | "deploying" | "deployed" | "error";
  url?: string;
  lastDeploy?: Date;
}

export default function EnhancedPreviewPane() {
  const [selectedDevice, setSelectedDevice] = useState("mobile");
  const [activeTab, setActiveTab] = useState("preview");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [deploymentError, setDeploymentError] = useState<string | null>(null);
  const [deploymentTargets, setDeploymentTargets] = useState<
    DeploymentTarget[]
  >([
    {
      id: "vercel",
      name: "Vercel",
      status: "ready",
      url: "https://my-app.vercel.app",
      lastDeploy: new Date(Date.now() - 3600000),
    },
    {
      id: "netlify",
      name: "Netlify",
      status: "deployed",
      url: "https://my-app.netlify.app",
      lastDeploy: new Date(Date.now() - 7200000),
    },
    {
      id: "github",
      name: "GitHub Pages",
      status: "ready",
    },
  ]);
  const { toast } = useToast();

  const currentDevice =
    devices.find((d) => d.id === selectedDevice) || devices[2];

  const handleDeploy = useCallback(
    async (targetId: string) => {
      try {
        setDeploymentError(null);
        setDeploymentTargets((prev) =>
          prev.map((target) =>
            target.id === targetId
              ? { ...target, status: "deploying" }
              : target,
          ),
        );

        toast({
          title: "Deployment started",
          description: `Deploying to ${targetId}...`,
        });

        // Simulate deployment with potential failure
        await new Promise((resolve, reject) => {
          setTimeout(() => {
            // Simulate occasional deployment failures
            if (Math.random() < 0.2) {
              reject(
                new Error(`Deployment to ${targetId} failed: Build error`),
              );
            } else {
              resolve(true);
            }
          }, 3000);
        });

        setDeploymentTargets((prev) =>
          prev.map((target) =>
            target.id === targetId
              ? {
                  ...target,
                  status: "deployed",
                  url: target.url || `https://my-app.${targetId}.app`,
                  lastDeploy: new Date(),
                }
              : target,
          ),
        );

        toast({
          title: "Deployment successful",
          description: `Successfully deployed to ${targetId}`,
        });
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Deployment failed";
        setDeploymentError(errorMessage);

        setDeploymentTargets((prev) =>
          prev.map((target) =>
            target.id === targetId ? { ...target, status: "error" } : target,
          ),
        );

        toast({
          title: "Deployment failed",
          description: errorMessage,
          variant: "destructive",
        });
      }
    },
    [toast],
  );

  const getStatusColor = useCallback((status: string) => {
    switch (status) {
      case "ready":
        return "bg-blue-500";
      case "deploying":
        return "bg-yellow-500";
      case "deployed":
        return "bg-green-500";
      case "error":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  }, []);

  const getStatusIcon = useCallback((status: string) => {
    switch (status) {
      case "ready":
        return <Clock className="w-4 h-4" />;
      case "deploying":
        return <RefreshCw className="w-4 h-4 animate-spin" />;
      case "deployed":
        return <CheckCircle className="w-4 h-4" />;
      case "error":
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return null;
    }
  }, []);

  // Memoize current device for performance
  const currentDevice = useMemo(
    () => devices.find((d) => d.id === selectedDevice) || devices[2],
    [selectedDevice],
  );

  return (
    <div
      className={`bg-white ${isFullscreen ? "fixed inset-0 z-50" : "h-full"} flex flex-col`}
    >
      {/* Deployment Error Alert */}
      {deploymentError && (
        <Alert className="m-4 mb-0" variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="flex items-center justify-between">
            <span>{deploymentError}</span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setDeploymentError(null)}
            >
              Dismiss
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Live Preview & Deployment
          </h3>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsFullscreen(!isFullscreen)}
            >
              <Maximize className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="outline">
              <RefreshCw className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="outline">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Device Selector */}
        <div className="flex gap-2 mb-4">
          {devices.map((device) => (
            <Button
              key={device.id}
              size="sm"
              variant={selectedDevice === device.id ? "default" : "outline"}
              onClick={() => setSelectedDevice(device.id)}
              className="flex items-center gap-2"
            >
              {device.icon}
              {device.name}
            </Button>
          ))}
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="preview">
              <Eye className="w-4 h-4 mr-1" />
              Preview
            </TabsTrigger>
            <TabsTrigger value="code">
              <Code className="w-4 h-4 mr-1" />
              Code
            </TabsTrigger>
            <TabsTrigger value="console">
              <Terminal className="w-4 h-4 mr-1" />
              Console
            </TabsTrigger>
            <TabsTrigger value="deploy">
              <Share className="w-4 h-4 mr-1" />
              Deploy
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Content */}
      <div className="flex-1 p-4">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          {/* Preview Tab */}
          <TabsContent value="preview" className="h-full">
            <div className="flex justify-center items-center h-full bg-gray-100 rounded-lg">
              <div
                className="bg-white rounded-lg shadow-lg overflow-hidden"
                style={{
                  width: currentDevice.width * currentDevice.scale,
                  height: currentDevice.height * currentDevice.scale,
                  transform: `scale(${currentDevice.scale})`,
                }}
              >
                <div className="w-full h-full bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Play className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">
                      Live Preview
                    </h4>
                    <p className="text-gray-600 mb-4">
                      Your unified AI agent interface is running here
                    </p>
                    <Badge variant="outline">{currentDevice.name} View</Badge>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Code Tab */}
          <TabsContent value="code" className="h-full">
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg h-full overflow-auto font-mono text-sm">
              <div className="mb-4">
                <div className="text-blue-400">
                  // Generated by Unified AI Agent
                </div>
                <div className="text-gray-500">
                  // Combining Lovable.dev + Bolt.new + Tempo.new + Replit.com
                </div>
              </div>

              <div className="space-y-2">
                <div>
                  <span className="text-purple-400">import</span> React{" "}
                  <span className="text-purple-400">from</span>{" "}
                  <span className="text-yellow-400">'react'</span>;
                </div>
                <div>
                  <span className="text-purple-400">import</span> &#123;
                  UnifiedAgent &#125;{" "}
                  <span className="text-purple-400">from</span>{" "}
                  <span className="text-yellow-400">
                    '@/components/UnifiedAgent'
                  </span>
                  ;
                </div>
                <div></div>
                <div>
                  <span className="text-purple-400">
                    export default function
                  </span>{" "}
                  <span className="text-blue-400">App</span>() &#123;
                </div>
                <div className="ml-4">
                  <span className="text-purple-400">return</span> (
                </div>
                <div className="ml-8">
                  &lt;<span className="text-red-400">UnifiedAgent</span>
                </div>
                <div className="ml-10">
                  <span className="text-green-400">capabilities</span>=&#123;[
                </div>
                <div className="ml-12">
                  <span className="text-yellow-400">'code-generation'</span>,
                </div>
                <div className="ml-12">
                  <span className="text-yellow-400">'visual-design'</span>,
                </div>
                <div className="ml-12">
                  <span className="text-yellow-400">'deployment'</span>,
                </div>
                <div className="ml-12">
                  <span className="text-yellow-400">'cloud-ide'</span>
                </div>
                <div className="ml-10">]&#125;</div>
                <div className="ml-10">
                  <span className="text-green-400">mobileFirst</span>=&#123;
                  <span className="text-blue-400">true</span>&#125;
                </div>
                <div className="ml-8">/&gt;</div>
                <div className="ml-4">);</div>
                <div>&#125;</div>
              </div>
            </div>
          </TabsContent>

          {/* Console Tab */}
          <TabsContent value="console" className="h-full">
            <div className="bg-black text-white p-4 rounded-lg h-full overflow-auto font-mono text-sm">
              <div className="space-y-1">
                <div className="text-green-400">
                  ✓ Unified AI Agent initialized
                </div>
                <div className="text-blue-400">
                  → Lovable.dev integration: Active
                </div>
                <div className="text-yellow-400">
                  → Bolt.new deployment: Ready
                </div>
                <div className="text-purple-400">
                  → Tempo.new visual tools: Loaded
                </div>
                <div className="text-cyan-400">→ Replit.com IDE: Connected</div>
                <div className="text-gray-400">---</div>
                <div className="text-white">
                  Server running on http://localhost:3000
                </div>
                <div className="text-green-400">✓ Hot reload enabled</div>
                <div className="text-green-400">
                  ✓ TypeScript compilation successful
                </div>
                <div className="text-green-400">✓ All tests passing</div>
                <div className="text-blue-400">→ Ready for development</div>
                <div className="text-gray-400 animate-pulse">_</div>
              </div>
            </div>
          </TabsContent>

          {/* Deploy Tab */}
          <TabsContent value="deploy" className="h-full">
            <div className="space-y-4">
              <div className="grid gap-4">
                {deploymentTargets.map((target) => (
                  <Card key={target.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{target.name}</CardTitle>
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-2 h-2 rounded-full ${getStatusColor(target.status)}`}
                          ></div>
                          <Badge variant="outline">{target.status}</Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {target.url && (
                          <div>
                            <div className="text-sm text-gray-600 mb-1">
                              URL:
                            </div>
                            <div className="text-sm font-mono bg-gray-100 p-2 rounded">
                              {target.url}
                            </div>
                          </div>
                        )}

                        {target.lastDeploy && (
                          <div>
                            <div className="text-sm text-gray-600 mb-1">
                              Last Deploy:
                            </div>
                            <div className="text-sm">
                              {target.lastDeploy.toLocaleString()}
                            </div>
                          </div>
                        )}

                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleDeploy(target.id)}
                            disabled={target.status === "deploying"}
                          >
                            {target.status === "deploying" ? (
                              <>
                                <RefreshCw className="w-4 h-4 mr-1 animate-spin" />
                                Deploying...
                              </>
                            ) : (
                              <>
                                <Share className="w-4 h-4 mr-1" />
                                Deploy
                              </>
                            )}
                          </Button>

                          {target.url && (
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                          )}

                          <Button size="sm" variant="outline">
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
