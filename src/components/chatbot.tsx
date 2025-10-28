"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Loader, Send, Sparkles, User, X } from "lucide-react";
import { chat } from "@/ai/flows/chatbot";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

type Message = {
  role: "user" | "bot";
  text: string;
};

export default function Chatbot() {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        // Use `querySelector` to get the viewport element inside the ScrollArea
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);


  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const result = await chat({ message: input });
      const botMessage: Message = { role: "bot", text: result.response };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error with chatbot:", error);
      toast({
        variant: "destructive",
        title: "Chatbot Error",
        description: "Could not get a response. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          size="icon"
          className="rounded-full w-14 h-14"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
          <span className="sr-only">Toggle Chatbot</span>
        </Button>
      </div>

      {isOpen && (
        <Card className="fixed bottom-20 right-4 z-50 w-full max-w-sm flex flex-col shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <CardTitle className="font-headline">AI Assistant</CardTitle>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          <ScrollArea className="h-[400px] flex-1" ref={scrollAreaRef}>
            <CardContent className="p-4 space-y-4">
              <div className="flex items-start gap-3">
                <Avatar className="h-8 w-8 border">
                    <div className="bg-primary h-full w-full flex items-center justify-center">
                        <Bot className="h-5 w-5 text-primary-foreground" />
                    </div>
                </Avatar>
                <div className="bg-muted p-3 rounded-lg text-sm max-w-[80%]">
                    <p>Hello! How can I help you with your leads today?</p>
                </div>
              </div>
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-3 ${
                    message.role === "user" ? "justify-end" : ""
                  }`}
                >
                  {message.role === "bot" && (
                    <Avatar className="h-8 w-8 border">
                        <div className="bg-primary h-full w-full flex items-center justify-center">
                            <Bot className="h-5 w-5 text-primary-foreground" />
                        </div>
                    </Avatar>
                  )}
                  <div
                    className={`p-3 rounded-lg text-sm max-w-[80%] ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    <p>{message.text}</p>
                  </div>
                   {message.role === "user" && (
                    <Avatar className="h-8 w-8">
                        <div className="bg-secondary h-full w-full flex items-center justify-center">
                            <User className="h-5 w-5 text-secondary-foreground" />
                        </div>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-start gap-3">
                   <Avatar className="h-8 w-8 border">
                        <div className="bg-primary h-full w-full flex items-center justify-center">
                            <Bot className="h-5 w-5 text-primary-foreground" />
                        </div>
                    </Avatar>
                  <div className="bg-muted p-3 rounded-lg text-sm">
                    <Loader className="h-4 w-4 animate-spin" />
                  </div>
                </div>
              )}
            </CardContent>
          </ScrollArea>
          <CardFooter className="p-4 border-t">
            <div className="relative w-full">
              <Input
                placeholder="Ask me anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                disabled={isLoading}
              />
              <Button
                size="icon"
                variant="ghost"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                onClick={handleSendMessage}
                disabled={isLoading || !input.trim()}
              >
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </div>
          </CardFooter>
        </Card>
      )}
    </>
  );
}
