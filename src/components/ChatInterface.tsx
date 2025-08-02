import React, { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Send, Code, FileCode, GitBranch, Settings } from "lucide-react";
import MessageList from "./MessageList";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  codeBlocks?: { language: string; code: string }[];
}

interface ChatInterfaceProps {
  onSwitchToPreview?: () => void;
  initialMessages?: Message[];
  capabilities?: string[];
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({
  onSwitchToPreview = () => {},
  initialMessages = [],
  capabilities = [
    "Development",
    "Project Planning",
    "Code Generation",
    "Deployment",
  ],
}) => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [selectedCapability, setSelectedCapability] = useState("Development");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newUserMessage: Message = {
      id: `user-${Date.now()}`,
      content: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages([...messages, newUserMessage]);
    setInputValue("");
    setIsLoading(true);

    // Simulate AI response after a delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: `ai-${Date.now()}`,
        content: `I'm processing your request about "${inputValue}" using ${selectedCapability} capabilities.`,
        sender: "ai",
        timestamp: new Date(),
        codeBlocks:
          selectedCapability === "Code Generation"
            ? [
                {
                  language: "javascript",
                  code: '// Example code generated based on your request\nfunction processRequest() {\n  console.log("Processing request...");\n  return "Request processed";\n}',
                },
              ]
            : undefined,
      };

      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-background border rounded-lg overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-xl font-semibold">Lovable AI Agent Hub</h2>
        <div className="flex items-center space-x-2">
          <Select
            value={selectedCapability}
            onValueChange={setSelectedCapability}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select capability" />
            </SelectTrigger>
            <SelectContent>
              {capabilities.map((capability) => (
                <SelectItem key={capability} value={capability}>
                  {capability}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon" onClick={() => {}}>
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="chat" className="flex-1 flex flex-col">
        <div className="border-b px-4">
          <TabsList>
            <TabsTrigger value="chat" className="flex items-center gap-2">
              <Code className="h-4 w-4" />
              Chat
            </TabsTrigger>
            <TabsTrigger
              value="preview"
              className="flex items-center gap-2"
              onClick={onSwitchToPreview}
            >
              <FileCode className="h-4 w-4" />
              Preview
            </TabsTrigger>
            <TabsTrigger value="deploy" className="flex items-center gap-2">
              <GitBranch className="h-4 w-4" />
              Deploy
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent
          value="chat"
          className="flex-1 overflow-hidden flex flex-col p-0 m-0"
        >
          <div className="flex-1 overflow-y-auto p-4">
            <MessageList messages={messages} isLoading={isLoading} />
          </div>

          <div className="p-4 border-t">
            <div className="flex items-center space-x-2">
              <Input
                placeholder="Ask me anything..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                className="flex-1"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                size="icon"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ChatInterface;
