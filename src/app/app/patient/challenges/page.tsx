"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { Trophy, Target, Calendar, Users, Droplets, Apple, Clock } from "lucide-react"

export default function PatientChallenges() {
  const mockData = {
    activeChallenge: {
      id: 1,
      title: "Desafio 21 Dias Sem Açúcar",
      description: "Elimine o açúcar refinado da sua dieta por 21 dias",
      progress: 65,
      daysCompleted: 14,
      totalDays: 21,
      reward: "Consulta extra gratuita",
      participants: 156,
      endDate: "2025-02-05",
    },
    availableChallenges: [
      {
        id: 2,
        title: "Hidratação Perfeita",
        description: "Beba 2.5L de água por 7 dias consecutivos",
        duration: "7 dias",
        difficulty: "Fácil",
        reward: "Badge Hidratação Master",
        participants: 89,
        icon: Droplets,
        color: "blue",
      },
      {
        id: 3,
        title: "5 Porções de Vegetais",
        description: "Consuma 5 porções de vegetais diariamente por 14 dias",
        duration: "14 dias",
        difficulty: "Médio",
        reward: "Receitas exclusivas",
        participants: 234,
        icon: Apple,
        color: "green",
      },
      {
        id: 4,
        title: "Meal Prep Master",
        description: "Prepare todas as refeições da semana no domingo",
        duration: "4 semanas",
        difficulty: "Difícil",
        reward: "Kit de potes premium",
        participants: 67,
        icon: Target,
        color: "purple",
      },
    ],
    completedChallenges: [
      {
        id: 5,
        title: "Primeira Semana Perfeita",
        description: "Seguiu o plano alimentar por 7 dias consecutivos",
        completedDate: "2024-12-20",
        reward: "Badge Disciplina",
        icon: Trophy,
      },
      {
        id: 6,
        title: "Registro Completo",
        description: "Registrou todas as refeições por 10 dias",
        completedDate: "2025-01-05",
        reward: "Desconto na próxima consulta",
        icon: Calendar,
      },
    ],
    leaderboard: [
      { position: 1, name: "Ana Silva", points: 2450, avatar: "/user1.png" },
      { position: 2, name: "Carlos Santos", points: 2380, avatar: "/user2.png" },
      { position: 3, name: "Maria Silva", points: 2320, avatar: "/diverse-woman-portrait.png", isCurrentUser: true },
      { position: 4, name: "João Oliveira", points: 2280, avatar: "/user4.png" },
      { position: 5, name: "Lucia Costa", points: 2150, avatar: "/user5.png" },
    ],
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Fácil":
        return "bg-green-100 text-green-700"
      case "Médio":
        return "bg-yellow-100 text-yellow-700"
      case "Difícil":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Desafios Nutricionais</h1>
          <Badge className="bg-yellow-100 text-yellow-700">
            <Trophy className="w-4 h-4 mr-1" />
            2.320 pontos
          </Badge>
        </div>

        {/* Active Challenge */}
        {mockData.activeChallenge && (
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-blue-900">{mockData.activeChallenge.title}</CardTitle>
                  <CardDescription className="text-blue-700">{mockData.activeChallenge.description}</CardDescription>
                </div>
                <Badge className="bg-blue-600">Ativo</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progresso</span>
                  <span>
                    {mockData.activeChallenge.daysCompleted}/{mockData.activeChallenge.totalDays} dias
                  </span>
                </div>
                <Progress value={mockData.activeChallenge.progress} className="h-3" />
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-blue-600">{mockData.activeChallenge.daysCompleted}</p>
                  <p className="text-sm text-blue-700">Dias Completos</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-600">{mockData.activeChallenge.participants}</p>
                  <p className="text-sm text-blue-700">Participantes</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-600">
                    {Math.ceil(
                      (new Date(mockData.activeChallenge.endDate).getTime() - new Date().getTime()) /
                        (1000 * 60 * 60 * 24),
                    )}
                  </p>
                  <p className="text-sm text-blue-700">Dias Restantes</p>
                </div>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-900">Recompensa:</span>
                  <span className="text-sm text-yellow-700">{mockData.activeChallenge.reward}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="available" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="available">Disponíveis</TabsTrigger>
            <TabsTrigger value="completed">Concluídos</TabsTrigger>
            <TabsTrigger value="leaderboard">Ranking</TabsTrigger>
          </TabsList>

          <TabsContent value="available" className="space-y-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockData.availableChallenges.map((challenge) => {
                const IconComponent = challenge.icon
                return (
                  <Card key={challenge.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2 bg-${challenge.color}-100 rounded-lg`}>
                          <IconComponent className={`w-6 h-6 text-${challenge.color}-600`} />
                        </div>
                        <Badge className={getDifficultyColor(challenge.difficulty)}>{challenge.difficulty}</Badge>
                      </div>
                      <h3 className="font-semibold mb-2">{challenge.title}</h3>
                      <p className="text-sm text-gray-600 mb-4">{challenge.description}</p>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-gray-500" />
                            <span>{challenge.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4 text-gray-500" />
                            <span>{challenge.participants}</span>
                          </div>
                        </div>
                        <div className="p-2 bg-gray-50 rounded text-sm">
                          <span className="font-medium">Recompensa: </span>
                          <span className="text-gray-600">{challenge.reward}</span>
                        </div>
                        <Button className="w-full">Participar</Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            {mockData.completedChallenges.map((challenge) => {
              const IconComponent = challenge.icon
              return (
                <Card key={challenge.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <IconComponent className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold">{challenge.title}</h3>
                          <Badge className="bg-green-100 text-green-700">Concluído</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{challenge.description}</p>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-gray-500">
                            Concluído em {new Date(challenge.completedDate).toLocaleDateString("pt-BR")}
                          </p>
                          <div className="flex items-center gap-1 text-sm text-yellow-600">
                            <Trophy className="w-4 h-4" />
                            <span>{challenge.reward}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-600" />
                  Ranking Mensal
                </CardTitle>
                <CardDescription>Top 5 participantes mais dedicados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockData.leaderboard.map((user) => (
                    <div
                      key={user.position}
                      className={`flex items-center gap-4 p-3 rounded-lg ${
                        user.isCurrentUser ? "bg-blue-50 border border-blue-200" : "bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                            user.position === 1
                              ? "bg-yellow-500 text-white"
                              : user.position === 2
                                ? "bg-gray-400 text-white"
                                : user.position === 3
                                  ? "bg-orange-500 text-white"
                                  : "bg-gray-200 text-gray-700"
                          }`}
                        >
                          {user.position}
                        </div>
                        <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden">
                          <img
                            src={user.avatar || "/placeholder.svg"}
                            alt={user.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className={`font-medium ${user.isCurrentUser ? "text-blue-900" : ""}`}>
                          {user.name} {user.isCurrentUser && "(Você)"}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{user.points}</p>
                        <p className="text-sm text-gray-500">pontos</p>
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
