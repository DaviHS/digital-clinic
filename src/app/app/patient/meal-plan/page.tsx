"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

import { Download, Clock, Users, Utensils, Apple, Droplets, Zap, CheckCircle2 } from "lucide-react"

export default function PatientMealPlan() {
  const [selectedDay, setSelectedDay] = useState("segunda")

  const mockData = {
    currentPlan: {
      name: "Plano de Emagrecimento Saudável",
      startDate: "2025-01-01",
      duration: "8 semanas",
      calories: "1800 kcal/dia",
      protein: "120g",
      carbs: "180g",
      fat: "80g",
      status: "Ativo",
    },
    weeklyProgress: {
      adherence: 85,
      mealsCompleted: 17,
      totalMeals: 21,
      waterGoal: 2500,
      waterConsumed: 2100,
    },
    weeklyMenu: {
      segunda: {
        breakfast: {
          name: "Café da Manhã Energético",
          time: "07:00",
          calories: 350,
          items: ["2 fatias de pão integral", "1 ovo mexido", "1/2 abacate", "Café com leite desnatado"],
          completed: true,
        },
        lunch: {
          name: "Almoço Balanceado",
          time: "12:00",
          calories: 450,
          items: ["150g peito de frango grelhado", "1 xícara de arroz integral", "Salada verde", "1 colher de azeite"],
          completed: true,
        },
        snack: {
          name: "Lanche da Tarde",
          time: "15:30",
          calories: 200,
          items: ["1 iogurte grego natural", "1 colher de granola", "Frutas vermelhas"],
          completed: false,
        },
        dinner: {
          name: "Jantar Leve",
          time: "19:00",
          calories: 400,
          items: ["150g salmão grelhado", "Legumes refogados", "1 batata doce pequena"],
          completed: false,
        },
      },
      terca: {
        breakfast: {
          name: "Smoothie Proteico",
          time: "07:00",
          calories: 320,
          items: ["1 banana", "1 scoop whey protein", "200ml leite de amêndoas", "1 colher de pasta de amendoim"],
          completed: false,
        },
        lunch: {
          name: "Bowl Nutritivo",
          time: "12:00",
          calories: 480,
          items: ["150g carne magra", "Quinoa", "Brócolis", "Cenoura", "Molho tahine"],
          completed: false,
        },
        snack: {
          name: "Snack Saudável",
          time: "15:30",
          calories: 180,
          items: ["Mix de castanhas", "1 maçã"],
          completed: false,
        },
        dinner: {
          name: "Jantar Mediterrâneo",
          time: "19:00",
          calories: 420,
          items: ["150g peixe branco", "Abobrinha grelhada", "Tomate cereja", "Azeite extra virgem"],
          completed: false,
        },
      },
    },
    supplements: [
      { name: "Whey Protein", dosage: "1 scoop", timing: "Pós-treino", status: "ativo" },
      { name: "Ômega 3", dosage: "1 cápsula", timing: "Almoço", status: "ativo" },
      { name: "Vitamina D", dosage: "2000 UI", timing: "Café da manhã", status: "ativo" },
      { name: "Magnésio", dosage: "400mg", timing: "Jantar", status: "ativo" },
    ],
  }

  const days = [
    { key: "segunda", label: "Segunda" },
    { key: "terca", label: "Terça" },
    { key: "quarta", label: "Quarta" },
    { key: "quinta", label: "Quinta" },
    { key: "sexta", label: "Sexta" },
    { key: "sabado", label: "Sábado" },
    { key: "domingo", label: "Domingo" },
  ]

  const currentDayMeals =
    mockData.weeklyMenu[selectedDay as keyof typeof mockData.weeklyMenu] || mockData.weeklyMenu.segunda

  return (
    
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Meu Plano Alimentar</h1>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Baixar PDF
          </Button>
        </div>

        {/* Plan Overview */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{mockData.currentPlan.name}</CardTitle>
                <CardDescription>
                  Iniciado em {new Date(mockData.currentPlan.startDate).toLocaleDateString("pt-BR")} •{" "}
                  {mockData.currentPlan.duration}
                </CardDescription>
              </div>
              <Badge className="bg-green-100 text-green-700">{mockData.currentPlan.status}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <Zap className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{mockData.currentPlan.calories}</p>
                <p className="text-sm text-gray-600">Calorias</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <Users className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">{mockData.currentPlan.protein}</p>
                <p className="text-sm text-gray-600">Proteínas</p>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <Apple className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-yellow-600">{mockData.currentPlan.carbs}</p>
                <p className="text-sm text-gray-600">Carboidratos</p>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <Droplets className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-600">{mockData.currentPlan.fat}</p>
                <p className="text-sm text-gray-600">Gorduras</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Progresso da Semana</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Adesão ao Plano</span>
                  <span>{mockData.weeklyProgress.adherence}%</span>
                </div>
                <Progress value={mockData.weeklyProgress.adherence} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Refeições Completas</span>
                  <span>
                    {mockData.weeklyProgress.mealsCompleted}/{mockData.weeklyProgress.totalMeals}
                  </span>
                </div>
                <Progress
                  value={(mockData.weeklyProgress.mealsCompleted / mockData.weeklyProgress.totalMeals) * 100}
                  className="h-2"
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Meta de Água</span>
                  <span>
                    {mockData.weeklyProgress.waterConsumed}ml/{mockData.weeklyProgress.waterGoal}ml
                  </span>
                </div>
                <Progress
                  value={(mockData.weeklyProgress.waterConsumed / mockData.weeklyProgress.waterGoal) * 100}
                  className="h-2"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="meals" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="meals">Cardápio Semanal</TabsTrigger>
            <TabsTrigger value="supplements">Suplementação</TabsTrigger>
          </TabsList>

          <TabsContent value="meals" className="space-y-6">
            {/* Day Selector */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {days.map((day) => (
                <Button
                  key={day.key}
                  variant={selectedDay === day.key ? "default" : "outline"}
                  onClick={() => setSelectedDay(day.key)}
                  className="whitespace-nowrap"
                >
                  {day.label}
                </Button>
              ))}
            </div>

            {/* Daily Meals */}
            <div className="grid gap-4">
              {Object.entries(currentDayMeals).map(([mealType, meal]) => (
                <Card key={mealType}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <Utensils className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold">{meal.name}</h3>
                            {meal.completed && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {meal.time}
                            </div>
                            <div className="flex items-center gap-1">
                              <Zap className="w-4 h-4" />
                              {meal.calories} kcal
                            </div>
                          </div>
                          <ul className="space-y-1">
                            {meal.items.map((item, index) => (
                              <li key={index} className="text-sm text-gray-700 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant={meal.completed ? "outline" : "default"}
                        className={meal.completed ? "text-green-600 border-green-600" : ""}
                      >
                        {meal.completed ? "Concluído" : "Marcar como Feito"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="supplements" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Suplementação Recomendada</CardTitle>
                <CardDescription>Siga as orientações do seu nutricionista para melhor resultado</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {mockData.supplements.map((supplement, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-purple-100 rounded-lg">
                          <Droplets className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{supplement.name}</h3>
                          <p className="text-sm text-gray-600">
                            {supplement.dosage} • {supplement.timing}
                          </p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">{supplement.status}</Badge>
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
