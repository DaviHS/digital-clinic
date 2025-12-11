"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { Plus, Edit, Trash2, Users, Calendar, Trophy, Target, Droplets, Apple } from "lucide-react"

export default function ProfessionalChallenges() {
  const [showCreateChallenge, setShowCreateChallenge] = useState(false)

  const mockData = {
    activeChallenges: [
      {
        id: 1,
        title: "Desafio 21 Dias Sem Açúcar",
        description: "Elimine o açúcar refinado da sua dieta por 21 dias",
        participants: 156,
        duration: "21 dias",
        status: "Ativo",
        startDate: "2025-01-01",
        endDate: "2025-01-21",
        completionRate: 65,
        reward: "Consulta extra gratuita",
      },
      {
        id: 2,
        title: "Hidratação Perfeita",
        description: "Beba 2.5L de água por 7 dias consecutivos",
        participants: 89,
        duration: "7 dias",
        status: "Ativo",
        startDate: "2025-01-15",
        endDate: "2025-01-22",
        completionRate: 78,
        reward: "Badge Hidratação Master",
      },
    ],
    completedChallenges: [
      {
        id: 3,
        title: "Primeira Semana Perfeita",
        description: "Seguir o plano alimentar por 7 dias consecutivos",
        participants: 234,
        duration: "7 dias",
        status: "Concluído",
        completionRate: 82,
        endDate: "2024-12-31",
      },
      {
        id: 4,
        title: "5 Porções de Vegetais",
        description: "Consumir 5 porções de vegetais diariamente por 14 dias",
        participants: 178,
        duration: "14 dias",
        status: "Concluído",
        completionRate: 71,
        endDate: "2024-12-15",
      },
    ],
    templates: [
      {
        id: 1,
        name: "Template Hidratação",
        description: "Desafio focado no consumo adequado de água",
        category: "Hidratação",
        icon: Droplets,
        color: "blue",
      },
      {
        id: 2,
        name: "Template Vegetais",
        description: "Desafio para aumentar consumo de vegetais",
        category: "Alimentação",
        icon: Apple,
        color: "green",
      },
      {
        id: 3,
        name: "Template Atividade",
        description: "Desafio combinando nutrição e exercício",
        category: "Lifestyle",
        icon: Target,
        color: "purple",
      },
    ],
    stats: {
      totalChallenges: 15,
      activeChallenges: 2,
      totalParticipants: 1250,
      averageCompletion: 74,
    },
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Ativo":
        return "bg-green-100 text-green-700"
      case "Concluído":
        return "bg-blue-100 text-blue-700"
      case "Rascunho":
        return "bg-yellow-100 text-yellow-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Desafios Nutricionais</h1>
          <Dialog open={showCreateChallenge} onOpenChange={setShowCreateChallenge}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Criar Desafio
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle>Criar Novo Desafio</DialogTitle>
                <DialogDescription>Crie um desafio motivacional para seus pacientes</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Título do Desafio</label>
                  <Input placeholder="Ex: Desafio 30 Dias Sem Açúcar" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Descrição</label>
                  <Textarea placeholder="Descreva o objetivo e as regras do desafio" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Duração</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a duração" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7">7 dias</SelectItem>
                        <SelectItem value="14">14 dias</SelectItem>
                        <SelectItem value="21">21 dias</SelectItem>
                        <SelectItem value="30">30 dias</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Categoria</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a categoria" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hydration">Hidratação</SelectItem>
                        <SelectItem value="nutrition">Alimentação</SelectItem>
                        <SelectItem value="lifestyle">Lifestyle</SelectItem>
                        <SelectItem value="exercise">Exercício</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Recompensa</label>
                  <Input placeholder="Ex: Badge especial, consulta gratuita, desconto" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Regras e Instruções</label>
                  <Textarea placeholder="Detalhe as regras e como participar do desafio" />
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={() => setShowCreateChallenge(false)}>
                    Criar Desafio
                  </Button>
                  <Button variant="outline" onClick={() => setShowCreateChallenge(false)}>
                    Salvar Rascunho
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
              <div className="text-2xl font-bold text-blue-600">{mockData.stats.totalChallenges}</div>
              <div className="text-sm text-gray-500">Total de Desafios</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{mockData.stats.activeChallenges}</div>
              <div className="text-sm text-gray-500">Ativos</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">{mockData.stats.totalParticipants}</div>
              <div className="text-sm text-gray-500">Participantes</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">{mockData.stats.averageCompletion}%</div>
              <div className="text-sm text-gray-500">Taxa de Conclusão</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="active" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="active">Desafios Ativos</TabsTrigger>
            <TabsTrigger value="completed">Concluídos</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4">
            {mockData.activeChallenges.map((challenge) => (
              <Card key={challenge.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-3">
                      <div>
                        <h3 className="font-semibold text-lg">{challenge.title}</h3>
                        <p className="text-gray-600">{challenge.description}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge className={getStatusColor(challenge.status)}>{challenge.status}</Badge>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Users className="w-4 h-4" />
                          <span>{challenge.participants} participantes</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Calendar className="w-4 h-4" />
                          <span>{challenge.duration}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Taxa de conclusão</span>
                          <span>{challenge.completionRate}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${challenge.completionRate}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="p-3 bg-yellow-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <Trophy className="w-4 h-4 text-yellow-600" />
                          <span className="text-sm font-medium text-yellow-900">Recompensa:</span>
                          <span className="text-sm text-yellow-700">{challenge.reward}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button size="sm" variant="outline">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            {mockData.completedChallenges.map((challenge) => (
              <Card key={challenge.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-3">
                      <div>
                        <h3 className="font-semibold">{challenge.title}</h3>
                        <p className="text-sm text-gray-600">{challenge.description}</p>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <Badge className={getStatusColor(challenge.status)}>{challenge.status}</Badge>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{challenge.participants} participantes</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Finalizado em {new Date(challenge.endDate).toLocaleDateString("pt-BR")}</span>
                        </div>
                        <span>Taxa de conclusão: {challenge.completionRate}%</span>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Ver Relatório
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="templates" className="space-y-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockData.templates.map((template) => {
                const IconComponent = template.icon
                return (
                  <Card key={template.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 bg-${template.color}-100 rounded-lg`}>
                            <IconComponent className={`w-6 h-6 text-${template.color}-600`} />
                          </div>
                          <div>
                            <h3 className="font-semibold">{template.name}</h3>
                            <Badge variant="outline" className="text-xs">
                              {template.category}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600">{template.description}</p>
                        <div className="flex gap-2">
                          <Button size="sm" className="flex-1">
                            Usar Template
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
            <Card className="border-dashed border-2 border-gray-300">
              <CardContent className="p-6 text-center">
                <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <h3 className="font-medium mb-2">Criar Novo Template</h3>
                <p className="text-sm text-gray-600 mb-4">Crie um template reutilizável para desafios</p>
                <Button>Criar Template</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    
  )
}
