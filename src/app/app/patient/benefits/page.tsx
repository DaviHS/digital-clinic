"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Gift, Star, Trophy, Crown, Zap, Heart } from "lucide-react"

export default function BenefitsPage() {
  const currentPlan = {
    name: "Premium",
    level: "Ouro",
    points: 2450,
    nextLevel: 3000,
    benefits: [
      "Consultas ilimitadas",
      "Chat 24/7 com nutricionista",
      "Planos personalizados",
      "Conteúdo exclusivo",
      "Desconto em suplementos",
    ],
  }

  const availableRewards = [
    {
      id: 1,
      name: "Consulta Extra",
      description: "Uma consulta adicional gratuita",
      points: 500,
      icon: Heart,
      available: true,
    },
    {
      id: 2,
      name: "E-book Receitas",
      description: "Livro digital com 50 receitas saudáveis",
      points: 800,
      icon: Gift,
      available: true,
    },
    {
      id: 3,
      name: "Desconto 20%",
      description: "20% de desconto em suplementos",
      points: 1200,
      icon: Star,
      available: true,
    },
    {
      id: 4,
      name: "Plano VIP",
      description: "Upgrade para plano VIP por 1 mês",
      points: 2000,
      icon: Crown,
      available: true,
    },
    {
      id: 5,
      name: "Avaliação Premium",
      description: "Avaliação completa com bioimpedância",
      points: 3000,
      icon: Trophy,
      available: false,
    },
  ]

  const achievements = [
    {
      name: "Primeira Semana",
      description: "Completou a primeira semana de acompanhamento",
      earned: true,
      date: "15/01/2025",
    },
    {
      name: "Meta Atingida",
      description: "Atingiu a meta de peso do primeiro mês",
      earned: true,
      date: "28/01/2025",
    },
    {
      name: "Consistência",
      description: "30 dias seguidos registrando refeições",
      earned: true,
      date: "10/02/2025",
    },
    {
      name: "Hidratação",
      description: "Meta de hidratação por 7 dias consecutivos",
      earned: false,
      progress: 5,
    },
  ]

  const progressToNext = (currentPlan.points / currentPlan.nextLevel) * 100

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Benefícios e Recompensas</h1>
        <p className="text-gray-600 mt-2">Acompanhe seus pontos e conquiste recompensas incríveis</p>
      </div>

      {/* Status Atual */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-yellow-500" />
            Plano {currentPlan.name} - Nível {currentPlan.level}
          </CardTitle>
          <CardDescription>
            Você tem {currentPlan.points} pontos de {currentPlan.nextLevel} para o próximo nível
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Progresso para Platina</span>
              <span>
                {currentPlan.points}/{currentPlan.nextLevel}
              </span>
            </div>
            <Progress value={progressToNext} className="h-2" />
          </div>

          <div>
            <h4 className="font-medium mb-2">Benefícios Ativos:</h4>
            <div className="flex flex-wrap gap-2">
              {currentPlan.benefits.map((benefit, index) => (
                <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-700">
                  {benefit}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recompensas Disponíveis */}
      <Card>
        <CardHeader>
          <CardTitle>Recompensas Disponíveis</CardTitle>
          <CardDescription>Use seus pontos para resgatar benefícios exclusivos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {availableRewards.map((reward) => (
              <Card key={reward.id} className={`${!reward.available ? "opacity-50" : ""}`}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <reward.icon className="w-8 h-8 text-blue-600" />
                    <Badge variant={reward.available ? "default" : "secondary"}>{reward.points} pts</Badge>
                  </div>
                  <h4 className="font-medium mb-1">{reward.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{reward.description}</p>
                  <Button
                    size="sm"
                    className="w-full"
                    disabled={!reward.available || currentPlan.points < reward.points}
                  >
                    {reward.available ? "Resgatar" : "Indisponível"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Conquistas */}
      <Card>
        <CardHeader>
          <CardTitle>Conquistas</CardTitle>
          <CardDescription>Suas conquistas e progresso em desafios</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-center gap-4 p-3 rounded-lg border">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    achievement.earned ? "bg-green-100" : "bg-gray-100"
                  }`}
                >
                  {achievement.earned ? (
                    <Trophy className="w-5 h-5 text-green-600" />
                  ) : (
                    <Zap className="w-5 h-5 text-gray-400" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{achievement.name}</h4>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                  {achievement.earned ? (
                    <p className="text-xs text-green-600 mt-1">Conquistado em {achievement.date}</p>
                  ) : (
                    achievement.progress && (
                      <div className="mt-2">
                        <Progress value={(achievement.progress / 7) * 100} className="h-1" />
                        <p className="text-xs text-gray-500 mt-1">{achievement.progress}/7 dias</p>
                      </div>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
