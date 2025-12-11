"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, MessageCircle, FileText, Camera, TrendingUp, Bell, Clock } from "lucide-react"
import Link from "next/link"

export default function PatientDashboard() {
  const mockData = {
    patient: {
      name: "Maria Silva",
      avatar: "/diverse-woman-portrait.png",
      nextConsultation: "15 de Janeiro, 2025 - 14:00",
      currentPlan: "Plano de Emagrecimento",
      planStatus: "Ativo",
    },
    notifications: [
      { id: 1, type: "message", text: "Nova mensagem da Dra. Ana", time: "2h atrás" },
      { id: 2, type: "plan", text: "Plano alimentar atualizado", time: "1 dia atrás" },
      { id: 3, type: "consultation", text: "Consulta confirmada para amanhã", time: "2 dias atrás" },
    ],
    stats: {
      weight: "68.5 kg",
      weightChange: "-2.3 kg",
      bmi: "22.1",
      planAdherence: "85%",
    },
  }

  return (
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-2">Olá, {mockData.patient.name}! 👋</h1>
              <p className="text-blue-100">Como está sua jornada nutricional hoje?</p>
            </div>
            <Avatar className="h-16 w-16 border-2 border-white">
              <AvatarImage src={mockData.patient.avatar || "/placeholder.svg"} />
              <AvatarFallback>MS</AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{mockData.stats.weight}</div>
              <div className="text-sm text-gray-500">Peso Atual</div>
              <div className="text-xs text-green-600 flex items-center justify-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1" />
                {mockData.stats.weightChange}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{mockData.stats.bmi}</div>
              <div className="text-sm text-gray-500">IMC</div>
              <div className="text-xs text-green-600">Normal</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{mockData.stats.planAdherence}</div>
              <div className="text-sm text-gray-500">Adesão</div>
              <div className="text-xs text-green-600">Excelente</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">12</div>
              <div className="text-sm text-gray-500">Dias</div>
              <div className="text-xs text-blue-600">Sequência</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Next Consultation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Próxima Consulta
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="/caring-doctor.png" />
                    <AvatarFallback>DA</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">Dra. Ana Nutricionista</p>
                    <p className="text-sm text-gray-500">Nutricionista Esportiva</p>
                  </div>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-blue-700">
                    <Clock className="w-4 h-4" />
                    <span className="font-medium">{mockData.patient.nextConsultation}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    Entrar na Consulta
                  </Button>
                  <Button size="sm" variant="outline">
                    Reagendar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Current Plan */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Plano Alimentar Atual
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">{mockData.patient.currentPlan}</h3>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    {mockData.patient.planStatus}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600">
                  Plano focado em emagrecimento saudável com manutenção da massa muscular.
                </p>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-sm">
                    <div className="flex justify-between mb-1">
                      <span>Progresso desta semana</span>
                      <span className="font-medium">85%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "85%" }}></div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1" asChild>
                    <Link href="/app/patient/meal-plan">Ver Plano</Link>
                  </Button>
                  <Button size="sm" variant="outline">
                    Baixar PDF
                  </Button>
                </div>
              </div>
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
                <Link href="/app/patient/meal-log">
                  <Camera className="w-6 h-6" />
                  <span className="text-sm">Registrar Refeição</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent" asChild>
                <Link href="/app/patient/chat">
                  <MessageCircle className="w-6 h-6" />
                  <span className="text-sm">Chat Nutricionista</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent" asChild>
                <Link href="/app/patient/progress">
                  <TrendingUp className="w-6 h-6" />
                  <span className="text-sm">Ver Progresso</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent" asChild>
                <Link href="/app/patient/appointments">
                  <Calendar className="w-6 h-6" />
                  <span className="text-sm">Agendar Consulta</span>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-blue-600" />
              Notificações Recentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockData.notifications.map((notification) => (
                <div key={notification.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="mt-1">
                    {notification.type === "message" && <MessageCircle className="w-4 h-4 text-blue-600" />}
                    {notification.type === "plan" && <FileText className="w-4 h-4 text-green-600" />}
                    {notification.type === "consultation" && <Calendar className="w-4 h-4 text-purple-600" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{notification.text}</p>
                    <p className="text-xs text-gray-500">{notification.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="link" className="w-full mt-3 text-blue-600">
              Ver todas as notificações
            </Button>
          </CardContent>
        </Card>
      </div>
  )
}
