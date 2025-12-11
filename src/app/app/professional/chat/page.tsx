"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Send, Paperclip, Phone, Video, MoreVertical, Clock, CheckCheck, Search, Star, Archive } from "lucide-react"

export default function ProfessionalChat() {
  const [message, setMessage] = useState("")
  const [selectedConversation, setSelectedConversation] = useState(1)
  const [showQuickReply, setShowQuickReply] = useState(false)

  const mockData = {
    conversations: [
      {
        id: 1,
        patient: "Maria Silva",
        avatar: "/diverse-woman-portrait.png",
        lastMessage: "Obrigada pelas dicas! Vou seguir à risca.",
        time: "10:30",
        unread: 0,
        online: true,
        priority: "normal",
        plan: "Premium",
      },
      {
        id: 2,
        patient: "João Santos",
        avatar: "/placeholder.svg",
        lastMessage: "Posso substituir o frango por peixe hoje?",
        time: "09:45",
        unread: 2,
        online: false,
        priority: "high",
        plan: "Básico",
      },
      {
        id: 3,
        patient: "Ana Costa",
        avatar: "/placeholder.svg",
        lastMessage: "Não consegui seguir o plano no fim de semana",
        time: "Ontem",
        unread: 1,
        online: false,
        priority: "urgent",
        plan: "Elite",
      },
      {
        id: 4,
        patient: "Carlos Lima",
        avatar: "/placeholder.svg",
        lastMessage: "Muito obrigado pela consulta!",
        time: "2 dias",
        unread: 0,
        online: false,
        priority: "normal",
        plan: "Premium",
      },
    ],
    currentChat: {
      patient: "Maria Silva",
      avatar: "/diverse-woman-portrait.png",
      online: true,
      plan: "Premium",
      messages: [
        {
          id: 1,
          sender: "patient",
          content: "Oi Dra. Ana! Tudo bem? Tenho uma dúvida sobre o café da manhã.",
          time: "09:00",
          status: "read",
        },
        {
          id: 2,
          sender: "professional",
          content: "Olá Maria! Tudo ótimo, obrigada. Claro, me conte qual é sua dúvida!",
          time: "09:05",
          status: "read",
        },
        {
          id: 3,
          sender: "patient",
          content: "Posso trocar a aveia por granola? Ou isso vai alterar muito as calorias?",
          time: "09:10",
          status: "read",
        },
        {
          id: 4,
          sender: "professional",
          content:
            "Boa pergunta! A granola tem mais calorias que a aveia. Se quiser fazer a troca, use apenas 1 colher de sopa de granola no lugar de 2 colheres de aveia. Assim mantemos o equilíbrio calórico.",
          time: "09:15",
          status: "read",
        },
        {
          id: 5,
          sender: "patient",
          content: "Perfeito! E sobre frutas, posso variar mais? Estava comendo sempre banana.",
          time: "09:20",
          status: "read",
        },
        {
          id: 6,
          sender: "professional",
          content:
            "Claro! Pode variar com maçã, pera, morango, kiwi... Todas têm valores nutricionais similares. A variedade é sempre bem-vinda! 🍎🍓",
          time: "09:25",
          status: "read",
        },
        {
          id: 7,
          sender: "patient",
          content: "Obrigada pelas dicas! Vou seguir à risca.",
          time: "10:30",
          status: "delivered",
        },
      ],
    },
    quickReplies: [
      "Ótima pergunta! Vou te ajudar com isso.",
      "Parabéns pelo progresso! Continue assim.",
      "Vamos ajustar seu plano. Te envio as alterações em breve.",
      "Lembre-se de beber bastante água durante o dia.",
      "Que tal agendar uma consulta para conversarmos melhor?",
    ],
    stats: {
      totalConversations: 45,
      unreadMessages: 12,
      averageResponseTime: "15 min",
      satisfactionRate: 4.8,
    },
  }

  const handleSendMessage = () => {
    if (message.trim()) {
      console.log("Sending message:", message)
      setMessage("")
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-700"
      case "high":
        return "bg-orange-100 text-orange-700"
      case "normal":
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const currentConversation = mockData.conversations.find((c) => c.id === selectedConversation)

  return (
    
      <div className="h-[calc(100vh-8rem)] flex gap-6">
        {/* Conversations List */}
        <div className="w-80 space-y-4">
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Conversas</CardTitle>
                <Badge className="bg-blue-600 text-white">{mockData.stats.unreadMessages}</Badge>
              </div>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input placeholder="Buscar conversas..." className="pl-10" />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Tabs defaultValue="all" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mx-4 mb-4">
                  <TabsTrigger value="all" className="text-xs">
                    Todas
                  </TabsTrigger>
                  <TabsTrigger value="unread" className="text-xs">
                    Não Lidas
                  </TabsTrigger>
                  <TabsTrigger value="priority" className="text-xs">
                    Prioridade
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="all" className="mt-0">
                  <div className="space-y-1">
                    {mockData.conversations.map((conversation) => (
                      <div
                        key={conversation.id}
                        className={`flex items-center gap-3 p-4 hover:bg-gray-50 cursor-pointer ${
                          selectedConversation === conversation.id ? "bg-blue-50 border-r-4 border-blue-600" : ""
                        }`}
                        onClick={() => setSelectedConversation(conversation.id)}
                      >
                        <div className="relative">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={conversation.avatar || "/placeholder.svg"} />
                            <AvatarFallback>
                              {conversation.patient
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          {conversation.online && (
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h3 className="font-medium truncate">{conversation.patient}</h3>
                            <div className="flex items-center gap-1">
                              <span className="text-xs text-gray-500">{conversation.time}</span>
                              {conversation.priority !== "normal" && (
                                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                              )}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                          <div className="flex items-center justify-between mt-1">
                            <Badge variant="outline" className="text-xs">
                              {conversation.plan}
                            </Badge>
                            {conversation.unread > 0 && (
                              <Badge className="bg-blue-600 text-white text-xs">{conversation.unread}</Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="unread" className="mt-0">
                  <div className="space-y-1">
                    {mockData.conversations
                      .filter((c) => c.unread > 0)
                      .map((conversation) => (
                        <div
                          key={conversation.id}
                          className="flex items-center gap-3 p-4 hover:bg-gray-50 cursor-pointer"
                        >
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={conversation.avatar || "/placeholder.svg"} />
                            <AvatarFallback>
                              {conversation.patient
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h3 className="font-medium">{conversation.patient}</h3>
                            <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                          </div>
                          <Badge className="bg-blue-600 text-white">{conversation.unread}</Badge>
                        </div>
                      ))}
                  </div>
                </TabsContent>
                <TabsContent value="priority" className="mt-0">
                  <div className="space-y-1">
                    {mockData.conversations
                      .filter((c) => c.priority !== "normal")
                      .map((conversation) => (
                        <div
                          key={conversation.id}
                          className="flex items-center gap-3 p-4 hover:bg-gray-50 cursor-pointer"
                        >
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={conversation.avatar || "/placeholder.svg"} />
                            <AvatarFallback>
                              {conversation.patient
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="font-medium">{conversation.patient}</h3>
                              <Badge className={getPriorityColor(conversation.priority)}>{conversation.priority}</Badge>
                            </div>
                            <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </TabsContent>
              </Tabs>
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
                    <AvatarFallback>MS</AvatarFallback>
                  </Avatar>
                  {mockData.currentChat.online && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div>
                  <h3 className="font-medium">{mockData.currentChat.patient}</h3>
                  <div className="flex items-center gap-2">
                    <p className="text-sm text-gray-600">
                      {mockData.currentChat.online ? "Online agora" : "Última vez há 2h"}
                    </p>
                    <Badge variant="outline" className="text-xs">
                      {mockData.currentChat.plan}
                    </Badge>
                  </div>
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
                  <Star className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <Archive className="w-4 h-4" />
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
              <div key={msg.id} className={`flex ${msg.sender === "professional" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    msg.sender === "professional" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-900"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <div
                    className={`flex items-center justify-end gap-1 mt-1 text-xs ${
                      msg.sender === "professional" ? "text-blue-100" : "text-gray-500"
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    <span>{msg.time}</span>
                    {msg.sender === "professional" && (
                      <CheckCheck className={`w-3 h-3 ${msg.status === "read" ? "text-blue-200" : "text-blue-300"}`} />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>

          {/* Quick Replies */}
          <div className="border-t p-2">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {mockData.quickReplies.slice(0, 3).map((reply, index) => (
                <Button
                  key={index}
                  size="sm"
                  variant="outline"
                  className="whitespace-nowrap text-xs bg-transparent"
                  onClick={() => setMessage(reply)}
                >
                  {reply}
                </Button>
              ))}
              <Dialog open={showQuickReply} onOpenChange={setShowQuickReply}>
                <DialogTrigger asChild>
                  <Button size="sm" variant="outline" className="text-xs bg-transparent">
                    Ver Mais
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Respostas Rápidas</DialogTitle>
                    <DialogDescription>Selecione uma resposta pré-definida</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-2">
                    {mockData.quickReplies.map((reply, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        className="w-full justify-start text-left h-auto p-3 bg-transparent"
                        onClick={() => {
                          setMessage(reply)
                          setShowQuickReply(false)
                        }}
                      >
                        {reply}
                      </Button>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Message Input */}
          <div className="border-t p-4">
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline">
                <Paperclip className="w-4 h-4" />
              </Button>
              <Textarea
                placeholder="Digite sua mensagem..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSendMessage()
                  }
                }}
                className="flex-1 min-h-[40px] max-h-32 resize-none"
                rows={1}
              />
              <Button onClick={handleSendMessage} disabled={!message.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Patient Info Sidebar */}
        <div className="w-64 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Informações do Paciente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <Avatar className="h-16 w-16 mx-auto mb-2">
                  <AvatarImage src={mockData.currentChat.avatar || "/placeholder.svg"} />
                  <AvatarFallback>MS</AvatarFallback>
                </Avatar>
                <h3 className="font-medium">{mockData.currentChat.patient}</h3>
                <Badge variant="outline">{mockData.currentChat.plan}</Badge>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Última consulta:</span>
                  <span>15/01/2025</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Próxima consulta:</span>
                  <span>20/01/2025</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Adesão ao plano:</span>
                  <span className="text-green-600">85%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Progresso:</span>
                  <span className="text-blue-600">-2.3kg</span>
                </div>
              </div>
              <div className="space-y-2">
                <Button size="sm" className="w-full">
                  Ver Perfil Completo
                </Button>
                <Button size="sm" variant="outline" className="w-full bg-transparent">
                  Agendar Consulta
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Estatísticas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Total de conversas:</span>
                <span className="font-medium">{mockData.stats.totalConversations}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Não lidas:</span>
                <span className="font-medium text-blue-600">{mockData.stats.unreadMessages}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Tempo médio resposta:</span>
                <span className="font-medium">{mockData.stats.averageResponseTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Satisfação:</span>
                <span className="font-medium text-yellow-600">{mockData.stats.satisfactionRate}/5</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    
  )
}
