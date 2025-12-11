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

import { Calendar, Clock, Plus, Video, MapPin, Edit, Trash2, CheckCircle } from "lucide-react"

export default function ProfessionalSchedule() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [showNewAppointment, setShowNewAppointment] = useState(false)

  const mockData = {
    todayAppointments: [
      {
        id: 1,
        time: "09:00",
        patient: "Maria Silva",
        avatar: "/diverse-woman-portrait.png",
        type: "Consulta de Retorno",
        duration: 60,
        status: "confirmed",
        mode: "online",
        notes: "Avaliação de progresso mensal",
      },
      {
        id: 2,
        time: "10:30",
        patient: "João Santos",
        avatar: "/placeholder.svg",
        type: "Primeira Consulta",
        duration: 90,
        status: "confirmed",
        mode: "presencial",
        notes: "Avaliação nutricional completa",
      },
      {
        id: 3,
        time: "14:00",
        patient: "Ana Costa",
        avatar: "/placeholder.svg",
        type: "Consulta de Acompanhamento",
        duration: 60,
        status: "pending",
        mode: "online",
        notes: "Ajustes no plano alimentar",
      },
      {
        id: 4,
        time: "15:30",
        patient: "Carlos Lima",
        avatar: "/placeholder.svg",
        type: "Consulta de Retorno",
        duration: 60,
        status: "confirmed",
        mode: "presencial",
        notes: "Revisão de exames",
      },
    ],
    weeklyStats: {
      totalAppointments: 28,
      completedAppointments: 24,
      canceledAppointments: 2,
      pendingAppointments: 2,
    },
    availableSlots: [
      { date: "2025-01-21", time: "09:00", duration: 60 },
      { date: "2025-01-21", time: "14:00", duration: 90 },
      { date: "2025-01-22", time: "10:30", duration: 60 },
      { date: "2025-01-22", time: "16:00", duration: 60 },
      { date: "2025-01-23", time: "08:30", duration: 60 },
    ],
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-700"
      case "pending":
        return "bg-yellow-100 text-yellow-700"
      case "completed":
        return "bg-blue-100 text-blue-700"
      case "canceled":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Minha Agenda</h1>
          <Dialog open={showNewAppointment} onOpenChange={setShowNewAppointment}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Nova Consulta
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Agendar Nova Consulta</DialogTitle>
                <DialogDescription>Crie um novo agendamento para um paciente</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Paciente</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o paciente" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="maria">Maria Silva</SelectItem>
                      <SelectItem value="joao">João Santos</SelectItem>
                      <SelectItem value="ana">Ana Costa</SelectItem>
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
                      <SelectItem value="primeira">Primeira Consulta</SelectItem>
                      <SelectItem value="retorno">Consulta de Retorno</SelectItem>
                      <SelectItem value="acompanhamento">Acompanhamento</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Data</Label>
                    <Input type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label>Horário</Label>
                    <Input type="time" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Modalidade</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione a modalidade" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="online">Online</SelectItem>
                      <SelectItem value="presencial">Presencial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Observações</Label>
                  <Textarea placeholder="Observações sobre a consulta" />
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

        {/* Weekly Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{mockData.weeklyStats.totalAppointments}</div>
              <div className="text-sm text-gray-500">Total da Semana</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{mockData.weeklyStats.completedAppointments}</div>
              <div className="text-sm text-gray-500">Realizadas</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-yellow-600">{mockData.weeklyStats.pendingAppointments}</div>
              <div className="text-sm text-gray-500">Pendentes</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-red-600">{mockData.weeklyStats.canceledAppointments}</div>
              <div className="text-sm text-gray-500">Canceladas</div>
            </CardContent>
          </Card>
        </div>

        {/* Date Selector */}
        <Card>
          <CardHeader>
            <CardTitle>Selecionar Data</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-auto"
            />
          </CardContent>
        </Card>

        <Tabs defaultValue="today" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="today">Hoje</TabsTrigger>
            <TabsTrigger value="week">Esta Semana</TabsTrigger>
            <TabsTrigger value="available">Horários Livres</TabsTrigger>
          </TabsList>

          <TabsContent value="today" className="space-y-4">
            {mockData.todayAppointments.map((appointment) => (
              <Card key={appointment.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="text-center min-w-[60px]">
                        <div className="text-lg font-bold text-blue-600">{appointment.time}</div>
                        <div className="text-sm text-gray-500">{appointment.duration}min</div>
                      </div>
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={appointment.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {appointment.patient
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-2">
                        <div>
                          <h3 className="font-semibold">{appointment.patient}</h3>
                          <p className="text-sm text-gray-600">{appointment.type}</p>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            {appointment.mode === "online" ? (
                              <Video className="w-4 h-4" />
                            ) : (
                              <MapPin className="w-4 h-4" />
                            )}
                            {appointment.mode === "online" ? "Online" : "Presencial"}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {appointment.duration} minutos
                          </div>
                        </div>
                        {appointment.notes && (
                          <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded">{appointment.notes}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(appointment.status)}>
                        {appointment.status === "confirmed"
                          ? "Confirmada"
                          : appointment.status === "pending"
                            ? "Pendente"
                            : appointment.status}
                      </Badge>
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
                  {appointment.status === "confirmed" && (
                    <div className="mt-4 pt-4 border-t">
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          {appointment.mode === "online" ? (
                            <>
                              <Video className="w-4 h-4 mr-2" />
                              Iniciar Consulta
                            </>
                          ) : (
                            <>
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Marcar como Realizada
                            </>
                          )}
                        </Button>
                        <Button size="sm" variant="outline">
                          Ver Histórico
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="week" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Visão Semanal</CardTitle>
                <CardDescription>Todas as consultas da semana</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["Segunda", "Terça", "Quarta", "Quinta", "Sexta"].map((day, index) => (
                    <div key={day} className="border-l-4 border-blue-600 pl-4">
                      <h3 className="font-semibold mb-2">{day}</h3>
                      <div className="space-y-2">
                        {mockData.todayAppointments.slice(0, 2).map((appointment, i) => (
                          <div key={i} className="flex items-center gap-3 text-sm">
                            <span className="font-medium text-blue-600">{appointment.time}</span>
                            <span>{appointment.patient}</span>
                            <Badge variant="outline" className="text-xs">
                              {appointment.type}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="available" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Horários Disponíveis</CardTitle>
                <CardDescription>Próximos horários livres para agendamento</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  {mockData.availableSlots.map((slot, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex items-center gap-4">
                        <Calendar className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="font-medium">{new Date(slot.date).toLocaleDateString("pt-BR")}</p>
                          <p className="text-sm text-gray-600">
                            {slot.time} • {slot.duration} minutos
                          </p>
                        </div>
                      </div>
                      <Button size="sm">Agendar Paciente</Button>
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
