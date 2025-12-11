"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

import { TrendingUp, TrendingDown, Target, Calendar, Award, Camera } from "lucide-react"

export default function PatientProgress() {
  const mockData = {
    overview: {
      startWeight: 72.5,
      currentWeight: 68.5,
      goalWeight: 65,
      weightLoss: 4,
      timeframe: "3 meses",
      bmiStart: 26.6,
      bmiCurrent: 22.1,
      bodyFatStart: 28,
      bodyFatCurrent: 23,
    },
    weeklyData: [
      { week: "Sem 1", weight: 72.5, bodyFat: 28, muscle: 32 },
      { week: "Sem 2", weight: 71.8, bodyFat: 27.5, muscle: 32.5 },
      { week: "Sem 3", weight: 71.2, bodyFat: 27, muscle: 33 },
      { week: "Sem 4", weight: 70.5, bodyFat: 26.5, muscle: 33.5 },
      { week: "Sem 5", weight: 69.8, bodyFat: 26, muscle: 34 },
      { week: "Sem 6", weight: 69.2, bodyFat: 25.5, muscle: 34.5 },
      { week: "Sem 7", weight: 68.8, bodyFat: 25, muscle: 35 },
      { week: "Sem 8", weight: 68.5, bodyFat: 24.5, muscle: 35.5 },
      { week: "Sem 9", weight: 68.2, bodyFat: 24, muscle: 36 },
      { week: "Sem 10", weight: 68.0, bodyFat: 23.5, muscle: 36.5 },
      { week: "Sem 11", weight: 68.1, bodyFat: 23.2, muscle: 37 },
      { week: "Sem 12", weight: 68.5, bodyFat: 23, muscle: 37 },
    ],
    achievements: [
      { title: "Primeira Meta Alcançada", description: "Perdeu os primeiros 2kg", date: "2024-12-15", icon: "🎯" },
      {
        title: "Consistência Exemplar",
        description: "15 dias seguidos seguindo o plano",
        date: "2024-12-28",
        icon: "🔥",
      },
      { title: "Melhora na Composição", description: "Ganhou 2kg de massa muscular", date: "2025-01-10", icon: "💪" },
      { title: "Meta de Hidratação", description: "7 dias consecutivos bebendo 2.5L", date: "2025-01-15", icon: "💧" },
    ],
    photos: [
      { date: "2024-10-01", type: "Antes", url: "/before-photo.png" },
      { date: "2024-12-01", type: "2 meses", url: "/progress-photo.png" },
      { date: "2025-01-01", type: "3 meses", url: "/current-photo.png" },
    ],
  }

  const progressToGoal =
    ((mockData.overview.startWeight - mockData.overview.currentWeight) /
      (mockData.overview.startWeight - mockData.overview.goalWeight)) *
    100

  return (
    
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Meu Progresso</h1>
          <Badge className="bg-green-100 text-green-700">{mockData.overview.weightLoss}kg perdidos</Badge>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingDown className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-green-600">{mockData.overview.currentWeight}kg</div>
              <div className="text-sm text-gray-500">Peso Atual</div>
              <div className="text-xs text-green-600 mt-1">-{mockData.overview.weightLoss}kg</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-blue-600">{mockData.overview.goalWeight}kg</div>
              <div className="text-sm text-gray-500">Meta</div>
              <div className="text-xs text-blue-600 mt-1">
                Faltam {(mockData.overview.currentWeight - mockData.overview.goalWeight).toFixed(1)}kg
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-purple-600">{mockData.overview.bmiCurrent}</div>
              <div className="text-sm text-gray-500">IMC Atual</div>
              <div className="text-xs text-purple-600 mt-1">Normal</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Calendar className="w-6 h-6 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-orange-600">{mockData.overview.timeframe}</div>
              <div className="text-sm text-gray-500">Jornada</div>
              <div className="text-xs text-orange-600 mt-1">Em progresso</div>
            </CardContent>
          </Card>
        </div>

        {/* Progress to Goal */}
        <Card>
          <CardHeader>
            <CardTitle>Progresso para a Meta</CardTitle>
            <CardDescription>Você já alcançou {progressToGoal.toFixed(0)}% do seu objetivo</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Progress value={progressToGoal} className="h-3" />
              <div className="flex justify-between text-sm text-gray-600">
                <span>Peso inicial: {mockData.overview.startWeight}kg</span>
                <span>Meta: {mockData.overview.goalWeight}kg</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="charts" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="charts">Gráficos</TabsTrigger>
            <TabsTrigger value="achievements">Conquistas</TabsTrigger>
            <TabsTrigger value="photos">Fotos</TabsTrigger>
          </TabsList>

          <TabsContent value="charts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Evolução Semanal</CardTitle>
                <CardDescription>Acompanhe sua evolução ao longo das semanas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockData.weeklyData.slice(-6).map((data, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <p className="font-medium">{data.week}</p>
                        </div>
                      </div>
                      <div className="flex gap-6 text-sm">
                        <div className="text-center">
                          <p className="font-medium text-blue-600">{data.weight}kg</p>
                          <p className="text-gray-500">Peso</p>
                        </div>
                        <div className="text-center">
                          <p className="font-medium text-red-600">{data.bodyFat}%</p>
                          <p className="text-gray-500">Gordura</p>
                        </div>
                        <div className="text-center">
                          <p className="font-medium text-green-600">{data.muscle}%</p>
                          <p className="text-gray-500">Músculo</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-600" />
                  Suas Conquistas
                </CardTitle>
                <CardDescription>Celebre cada marco da sua jornada</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockData.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 bg-yellow-50 rounded-lg">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-yellow-900">{achievement.title}</h3>
                        <p className="text-sm text-yellow-700">{achievement.description}</p>
                        <p className="text-xs text-yellow-600 mt-1">
                          {new Date(achievement.date).toLocaleDateString("pt-BR")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="photos" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="w-5 h-5 text-blue-600" />
                  Evolução Fotográfica
                </CardTitle>
                <CardDescription>Veja sua transformação visual ao longo do tempo</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {mockData.photos.map((photo, index) => (
                    <div key={index} className="text-center space-y-3">
                      <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden">
                        <img
                          src={photo.url || "/placeholder.svg"}
                          alt={`Foto ${photo.type}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium">{photo.type}</p>
                        <p className="text-sm text-gray-600">{new Date(photo.date).toLocaleDateString("pt-BR")}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 text-center">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Adicionar Nova Foto
                  </button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    
  )
}
