"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { Search, Plus, Eye, MessageCircle, Calendar, TrendingUp, AlertCircle } from "lucide-react"

export default function ProfessionalPatients() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showPatientDetails, setShowPatientDetails] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState(null)

  const mockData = {
    patients: [
      {
        id: 1,
        name: "Maria Silva",
        email: "maria@email.com",
        avatar: "/diverse-woman-portrait.png",
        age: 32,
        plan: "Premium",
        status: "Ativo",
        lastConsultation: "2025-01-15",
        nextConsultation: "2025-01-20",
        progress: "Excelente",
        weight: "68.5kg",
        goal: "Emagrecimento",
        adherence: 85,
        unreadMessages: 2,
      },
      {
        id: 2,
        name: "João Santos",
        email: "joao@email.com",
        avatar: "/placeholder.svg",
        age: 28,
        plan: "Básico",
        status: "Ativo",
        lastConsultation: "2025-01-10",
        nextConsultation: "2025-01-25",
        progress: "Bom",
        weight: "75.2kg",
        goal: "Ganho de massa",
        adherence: 78,
        unreadMessages: 0,
      },
      {
        id: 3,
        name: "Ana Costa",
        email: "ana@email.com",
        avatar: "/placeholder.svg",
        age: 45,
        plan: "Elite",
        status: "Ativo",
        lastConsultation: "2025-01-12",
        nextConsultation: "2025-01-22",
        progress: "Atenção",
        weight: "82.1kg",
        goal: "Emagrecimento",
        adherence: 65,
        unreadMessages: 5,
      },
      {
        id: 4,
        name: "Carlos Lima",
        email: "carlos@email.com",
        avatar: "/placeholder.svg",
        age: 35,
        plan: "Premium",
        status: "Inativo",
        lastConsultation: "2024-12-20",
        nextConsultation: null,
        progress: "Pausado",
        weight: "88.5kg",
        goal: "Manutenção",
        adherence: 45,
        unreadMessages: 1,
      },
    ],
    stats: {
      total: 45,
      active: 38,
      inactive: 7,
      newThisMonth: 8,
    },
  }

  const getProgressColor = (progress: string) => {
    switch (progress) {
      case "Excelente":
        return "bg-green-100 text-green-700"
      case "Bom":
        return "bg-blue-100 text-blue-700"
      case "Atenção":
        return "bg-yellow-100 text-yellow-700"
      case "Pausado":
        return "bg-gray-100 text-gray-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getStatusColor = (status: string) => {
    return status === "Ativo" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
  }

  const filteredPatients = mockData.patients.filter((patient) =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Meus Pacientes</h1>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Novo Paciente
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{mockData.stats.total}</div>
              <div className="text-sm text-gray-500">Total de Pacientes</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{mockData.stats.active}</div>
              <div className="text-sm text-gray-500">Ativos</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-red-600">{mockData.stats.inactive}</div>
              <div className="text-sm text-gray-500">Inativos</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">{mockData.stats.newThisMonth}</div>
              <div className="text-sm text-gray-500">Novos este Mês</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Buscar pacientes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filtrar por status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="active">Ativos</SelectItem>
              <SelectItem value="inactive">Inativos</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filtrar por plano" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os Planos</SelectItem>
              <SelectItem value="basic">Básico</SelectItem>
              <SelectItem value="premium">Premium</SelectItem>
              <SelectItem value="elite">Elite</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="list" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="list">Lista de Pacientes</TabsTrigger>
            <TabsTrigger value="priority">Prioridade</TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="space-y-4">
            {filteredPatients.map((patient) => (
              <Card key={patient.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={patient.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {patient.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        {patient.unreadMessages > 0 && (
                          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                            {patient.unreadMessages}
                          </div>
                        )}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{patient.name}</h3>
                          <Badge className={getStatusColor(patient.status)}>{patient.status}</Badge>
                          <Badge variant="outline">{patient.plan}</Badge>
                        </div>
                        <p className="text-sm text-gray-600">
                          {patient.email} • {patient.age} anos
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>Peso: {patient.weight}</span>
                          <span>Meta: {patient.goal}</span>
                          <span>Adesão: {patient.adherence}%</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getProgressColor(patient.progress)}>{patient.progress}</Badge>
                      <div className="flex gap-1">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageCircle className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Calendar className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <TrendingUp className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Última consulta:</span>
                      <p className="font-medium">{new Date(patient.lastConsultation).toLocaleDateString("pt-BR")}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Próxima consulta:</span>
                      <p className="font-medium">
                        {patient.nextConsultation
                          ? new Date(patient.nextConsultation).toLocaleDateString("pt-BR")
                          : "Não agendada"}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-500">Progresso:</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${patient.adherence}%` }}
                          ></div>
                        </div>
                        <span className="font-medium">{patient.adherence}%</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-500">Mensagens:</span>
                      <p className="font-medium">
                        {patient.unreadMessages > 0 ? `${patient.unreadMessages} não lidas` : "Todas lidas"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="priority" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  Pacientes que Precisam de Atenção
                </CardTitle>
                <CardDescription>Pacientes com baixa adesão ou sem consulta há muito tempo</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockData.patients
                    .filter((p) => p.adherence < 70 || p.progress === "Atenção")
                    .map((patient) => (
                      <div key={patient.id} className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={patient.avatar || "/placeholder.svg"} />
                            <AvatarFallback>
                              {patient.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-medium">{patient.name}</h3>
                            <p className="text-sm text-red-600">
                              Adesão: {patient.adherence}% • {patient.progress}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm">Entrar em Contato</Button>
                          <Button size="sm" variant="outline">
                            Agendar Consulta
                          </Button>
                        </div>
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
