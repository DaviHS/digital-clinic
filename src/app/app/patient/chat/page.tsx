"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

import { Send, Paperclip, Phone, Video, MoreVertical, Clock, CheckCheck } from "lucide-react"

export default function PatientChat() {
  const [message, setMessage] = useState("")

  const mockData = {
    conversations: [
      {
        id: 1,
        professional: "Dra. Ana Nutricionista",
        avatar: "/caring-doctor.png",
        lastMessage: "Ótimo progresso! Continue assim.",
        time: "10:30",
        unread: 0,
        online: true,
      },
      {
        id: 2,
        professional: "Dr. Carlos Nutrólogo",
        avatar: "/caring-doctor.png",
        lastMessage: "Vamos ajustar a suplementação",
        time: "Ontem",
        unread: 2,
        online: false,
      },
    ],
    currentChat: {
      professional: "Dra. Ana Nutricionista",
      avatar: "/caring-doctor.png",
      online: true,
      messages: [
        {
          id: 1,
          sender: "professional",
          content: "Olá Maria! Como foi o fim de semana?",
          time: "09:00",
          status: "read",
        },
        {
          id: 2,
          sender: "patient",
          content: "Oi Dra. Ana! Foi bem, consegui seguir o plano direitinho.",
          time: "09:15",
          status: "read",
        },
        {
          id: 3,
          sender: "professional",
          content: "Que ótimo! Vi suas fotos das refeições, estão perfeitas. Como está se sentindo?",
          time: "09:20",
          status: "read",
        },
        {
          id: 4,
          sender: "patient",
          content: "Me sinto com mais energia! E já perdi mais 500g desde a última consulta 🎉",
          time: "09:25",
          status: "read",
        },
        {
          id: 5,
          sender: "professional",
          content: "Parabéns! Isso é resultado da sua dedicação. Vamos manter o foco!",
          time: "09:30",
          status: "read",
        },
        {
          id: 6,
          sender: "patient",
          content: "Tenho uma dúvida sobre o lanche da tarde...",
          time: "10:15",
          status: "delivered",
        },
        {
          id: 7,
          sender: "professional",
          content: "Claro! Me conte qual é sua dúvida.",
          time: "10:30",
          status: "read",
        },
      ],
    },
  }

  const handleSendMessage = () => {
    if (message.trim()) {
      // Mock send message
      console.log("Sending message:", message)
      setMessage("")
    }
  }

  return (
    
      <div className="h-[calc(100vh-8rem)] flex gap-6">
        {/* Conversations List */}
        <div className="w-80 space-y-4">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Conversas</CardTitle>
              <CardDescription>Seus nutricionistas</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-1">
                {mockData.conversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    className="flex items-center gap-3 p-4 hover:bg-gray-50 cursor-pointer border-l-4 border-l-blue-600"
                  >
                    <div className="relative">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={conversation.avatar || "/placeholder.svg"} />
                        <AvatarFallback>DR</AvatarFallback>
                      </Avatar>
                      {conversation.online && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium truncate">{conversation.professional}</h3>
                        <span className="text-xs text-gray-500">{conversation.time}</span>
                      </div>
                      <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                    </div>
                    {conversation.unread > 0 && <Badge className="bg-blue-600 text-white">{conversation.unread}</Badge>}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat Area */}
        <Card className="flex-1 flex flex-col">
          {/* Chat Header */}
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={mockData.currentChat.avatar || "/placeholder.svg"} />
                    <AvatarFallback>DR</AvatarFallback>
                  </Avatar>
                  {mockData.currentChat.online && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div>
                  <h3 className="font-medium">{mockData.currentChat.professional}</h3>
                  <p className="text-sm text-gray-600">
                    {mockData.currentChat.online ? "Online agora" : "Última vez há 2h"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <Video className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          {/* Messages */}
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
            {mockData.currentChat.messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === "patient" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    msg.sender === "patient" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-900"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <div
                    className={`flex items-center justify-end gap-1 mt-1 text-xs ${
                      msg.sender === "patient" ? "text-blue-100" : "text-gray-500"
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    <span>{msg.time}</span>
                    {msg.sender === "patient" && (
                      <CheckCheck className={`w-3 h-3 ${msg.status === "read" ? "text-blue-200" : "text-blue-300"}`} />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>

          {/* Message Input */}
          <div className="border-t p-4">
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline">
                <Paperclip className="w-4 h-4" />
              </Button>
              <Input
                placeholder="Digite sua mensagem..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="flex-1"
              />
              <Button onClick={handleSendMessage} disabled={!message.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    
  )
}
