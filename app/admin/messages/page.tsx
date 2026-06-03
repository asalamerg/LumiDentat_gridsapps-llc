"use client"

import { useState } from "react"
import { Search, Send, MoreHorizontal, Paperclip, Phone, Video, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"

const conversations = [
  { id: 1, name: "John Doe", lastMessage: "Thank you for the appointment reminder!", time: "10:30 AM", unread: 0, type: "patient" },
  { id: 2, name: "Sarah Wilson", lastMessage: "Can I reschedule my appointment to next week?", time: "9:45 AM", unread: 2, type: "patient" },
  { id: 3, name: "Dr. Sarah Johnson", lastMessage: "Patient files have been updated", time: "Yesterday", unread: 0, type: "doctor" },
  { id: 4, name: "Michael Brown", lastMessage: "What time should I arrive for my procedure?", time: "Yesterday", unread: 1, type: "patient" },
  { id: 5, name: "Dr. Michael Chen", lastMessage: "Schedule update for next week", time: "2 days ago", unread: 0, type: "doctor" },
  { id: 6, name: "Emily Davis", lastMessage: "Thanks for the information about whitening!", time: "2 days ago", unread: 0, type: "patient" },
]

const messages = [
  { id: 1, sender: "Sarah Wilson", content: "Hi, I need to reschedule my appointment", time: "9:30 AM", isSent: false },
  { id: 2, sender: "Admin", content: "Hello Sarah! Of course, when would work better for you?", time: "9:32 AM", isSent: true },
  { id: 3, sender: "Sarah Wilson", content: "Can I move it to next week? Maybe Tuesday or Wednesday?", time: "9:35 AM", isSent: false },
  { id: 4, sender: "Admin", content: "Let me check our availability. Dr. Johnson has openings on Tuesday at 10 AM and Wednesday at 2 PM. Which would you prefer?", time: "9:38 AM", isSent: true },
  { id: 5, sender: "Sarah Wilson", content: "Tuesday at 10 AM works perfectly!", time: "9:40 AM", isSent: false },
  { id: 6, sender: "Admin", content: "Great! I have rescheduled your appointment to Tuesday, January 23rd at 10:00 AM with Dr. Johnson. You will receive a confirmation email shortly.", time: "9:42 AM", isSent: true },
  { id: 7, sender: "Sarah Wilson", content: "Can I reschedule my appointment to next week?", time: "9:45 AM", isSent: false },
]

export default function AdminMessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[1])
  const [messageInput, setMessageInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Messages</h1>
        <p className="text-muted-foreground">Communicate with patients and staff</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3 h-[calc(100vh-220px)]">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[calc(100vh-340px)]">
              <div className="space-y-1 p-2">
                {filteredConversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation)}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedConversation.id === conversation.id
                        ? "bg-primary/10"
                        : "hover:bg-muted"
                    }`}
                  >
                    <Avatar>
                      <AvatarFallback>
                        {conversation.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium truncate">{conversation.name}</p>
                        <span className="text-xs text-muted-foreground">{conversation.time}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground truncate">
                          {conversation.lastMessage}
                        </p>
                        {conversation.unread > 0 && (
                          <Badge className="ml-2">{conversation.unread}</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="lg:col-span-2 flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between border-b">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>
                  {selectedConversation.name.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{selectedConversation.name}</p>
                <p className="text-sm text-muted-foreground capitalize">
                  {selectedConversation.type}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Phone className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Video className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <User className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0 flex flex-col">
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isSent ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        message.isSent
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p
                        className={`text-xs mt-1 ${
                          message.isSent ? "text-primary-foreground/70" : "text-muted-foreground"
                        }`}
                      >
                        {message.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <div className="p-4 border-t">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Input
                  placeholder="Type a message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  className="flex-1"
                />
                <Button size="icon">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
