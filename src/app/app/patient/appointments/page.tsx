"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { Calendar, Clock, Video, MapPin, Plus, Edit, Trash2, CheckCircle } from "lucide-react"

export default function PatientAppointments() {
  const [showNewAppointment, setShowNewAppointment] = useState(false)

  const mockData = {
    upcoming: [
      {
        id: 1,
        date: "2025-01-20",
        time: "14:00",
        type: "online",
        professional: "Dra. Ana Nutricionista",
        avatar: "/caring-doctor.png",
        status: "confirmada",
        notes: "Consulta de acompanhamento mensal",
      },
      {
        id: 2,
        date: "2025-01-25",
        time: "10:30",
        type: "presencial",
        professional: "Dr. Carlos Nutrólogo",
        avatar: "/caring-doctor.png",
        status: "pendente",
        notes: "Avaliação de composição corporal",
      },
    ],
    history: [
      {
        id: 3,
        date: "2025-01-10",
        time: "15:00",
        type: "online",
        professional: "Dra. Ana Nutricionista",
        avatar: "/caring-doctor.png",
        status: "concluida",
        notes: "Consulta inicial - definição de objetivos",
        summary: "Plano alimentar estabelecido, meta de perda de 3kg em 2 meses",
      },
      {
        id: 4,
        date: "2024-12-20",
        time: "16:30",
        type: "presencial",
        professional: "Dra. Ana Nutricionista",
        avatar: "/caring-doctor.png",
        status: "concluida",
        notes: "Avaliação nutricional completa",
        summary: "Exames solicitados, ajustes na suplementação",
      },
    ],
    availableSlots: [
      { date: "2025-01-22", time: "09:00", professional: "Dra. Ana Nutricionista" },
      { date: "2025-01-22", time: "14:00", professional: "Dr. Carlos Nutrólogo" },
      { date: "2025-01-23", time: "10:30", professional: "Dra. Ana Nutricionista" },
      { date: "2025-01-24", time: "15:00", professional: "Dra. Ana Nutricionista" },
    ],
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmada":
        return "bg-green-100 text-green-700"
      case "pendente":
        return "bg-yellow-100 text-yellow-700"
      case "concluida":
        return "bg-blue-100 text-blue-700"
      case "cancelada":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Minhas Consultas</h1>
          <Dialog open={showNewAppointment} onOpenChange={setShowNewAppointment}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Agendar Consulta
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Agendar Nova Consulta</DialogTitle>
                <DialogDescription>Escolha o melhor horário para sua consulta</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Profissional</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o profissional" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ana">Dra. Ana Nutricionista</SelectItem>
                      <SelectItem value="carlos">Dr. Carlos Nutrólogo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tipo de Consulta</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="online">Online</SelectItem>
                      <SelectItem value="presencial">Presencial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Data</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <Label>Horário</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o horário" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="09:00">09:00</SelectItem>
                      <SelectItem value="10:30">10:30</SelectItem>
                      <SelectItem value="14:00">14:00</SelectItem>
                      <SelectItem value="15:30">15:30</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Observações</Label>
                  <Textarea placeholder="Descreva o motivo da consulta ou observações importantes" />
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={() => setShowNewAppointment(false)}>
                    Agendar
                  </Button>
                  <Button variant="outline" onClick={() => setShowNewAppointment(false)}>
                    Cancelar
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="upcoming" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="upcoming">Próximas</TabsTrigger>
            <TabsTrigger value="history">Histórico</TabsTrigger>
            <TabsTrigger value="available">Horários Disponíveis</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4">
            {mockData.upcoming.map((appointment) => (
              <Card key={appointment.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={appointment.avatar || "/placeholder.svg"} />
                        <AvatarFallback>DR</AvatarFallback>
                      </Avatar>
                      <div className="space-y-2">
                        <div>
                          <h3 className="font-semibold">{appointment.professional}</h3>
                          <p className="text-sm text-gray-600">{appointment.notes}</p>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(appointment.date).toLocaleDateString("pt-BR")}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {appointment.time}
                          </div>
                          <div className="flex items-center gap-1">
                            {appointment.type === "online" ? (
                              <Video className="w-4 h-4" />
                            ) : (
                              <MapPin className="w-4 h-4" />
                            )}
                            {appointment.type === "online" ? "Online" : "Presencial"}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(appointment.status)}>{appointment.status}</Badge>
                      <div className="flex gap-1">
                        <Button size="sm" variant="outline">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  {appointment.status === "confirmada" && (
                    <div className="mt-4 pt-4 border-t">
                      <Button className="w-full">
                        {appointment.type === "online" ? (
                          <>
                            <Video className="w-4 h-4 mr-2" />
                            Entrar na Consulta
                          </>
                        ) : (
                          <>
                            <MapPin className="w-4 h-4 mr-2" />
                            Ver Localização
                          </>
                        )}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            {mockData.history.map((appointment) => (
              <Card key={appointment.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={appointment.avatar || "/placeholder.svg"} />
                        <AvatarFallback>DR</AvatarFallback>
                      </Avatar>
                      <div className="space-y-2">
                        <div>
                          <h3 className="font-semibold">{appointment.professional}</h3>
                          <p className="text-sm text-gray-600">{appointment.notes}</p>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(appointment.date).toLocaleDateString("pt-BR")}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {appointment.time}
                          </div>
                          <div className="flex items-center gap-1">
                            {appointment.type === "online" ? (
                              <Video className="w-4 h-4" />
                            ) : (
                              <MapPin className="w-4 h-4" />
                            )}
                            {appointment.type === "online" ? "Online" : "Presencial"}
                          </div>
                        </div>
                        {appointment.summary && (
                          <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <CheckCircle className="w-4 h-4 text-blue-600" />
                              <span className="text-sm font-medium text-blue-900">Resumo da Consulta</span>
                            </div>
                            <p className="text-sm text-blue-700">{appointment.summary}</p>
                          </div>
                        )}
                      </div>
                    </div>
                    <Badge className={getStatusColor(appointment.status)}>{appointment.status}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="available" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Horários Disponíveis</CardTitle>
                <CardDescription>Escolha um horário disponível para agendar sua consulta</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  {mockData.availableSlots.map((slot, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <p className="font-medium">{new Date(slot.date).toLocaleDateString("pt-BR")}</p>
                          <p className="text-sm text-gray-500">{slot.time}</p>
                        </div>
                        <div>
                          <p className="font-medium">{slot.professional}</p>
                          <p className="text-sm text-gray-600">Disponível</p>
                        </div>
                      </div>
                      <Button size="sm">Agendar</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    
  )
}
