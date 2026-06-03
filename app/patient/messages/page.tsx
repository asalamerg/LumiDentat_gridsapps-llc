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
  CheckCheck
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
    name: "Dr. Sarah Johnson",
    role: "Lead Dentist",
    avatar: "/images/doctors/sarah-johnson.jpg",
    lastMessage: "Your appointment has been confirmed for next week.",
    time: "10:30 AM",
    unread: 2,
    online: true
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    role: "Orthodontist",
    avatar: "/images/doctors/michael-chen.jpg",
    lastMessage: "The aligners will be ready for pickup on Friday.",
    time: "Yesterday",
    unread: 0,
    online: false
  },
  {
    id: "3",
    name: "LumiDental Support",
    role: "Customer Support",
    avatar: "",
    lastMessage: "Thank you for your feedback! We appreciate it.",
    time: "2 days ago",
    unread: 0,
    online: true
  },
  {
    id: "4",
    name: "Dr. Emily Rodriguez",
    role: "Cosmetic Dentist",
    avatar: "/images/doctors/emily-rodriguez.jpg",
    lastMessage: "The veneer consultation went great. Let me know if you have questions.",
    time: "1 week ago",
    unread: 0,
    online: false
  }
];

const messages = [
  {
    id: "1",
    senderId: "doctor",
    text: "Hello! I wanted to follow up on your recent visit.",
    time: "10:00 AM",
    status: "read"
  },
  {
    id: "2",
    senderId: "patient",
    text: "Hi Dr. Johnson! Thank you for reaching out. Everything has been going well since my cleaning.",
    time: "10:05 AM",
    status: "read"
  },
  {
    id: "3",
    senderId: "doctor",
    text: "That is great to hear! Remember to continue with the fluoride rinse we discussed.",
    time: "10:15 AM",
    status: "read"
  },
  {
    id: "4",
    senderId: "patient",
    text: "Yes, I have been using it every night. Quick question - is it normal to have some sensitivity?",
    time: "10:20 AM",
    status: "read"
  },
  {
    id: "5",
    senderId: "doctor",
    text: "Some mild sensitivity is normal for the first few days. If it persists beyond a week, please let me know and we can adjust your treatment.",
    time: "10:25 AM",
    status: "read"
  },
  {
    id: "6",
    senderId: "doctor",
    text: "Your appointment has been confirmed for next week. Please arrive 10 minutes early.",
    time: "10:30 AM",
    status: "delivered"
  }
];

export default function PatientMessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In a real app, this would send the message to the backend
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
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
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
                      <span className="font-medium truncate">{conv.name}</span>
                      <span className="text-xs text-muted-foreground flex-shrink-0">
                        {conv.time}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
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
                <h2 className="font-semibold">{selectedConversation.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {selectedConversation.online ? "Online" : "Offline"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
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
                const isPatient = message.senderId === "patient";
                return (
                  <div
                    key={message.id}
                    className={`flex ${isPatient ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] ${
                        isPatient
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      } rounded-2xl px-4 py-2`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <div
                        className={`flex items-center gap-1 mt-1 ${
                          isPatient ? "justify-end" : "justify-start"
                        }`}
                      >
                        <span
                          className={`text-xs ${
                            isPatient
                              ? "text-primary-foreground/70"
                              : "text-muted-foreground"
                          }`}
                        >
                          {message.time}
                        </span>
                        {isPatient && (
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
