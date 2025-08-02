import React, { useCallback, useMemo } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import {
  Bookmark,
  Copy,
  Share,
  MoreVertical,
  ThumbsUp,
  Heart,
  Star,
  Smile,
  RotateCcw,
  AlertCircle,
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  type: "text" | "code" | "image";
  codeLanguage?: string;
  imageUrl?: string;
}

interface MessageListProps {
  messages?: Message[];
  isLoading?: boolean;
  bookmarkedMessages?: string[];
  onToggleBookmark?: (messageId: string) => void;
  messageReactions?: Record<string, Record<string, number>>;
  onAddReaction?: (messageId: string, reaction: string) => void;
}

const MessageList = ({
  messages = [],
  isLoading = false,
  bookmarkedMessages = [],
  onToggleBookmark = () => {},
  messageReactions = {},
  onAddReaction = () => {},
}: MessageListProps) => {
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  React.useEffect(() => {
    // Scroll to bottom when new messages arrive
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector(
        "[data-radix-scroll-area-viewport]",
      );
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages]);

  // Format the timestamp to a readable format
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  // Render code blocks with syntax highlighting
  const renderCodeBlock = (code: string, language = "javascript") => {
    return (
      <div className="bg-gray-800 rounded-md p-4 my-2 overflow-x-auto">
        <pre className="text-gray-100 text-sm">
          <code>{code}</code>
        </pre>
      </div>
    );
  };

  // Copy message content to clipboard with error handling
  const copyToClipboard = useCallback(
    async (content: string) => {
      try {
        await navigator.clipboard.writeText(content);
        toast({
          title: "Copied to clipboard",
          description: "Message content copied successfully",
        });
      } catch (error) {
        // Fallback for older browsers
        const textArea = document.createElement("textarea");
        textArea.value = content;
        document.body.appendChild(textArea);
        textArea.select();
        try {
          document.execCommand("copy");
          toast({
            title: "Copied to clipboard",
            description: "Message content copied successfully",
          });
        } catch (fallbackError) {
          toast({
            title: "Copy failed",
            description: "Unable to copy to clipboard",
            variant: "destructive",
          });
        }
        document.body.removeChild(textArea);
      }
    },
    [toast],
  );

  // Render message content based on type with error handling
  const renderMessageContent = useCallback((message: Message) => {
    try {
      switch (message.type) {
        case "code":
          return renderCodeBlock(message.content, message.codeLanguage);
        case "image":
          return (
            <div className="my-2">
              <img
                src={
                  message.imageUrl ||
                  "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&q=80"
                }
                alt="Message attachment"
                className="rounded-md max-w-full max-h-64 object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src =
                    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%236b7280'%3EImage failed to load%3C/text%3E%3C/svg%3E";
                }}
                loading="lazy"
              />
            </div>
          );
        case "text":
        default:
          return <div className="whitespace-pre-wrap">{message.content}</div>;
      }
    } catch (error) {
      return (
        <div className="flex items-center gap-2 text-red-500">
          <AlertCircle className="w-4 h-4" />
          <span>Error rendering message content</span>
        </div>
      );
    }
  }, []);

  // Memoize messages for performance
  const memoizedMessages = useMemo(() => messages, [messages]);

  return (
    <div className="bg-background w-full h-full flex flex-col">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="flex flex-col space-y-4 pb-4">
          {memoizedMessages.length === 0 && !isLoading ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-muted-foreground text-center">
                No messages yet. Start a conversation!
              </p>
            </div>
          ) : (
            memoizedMessages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`flex ${message.sender === "user" ? "flex-row-reverse" : "flex-row"} items-start gap-2 max-w-[80%]`}
                >
                  {message.sender === "ai" && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=lovable"
                        alt="AI"
                      />
                      <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                  )}

                  <div className="relative group">
                    <Card
                      className={`p-3 ${message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}
                    >
                      {renderMessageContent(message)}
                      <div className="flex items-center justify-between mt-2">
                        <div
                          className={`text-xs ${message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                        >
                          {formatTime(message.timestamp)}
                        </div>

                        <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              onAddReaction(message.id, "thumbsup")
                            }
                            className="h-6 w-6 p-0"
                          >
                            <ThumbsUp className="h-3 w-3" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onAddReaction(message.id, "heart")}
                            className="h-6 w-6 p-0"
                          >
                            <Heart className="h-3 w-3" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onAddReaction(message.id, "star")}
                            className="h-6 w-6 p-0"
                          >
                            <Star className="h-3 w-3" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onToggleBookmark(message.id)}
                            className={`h-6 w-6 p-0 ${bookmarkedMessages.includes(message.id) ? "text-yellow-500" : ""}`}
                          >
                            <Bookmark
                              className="h-3 w-3"
                              fill={
                                bookmarkedMessages.includes(message.id)
                                  ? "currentColor"
                                  : "none"
                              }
                            />
                          </Button>

                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(message.content)}
                            className="h-6 w-6 p-0"
                          >
                            <Copy className="h-3 w-3" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0"
                          >
                            <Share className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>

                      {/* Message Reactions */}
                      {messageReactions[message.id] &&
                        Object.keys(messageReactions[message.id]).length >
                          0 && (
                          <div className="flex items-center space-x-2 mt-2">
                            {Object.entries(messageReactions[message.id]).map(
                              ([reaction, count]) => (
                                <div
                                  key={reaction}
                                  className="flex items-center space-x-1 bg-muted/50 rounded-full px-2 py-1"
                                >
                                  {reaction === "thumbsup" && (
                                    <ThumbsUp className="h-3 w-3" />
                                  )}
                                  {reaction === "heart" && (
                                    <Heart className="h-3 w-3" />
                                  )}
                                  {reaction === "star" && (
                                    <Star className="h-3 w-3" />
                                  )}
                                  <span className="text-xs">{count}</span>
                                </div>
                              ),
                            )}
                          </div>
                        )}
                    </Card>

                    {bookmarkedMessages.includes(message.id) && (
                      <div className="absolute -top-1 -right-1">
                        <div className="bg-yellow-500 text-white rounded-full p-1">
                          <Bookmark className="h-2 w-2" fill="currentColor" />
                        </div>
                      </div>
                    )}
                  </div>

                  {message.sender === "user" && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=user"
                        alt="User"
                      />
                      <AvatarFallback>You</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              </div>
            ))
          )}

          {isLoading && (
            <div className="flex justify-start">
              <div className="flex flex-row items-start gap-2 max-w-[80%]">
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=lovable"
                    alt="AI"
                  />
                  <AvatarFallback>AI</AvatarFallback>
                </Avatar>
                <Card className="p-3 bg-muted">
                  <div className="flex space-x-2">
                    <div className="h-2 w-2 bg-muted-foreground/40 rounded-full animate-bounce"></div>
                    <div
                      className="h-2 w-2 bg-muted-foreground/40 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className="h-2 w-2 bg-muted-foreground/40 rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                  </div>
                </Card>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};

export default MessageList;
