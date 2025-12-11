"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

import { TrendingUp, TrendingDown, Target, Calendar, FileText, AlertCircle } from "lucide-react"

export default function ProfessionalAssessments() {
  const mockData = {
    pendingReviews: [
      {
        id: 1,
        patient: "Maria Silva",
        avatar: "/diverse-woman-portrait.png",
        type: "Progresso Mensal",
        date: "2025-01-15",
        weightLoss: 2.3,
        adherence: 85,
        status: "pending",
      },
      {
        id: 2,
        patient: "João Santos",
        avatar: "/placeholder.svg",
        type: "Avaliação Inicial",
        date: "2025-01-14",
        weightGain: 1.5,
        adherence: 78,
        status: "pending",
      },
    ],
    recentAssessments: [
      {
        id: 3,
        patient: "Ana Costa",
        avatar: "/placeholder.svg",
        type: "Progresso Semanal",
        date: "2025-01-12",
        weightChange: -0.8,
        adherence: 65,
        status: "reviewed",
        feedback: "Progresso dentro do esperado, manter o plano atual",
      },
      {
        id: 4,
        patient: "Carlos Lima",
        avatar: "/placeholder.svg",
        type: "Reavaliação",
        date: "2025-01-10",
        weightChange: 0.2,
        adherence: 45,
        status: "reviewed",
        feedback: "Necessário ajustar estratégia, baixa adesão ao plano",
      },
    ],
    progressStats: {
      totalAssessments: 156,
      pendingReviews: 8,
      averageWeightLoss: 1.2,
      averageAdherence: 78,
    },
    patientProgress: [
      {
        patient: "Maria Silva",
        avatar: "/diverse-woman-portrait.png",
        startWeight: 72.5,
        currentWeight: 68.5,
        goalWeight: 65,
        progress: 80,
        trend: "down",
      },
      {
        patient: "João Santos",
        avatar: "/placeholder.svg",
        startWeight: 68,
        currentWeight: 75.2,
        goalWeight: 78,
        progress: 72,
        trend: "up",
      },
      {
        patient: "Ana Costa",
        avatar: "/placeholder.svg",
        startWeight: 85,
        currentWeight: 82.1,
        goalWeight: 75,
        progress: 29,
        trend: "down",
      },
    ],
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700"
      case "reviewed":
        return "bg-green-100 text-green-700"
      case "attention":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Avaliações e Progresso</h1>
          <Button>
            <FileText className="w-4 h-4 mr-2" />
            Gerar Relatório
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{mockData.progressStats.totalAssessments}</div>
              <div className="text-sm text-gray-500">Total de Avaliações</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-yellow-600">{mockData.progressStats.pendingReviews}</div>
              <div className="text-sm text-gray-500">Pendentes</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{mockData.progressStats.averageWeightLoss}kg</div>
              <div className="text-sm text-gray-500">Perda Média</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">{mockData.progressStats.averageAdherence}%</div>
              <div className="text-sm text-gray-500">Adesão Média</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="pending">Pendentes</TabsTrigger>
            <TabsTrigger value="progress">Progresso Geral</TabsTrigger>
            <TabsTrigger value="history">Histórico</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600" />
                  Avaliações Pendentes
                </CardTitle>
                <CardDescription>Relatórios de progresso aguardando sua análise</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockData.pendingReviews.map((review) => (
                    <div key={review.id} className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={review.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {review.patient
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold">{review.patient}</h3>
                          <p className="text-sm text-gray-600">{review.type}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(review.date).toLocaleDateString("pt-BR")}
                            </div>
                            <div className="flex items-center gap-1">
                              {review.weightLoss ? (
                                <>
                                  <TrendingDown className="w-4 h-4 text-green-600" />
                                  <span className="text-green-600">-{review.weightLoss}kg</span>
                                </>
                              ) : (
                                <>
                                  <TrendingUp className="w-4 h-4 text-blue-600" />
                                  <span className="text-blue-600">+{review.weightGain}kg</span>
                                </>
                              )}
                            </div>
                            <div>Adesão: {review.adherence}%</div>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Ver Detalhes
                        </Button>
                        <Button size="sm">Avaliar</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-600" />
                  Progresso dos Pacientes
                </CardTitle>
                <CardDescription>Acompanhe o progresso em direção às metas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {mockData.patientProgress.map((patient, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={patient.avatar || "/placeholder.svg"} />
                            <AvatarFallback>
                              {patient.patient
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-medium">{patient.patient}</h3>
                            <p className="text-sm text-gray-600">
                              {patient.startWeight}kg → {patient.currentWeight}kg (Meta: {patient.goalWeight}kg)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {patient.trend === "down" ? (
                            <TrendingDown className="w-5 h-5 text-green-600" />
                          ) : (
                            <TrendingUp className="w-5 h-5 text-blue-600" />
                          )}
                          <span className="font-medium">{patient.progress}%</span>
                        </div>
                      </div>
                      <Progress value={patient.progress} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            {mockData.recentAssessments.map((assessment) => (
              <Card key={assessment.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={assessment.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {assessment.patient
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-2">
                        <div>
                          <h3 className="font-semibold">{assessment.patient}</h3>
                          <p className="text-sm text-gray-600">{assessment.type}</p>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(assessment.date).toLocaleDateString("pt-BR")}
                          </div>
                          <div className="flex items-center gap-1">
                            {assessment.weightChange < 0 ? (
                              <>
                                <TrendingDown className="w-4 h-4 text-green-600" />
                                <span className="text-green-600">{assessment.weightChange}kg</span>
                              </>
                            ) : (
                              <>
                                <TrendingUp className="w-4 h-4 text-blue-600" />
                                <span className="text-blue-600">+{assessment.weightChange}kg</span>
                              </>
                            )}
                          </div>
                          <div>Adesão: {assessment.adherence}%</div>
                        </div>
                        {assessment.feedback && (
                          <div className="p-3 bg-blue-50 rounded-lg">
                            <p className="text-sm text-blue-900">{assessment.feedback}</p>
                          </div>
                        )}
                      </div>
                    </div>
                    <Badge className={getStatusColor(assessment.status)}>
                      {assessment.status === "reviewed" ? "Avaliado" : "Pendente"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    
  )
}
