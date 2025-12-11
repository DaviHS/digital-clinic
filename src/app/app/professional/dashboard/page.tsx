"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Users, MessageCircle, FileText, TrendingUp, Bell, AlertTriangle } from "lucide-react"
import Link from "next/link"


export default function ProfessionalDashboard() {
  const mockData = {
    professional: {
      name: "Dra. Ana Nutricionista",
      avatar: "/caring-doctor.png",
      crn: "CRN-3 12345",
    },
    todayStats: {
      consultations: 6,
      pendingMessages: 12,
      newPatients: 2,
      activePlans: 45,
    },
    todaySchedule: [
      { id: 1, time: "09:00", patient: "Maria Silva", type: "Consulta", status: "confirmed" },
      { id: 2, time: "10:30", patient: "João Santos", type: "Retorno", status: "confirmed" },
      { id: 3, time: "14:00", patient: "Ana Costa", type: "Primeira consulta", status: "pending" },
      { id: 4, time: "15:30", patient: "Carlos Lima", type: "Consulta", status: "confirmed" },
    ],
    recentActivity: [
      { id: 1, type: "message", text: "Nova mensagem de Maria Silva", time: "10 min atrás" },
      { id: 2, type: "plan", text: "Plano de João Santos foi visualizado", time: "1h atrás" },
      { id: 3, type: "appointment", text: "Nova consulta agendada com Ana Costa", time: "2h atrás" },
    ],
  }

  return (
    
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-2">Bom dia, {mockData.professional.name}! 👩‍⚕️</h1>
              <p className="text-blue-100">
                Você tem {mockData.todayStats.consultations} consultas agendadas para hoje
              </p>
            </div>
            <Avatar className="h-16 w-16 border-2 border-white">
              <AvatarImage src={mockData.professional.avatar || "/placeholder.svg"} />
              <AvatarFallback>DA</AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{mockData.todayStats.consultations}</div>
              <div className="text-sm text-gray-500">Consultas Hoje</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">{mockData.todayStats.pendingMessages}</div>
              <div className="text-sm text-gray-500">Mensagens Pendentes</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{mockData.todayStats.newPatients}</div>
              <div className="text-sm text-gray-500">Novos Pacientes</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">{mockData.todayStats.activePlans}</div>
              <div className="text-sm text-gray-500">Planos Ativos</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Agenda de Hoje
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockData.todaySchedule.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="text-sm font-medium text-blue-600 min-w-[50px]">{appointment.time}</div>
                      <div>
                        <p className="font-medium">{appointment.patient}</p>
                        <p className="text-sm text-gray-500">{appointment.type}</p>
                      </div>
                    </div>
                    <Badge
                      variant={appointment.status === "confirmed" ? "secondary" : "outline"}
                      className={appointment.status === "confirmed" ? "bg-green-100 text-green-700" : ""}
                    >
                      {appointment.status === "confirmed" ? "Confirmado" : "Pendente"}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4" asChild>
                <Link href="/app/professional/schedule">Ver Agenda Completa</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-600" />
                Atividade Recente
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockData.recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="mt-1">
                      {activity.type === "message" && <MessageCircle className="w-4 h-4 text-blue-600" />}
                      {activity.type === "plan" && <FileText className="w-4 h-4 text-green-600" />}
                      {activity.type === "appointment" && <Calendar className="w-4 h-4 text-purple-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.text}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="link" className="w-full mt-3 text-blue-600">
                Ver todas as atividades
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
            <CardDescription>Acesse rapidamente as funcionalidades mais usadas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent" asChild>
                <Link href="/app/professional/patients">
                  <Users className="w-6 h-6" />
                  <span className="text-sm">Ver Pacientes</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent" asChild>
                <Link href="/app/professional/chat">
                  <MessageCircle className="w-6 h-6" />
                  <span className="text-sm">Mensagens</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent" asChild>
                <Link href="/app/professional/meal-plans">
                  <FileText className="w-6 h-6" />
                  <span className="text-sm">Criar Plano</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent" asChild>
                <Link href="/app/professional/content">
                  <TrendingUp className="w-6 h-6" />
                  <span className="text-sm">Conteúdos</span>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              Tarefas Pendentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-orange-600" />
                  <span className="text-sm">12 mensagens não respondidas</span>
                </div>
                <Button size="sm" variant="outline">
                  Responder
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <span className="text-sm">3 planos alimentares para revisar</span>
                </div>
                <Button size="sm" variant="outline">
                  Revisar
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-sm">5 relatórios de progresso para avaliar</span>
                </div>
                <Button size="sm" variant="outline">
                  Avaliar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    
  )
}
