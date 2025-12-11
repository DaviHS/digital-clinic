"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { Plus, Search, Edit, Copy, Trash2, FileText, Users, Calendar, Zap } from "lucide-react"

export default function ProfessionalMealPlans() {
  const [showCreatePlan, setShowCreatePlan] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  const mockData = {
    activePlans: [
      {
        id: 1,
        name: "Plano de Emagrecimento - Maria Silva",
        patient: "Maria Silva",
        avatar: "/diverse-woman-portrait.png",
        goal: "Emagrecimento",
        calories: 1800,
        duration: "8 semanas",
        startDate: "2025-01-01",
        status: "Ativo",
        adherence: 85,
        lastUpdate: "2025-01-15",
      },
      {
        id: 2,
        name: "Plano de Ganho de Massa - João Santos",
        patient: "João Santos",
        avatar: "/placeholder.svg",
        goal: "Ganho de massa",
        calories: 2500,
        duration: "12 semanas",
        startDate: "2024-12-15",
        status: "Ativo",
        adherence: 78,
        lastUpdate: "2025-01-10",
      },
      {
        id: 3,
        name: "Plano de Manutenção - Ana Costa",
        patient: "Ana Costa",
        avatar: "/placeholder.svg",
        goal: "Manutenção",
        calories: 2000,
        duration: "4 semanas",
        startDate: "2025-01-08",
        status: "Revisão",
        adherence: 65,
        lastUpdate: "2025-01-12",
      },
    ],
    templates: [
      {
        id: 1,
        name: "Template Emagrecimento Feminino",
        description: "Plano base para emagrecimento saudável - mulheres",
        calories: "1600-1800",
        category: "Emagrecimento",
        usageCount: 12,
      },
      {
        id: 2,
        name: "Template Ganho de Massa Masculino",
        description: "Plano para hipertrofia muscular - homens",
        calories: "2400-2800",
        category: "Ganho de massa",
        usageCount: 8,
      },
      {
        id: 3,
        name: "Template Atleta Endurance",
        description: "Plano para esportes de resistência",
        calories: "2800-3200",
        category: "Performance",
        usageCount: 5,
      },
    ],
    stats: {
      totalPlans: 45,
      activePlans: 38,
      templatesCreated: 15,
      averageAdherence: 82,
    },
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Ativo":
        return "bg-green-100 text-green-700"
      case "Revisão":
        return "bg-yellow-100 text-yellow-700"
      case "Pausado":
        return "bg-gray-100 text-gray-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getGoalColor = (goal: string) => {
    switch (goal) {
      case "Emagrecimento":
        return "bg-red-100 text-red-700"
      case "Ganho de massa":
        return "bg-blue-100 text-blue-700"
      case "Manutenção":
        return "bg-purple-100 text-purple-700"
      case "Performance":
        return "bg-orange-100 text-orange-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Planos Alimentares</h1>
          <Dialog open={showCreatePlan} onOpenChange={setShowCreatePlan}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Criar Plano
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle>Criar Novo Plano Alimentar</DialogTitle>
                <DialogDescription>Configure um plano personalizado para seu paciente</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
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
                    <Label>Template Base</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Escolha um template" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="emagrecimento">Template Emagrecimento</SelectItem>
                        <SelectItem value="ganho">Template Ganho de Massa</SelectItem>
                        <SelectItem value="manutencao">Template Manutenção</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Nome do Plano</Label>
                  <Input placeholder="Ex: Plano de Emagrecimento - Maria Silva" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Objetivo</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Objetivo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="emagrecimento">Emagrecimento</SelectItem>
                        <SelectItem value="ganho">Ganho de Massa</SelectItem>
                        <SelectItem value="manutencao">Manutenção</SelectItem>
                        <SelectItem value="performance">Performance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Calorias Diárias</Label>
                    <Input type="number" placeholder="1800" />
                  </div>
                  <div className="space-y-2">
                    <Label>Duração (semanas)</Label>
                    <Input type="number" placeholder="8" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Proteínas (g)</Label>
                    <Input type="number" placeholder="120" />
                  </div>
                  <div className="space-y-2">
                    <Label>Carboidratos (g)</Label>
                    <Input type="number" placeholder="180" />
                  </div>
                  <div className="space-y-2">
                    <Label>Gorduras (g)</Label>
                    <Input type="number" placeholder="80" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Observações</Label>
                  <Textarea placeholder="Observações especiais, restrições alimentares, etc." />
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={() => setShowCreatePlan(false)}>
                    Criar Plano
                  </Button>
                  <Button variant="outline" onClick={() => setShowCreatePlan(false)}>
                    Cancelar
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{mockData.stats.totalPlans}</div>
              <div className="text-sm text-gray-500">Total de Planos</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{mockData.stats.activePlans}</div>
              <div className="text-sm text-gray-500">Planos Ativos</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">{mockData.stats.templatesCreated}</div>
              <div className="text-sm text-gray-500">Templates Criados</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">{mockData.stats.averageAdherence}%</div>
              <div className="text-sm text-gray-500">Adesão Média</div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Buscar planos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <Tabs defaultValue="active" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="active">Planos Ativos</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4">
            {mockData.activePlans.map((plan) => (
              <Card key={plan.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={plan.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {plan.patient
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-2">
                        <div>
                          <h3 className="font-semibold">{plan.name}</h3>
                          <p className="text-sm text-gray-600">Paciente: {plan.patient}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getGoalColor(plan.goal)}>{plan.goal}</Badge>
                          <Badge className={getStatusColor(plan.status)}>{plan.status}</Badge>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Zap className="w-4 h-4 text-blue-600" />
                            <span>{plan.calories} kcal/dia</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4 text-green-600" />
                            <span>{plan.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4 text-purple-600" />
                            <span>Adesão: {plan.adherence}%</span>
                          </div>
                          <div className="text-gray-500">
                            Atualizado: {new Date(plan.lastUpdate).toLocaleDateString("pt-BR")}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button size="sm" variant="outline">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <FileText className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600">
                        Iniciado em {new Date(plan.startDate).toLocaleDateString("pt-BR")}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Ver Detalhes
                        </Button>
                        <Button size="sm">Editar Plano</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="templates" className="space-y-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockData.templates.map((template) => (
                <Card key={template.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold mb-2">{template.name}</h3>
                        <p className="text-sm text-gray-600">{template.description}</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Calorias:</span>
                          <span className="font-medium">{template.calories}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Categoria:</span>
                          <Badge className={getGoalColor(template.category)}>{template.category}</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Usado:</span>
                          <span className="font-medium">{template.usageCount}x</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          Usar Template
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card className="border-dashed border-2 border-gray-300">
              <CardContent className="p-6 text-center">
                <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <h3 className="font-medium mb-2">Criar Novo Template</h3>
                <p className="text-sm text-gray-600 mb-4">Crie um template reutilizável para seus planos</p>
                <Button>Criar Template</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    
  )
}
