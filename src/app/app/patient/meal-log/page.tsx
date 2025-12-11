"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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

import { Camera, Plus, Clock, Utensils, Zap, CheckCircle, AlertCircle } from "lucide-react"

export default function PatientMealLog() {
  const [showAddMeal, setShowAddMeal] = useState(false)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])

  const mockData = {
    todayMeals: [
      {
        id: 1,
        type: "Café da Manhã",
        time: "07:30",
        foods: ["Aveia com frutas", "Café com leite"],
        calories: 320,
        photo: "/meal-breakfast.png",
        status: "registrado",
        feedback: "Ótima escolha! Rica em fibras.",
      },
      {
        id: 2,
        type: "Lanche da Manhã",
        time: "10:00",
        foods: ["Banana", "Castanhas"],
        calories: 180,
        photo: "/meal-snack.png",
        status: "registrado",
        feedback: null,
      },
      {
        id: 3,
        type: "Almoço",
        time: "12:30",
        foods: ["Frango grelhado", "Arroz integral", "Salada"],
        calories: 450,
        photo: "/meal-lunch.png",
        status: "registrado",
        feedback: "Perfeito! Balanceado em macros.",
      },
    ],
    weekSummary: {
      totalMeals: 18,
      plannedMeals: 21,
      averageCalories: 1750,
      targetCalories: 1800,
      adherence: 85,
    },
    suggestions: [
      "Adicione mais vegetais no jantar",
      "Beba mais água entre as refeições",
      "Considere um lanche proteico à tarde",
    ],
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "registrado":
        return "bg-green-100 text-green-700"
      case "pendente":
        return "bg-yellow-100 text-yellow-700"
      case "atrasado":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Registro de Refeições</h1>
          <Dialog open={showAddMeal} onOpenChange={setShowAddMeal}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Registrar Refeição
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Nova Refeição</DialogTitle>
                <DialogDescription>Registre sua refeição com foto e detalhes</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Tipo de Refeição</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cafe">Café da Manhã</SelectItem>
                      <SelectItem value="lanche-manha">Lanche da Manhã</SelectItem>
                      <SelectItem value="almoco">Almoço</SelectItem>
                      <SelectItem value="lanche-tarde">Lanche da Tarde</SelectItem>
                      <SelectItem value="jantar">Jantar</SelectItem>
                      <SelectItem value="ceia">Ceia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Horário</Label>
                  <Input type="time" />
                </div>
                <div className="space-y-2">
                  <Label>Alimentos</Label>
                  <Textarea placeholder="Descreva os alimentos consumidos" />
                </div>
                <div className="space-y-2">
                  <Label>Foto da Refeição</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Clique para adicionar foto</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Observações</Label>
                  <Textarea placeholder="Como se sentiu? Alguma observação?" />
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={() => setShowAddMeal(false)}>
                    Salvar
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddMeal(false)}>
                    Cancelar
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Daily Summary */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Resumo de Hoje</CardTitle>
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-auto"
              />
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <Utensils className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{mockData.todayMeals.length}</p>
                <p className="text-sm text-gray-600">Refeições</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <Zap className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">
                  {mockData.todayMeals.reduce((sum, meal) => sum + meal.calories, 0)}
                </p>
                <p className="text-sm text-gray-600">Calorias</p>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <CheckCircle className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-600">{mockData.weekSummary.adherence}%</p>
                <p className="text-sm text-gray-600">Adesão</p>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-yellow-600">6</p>
                <p className="text-sm text-gray-600">No Horário</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="today" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="today">Hoje</TabsTrigger>
            <TabsTrigger value="week">Semana</TabsTrigger>
            <TabsTrigger value="suggestions">Sugestões</TabsTrigger>
          </TabsList>

          <TabsContent value="today" className="space-y-4">
            {mockData.todayMeals.map((meal) => (
              <Card key={meal.id}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={meal.photo || "/placeholder.svg"}
                        alt={meal.type}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{meal.type}</h3>
                        <Badge className={getStatusColor(meal.status)}>{meal.status}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {meal.time}
                        </div>
                        <div className="flex items-center gap-1">
                          <Zap className="w-4 h-4" />
                          {meal.calories} kcal
                        </div>
                      </div>
                      <div className="mb-2">
                        <p className="text-sm text-gray-700">{meal.foods.join(", ")}</p>
                      </div>
                      {meal.feedback && (
                        <div className="p-3 bg-green-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm font-medium text-green-900">Feedback do Nutricionista</span>
                          </div>
                          <p className="text-sm text-green-700 mt-1">{meal.feedback}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="week" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Resumo da Semana</CardTitle>
                <CardDescription>Acompanhe seu progresso semanal</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{mockData.weekSummary.totalMeals}</p>
                    <p className="text-sm text-gray-600">Refeições Registradas</p>
                    <p className="text-xs text-gray-500">de {mockData.weekSummary.plannedMeals} planejadas</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">{mockData.weekSummary.averageCalories}</p>
                    <p className="text-sm text-gray-600">Calorias Médias</p>
                    <p className="text-xs text-gray-500">meta: {mockData.weekSummary.targetCalories}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">{mockData.weekSummary.adherence}%</p>
                    <p className="text-sm text-gray-600">Adesão ao Plano</p>
                    <p className="text-xs text-green-600">Excelente!</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-yellow-600">4.2</p>
                    <p className="text-sm text-gray-600">Avaliação Média</p>
                    <p className="text-xs text-gray-500">de 5.0</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="suggestions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-blue-600" />
                  Sugestões Personalizadas
                </CardTitle>
                <CardDescription>Dicas baseadas no seu histórico alimentar</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockData.suggestions.map((suggestion, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                      <p className="text-sm text-blue-900">{suggestion}</p>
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
