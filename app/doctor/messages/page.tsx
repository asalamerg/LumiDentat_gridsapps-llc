"use client";

import { useState } from "react";
import {
  Search,
  Send,
  Paperclip,
  MoreVertical,
  Phone,
  Video,
  User,
  Check,
  CheckCheck,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";

const conversations = [
  {
    id: "1",
    name: "John Smith",
    role: "Patient",
    avatar: "",
    lastMessage: "Thank you for the follow-up, Dr. Johnson!",
    time: "10:35 AM",
    unread: 1,
    online: true,
    starred: true
  },
  {
    id: "2",
    name: "Emily Davis",
    role: "Patient",
    avatar: "",
    lastMessage: "When should I come in for my next cleaning?",
    time: "Yesterday",
    unread: 1,
    online: false,
    starred: false
  },
  {
    id: "3",
    name: "Michael Brown",
    role: "Patient",
    avatar: "",
    lastMessage: "The new crown feels great!",
    time: "2 days ago",
    unread: 0,
    online: true,
    starred: false
  },
  {
    id: "4",
    name: "Sarah Wilson",
    role: "Patient",
    avatar: "",
    lastMessage: "I have a question about my treatment plan.",
    time: "3 days ago",
    unread: 0,
    online: false,
    starred: true
  },
  {
    id: "5",
    name: "Dr. Michael Chen",
    role: "Colleague",
    avatar: "/images/doctors/michael-chen.jpg",
    lastMessage: "Can you take a look at this case?",
    time: "1 week ago",
    unread: 0,
    online: false,
    starred: false
  }
];

const messages = [
  {
    id: "1",
    senderId: "doctor",
    text: "Hello John! How are you feeling after your procedure yesterday?",
    time: "10:00 AM",
    status: "read"
  },
  {
    id: "2",
    senderId: "patient",
    text: "Hi Dr. Johnson! I am doing much better, thank you. The pain has subsided significantly.",
    time: "10:15 AM",
    status: "read"
  },
  {
    id: "3",
    senderId: "doctor",
    text: "That is excellent news! Remember to continue with the prescribed medication and avoid hard foods for the next few days.",
    time: "10:20 AM",
    status: "read"
  },
  {
    id: "4",
    senderId: "patient",
    text: "Will do! I have been sticking to soft foods. Is it normal to have some sensitivity when drinking cold water?",
    time: "10:25 AM",
    status: "read"
  },
  {
    id: "5",
    senderId: "doctor",
    text: "Yes, some sensitivity is completely normal and should subside within a week. If it persists or worsens, please let me know right away.",
    time: "10:30 AM",
    status: "delivered"
  },
  {
    id: "6",
    senderId: "patient",
    text: "Thank you for the follow-up, Dr. Johnson!",
    time: "10:35 AM",
    status: "delivered"
  }
];

export default function DoctorMessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<"all" | "unread" | "starred">("all");

  const filteredConversations = conversations.filter(conv => {
    const matchesSearch = conv.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = 
      filter === "all" || 
      (filter === "unread" && conv.unread > 0) ||
      (filter === "starred" && conv.starred);
    return matchesSearch && matchesFilter;
  });

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setNewMessage("");
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)]">
      <div className="flex h-full">
        {/* Conversations List */}
        <div className="w-80 border-r flex flex-col bg-card">
          <div className="p-4 border-b">
            <h1 className="text-xl font-bold mb-4">Messages</h1>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={filter === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter("all")}
              >
                All
              </Button>
              <Button
                variant={filter === "unread" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter("unread")}
              >
                Unread
              </Button>
              <Button
                variant={filter === "starred" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter("starred")}
              >
                Starred
              </Button>
            </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-2">
              {filteredConversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv)}
                  className={`w-full p-3 rounded-lg flex items-start gap-3 hover:bg-muted/50 transition-colors text-left ${
                    selectedConversation.id === conv.id ? "bg-muted" : ""
                  }`}
                >
                  <div className="relative">
                    <Avatar>
                      <AvatarImage src={conv.avatar} />
                      <AvatarFallback>
                        <User className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    {conv.online && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-background" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1">
                        <span className="font-medium truncate">{conv.name}</span>
                        {conv.starred && (
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground flex-shrink-0">
                        {conv.time}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{conv.role}</p>
                    <p className="text-sm text-muted-foreground truncate mt-1">
                      {conv.lastMessage}
                    </p>
                  </div>
                  {conv.unread > 0 && (
                    <Badge className="bg-primary text-primary-foreground">
                      {conv.unread}
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b flex items-center justify-between bg-card">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar>
                  <AvatarImage src={selectedConversation.avatar} />
                  <AvatarFallback>
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                {selectedConversation.online && (
                  <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-background" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold">{selectedConversation.name}</h2>
                  <Badge variant="secondary" className="text-xs">
                    {selectedConversation.role}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {selectedConversation.online ? "Online" : "Offline"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Star className={`h-5 w-5 ${selectedConversation.starred ? "fill-yellow-400 text-yellow-400" : ""}`} />
              </Button>
              <Button variant="ghost" size="icon">
                <Phone className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Video className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => {
                const isDoctor = message.senderId === "doctor";
                return (
                  <div
                    key={message.id}
                    className={`flex ${isDoctor ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] ${
                        isDoctor
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      } rounded-2xl px-4 py-2`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <div
                        className={`flex items-center gap-1 mt-1 ${
                          isDoctor ? "justify-end" : "justify-start"
                        }`}
                      >
                        <span
                          className={`text-xs ${
                            isDoctor
                              ? "text-primary-foreground/70"
                              : "text-muted-foreground"
                          }`}
                        >
                          {message.time}
                        </span>
                        {isDoctor && (
                          message.status === "read" ? (
                            <CheckCheck className="h-3 w-3 text-primary-foreground/70" />
                          ) : (
                            <Check className="h-3 w-3 text-primary-foreground/70" />
                          )
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>

          {/* Message Input */}
          <div className="p-4 border-t bg-card">
            <Card className="p-2">
              <div className="flex items-end gap-2">
                <Button variant="ghost" size="icon" className="flex-shrink-0">
                  <Paperclip className="h-5 w-5" />
                </Button>
                <Textarea
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="min-h-[40px] max-h-[120px] resize-none border-0 focus-visible:ring-0"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  size="icon"
                  className="flex-shrink-0"
                >
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
