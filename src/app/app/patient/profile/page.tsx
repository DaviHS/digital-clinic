"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { User, Camera, Save, Edit, Activity, Target, Calendar } from "lucide-react"

export default function PatientProfile() {
  const [isEditing, setIsEditing] = useState(false)

  const mockData = {
    profile: {
      name: "Maria Silva",
      email: "maria@email.com",
      phone: "(11) 99999-9999",
      birthDate: "1990-05-15",
      gender: "Feminino",
      height: "165",
      currentWeight: "68.5",
      goalWeight: "65",
      activityLevel: "Moderado",
      goal: "Emagrecimento",
      medicalConditions: "Nenhuma",
      allergies: "Lactose",
      avatar: "/diverse-woman-portrait.png",
    },
    measurements: [
      { date: "2025-01-01", weight: "70.8", bodyFat: "25%", muscle: "35%" },
      { date: "2025-01-08", weight: "69.5", bodyFat: "24%", muscle: "36%" },
      { date: "2025-01-15", weight: "68.5", bodyFat: "23%", muscle: "37%" },
    ],
    subscription: {
      plan: "Premium",
      status: "Ativo",
      nextPayment: "2025-02-15",
      features: ["Consultas ilimitadas", "Chat prioritário", "Conteúdos exclusivos"],
    },
  }

  return (
    
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Meu Perfil</h1>
          <Button onClick={() => setIsEditing(!isEditing)} variant={isEditing ? "outline" : "default"}>
            {isEditing ? (
              <>
                <Save className="w-4 h-4 mr-2" />
                Salvar
              </>
            ) : (
              <>
                <Edit className="w-4 h-4 mr-2" />
                Editar
              </>
            )}
          </Button>
        </div>

        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="personal">Dados Pessoais</TabsTrigger>
            <TabsTrigger value="health">Saúde</TabsTrigger>
            <TabsTrigger value="measurements">Medidas</TabsTrigger>
            <TabsTrigger value="subscription">Assinatura</TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Informações Pessoais
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src={mockData.profile.avatar || "/placeholder.svg"} />
                      <AvatarFallback>MS</AvatarFallback>
                    </Avatar>
                    {isEditing && (
                      <Button size="sm" className="absolute -bottom-2 -right-2 rounded-full h-8 w-8 p-0">
                        <Camera className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">{mockData.profile.name}</h3>
                    <p className="text-gray-600">{mockData.profile.email}</p>
                    <Badge variant="secondary">Paciente Premium</Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input id="name" defaultValue={mockData.profile.name} disabled={!isEditing} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input id="email" type="email" defaultValue={mockData.profile.email} disabled={!isEditing} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone</Label>
                    <Input id="phone" defaultValue={mockData.profile.phone} disabled={!isEditing} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="birthDate">Data de Nascimento</Label>
                    <Input id="birthDate" type="date" defaultValue={mockData.profile.birthDate} disabled={!isEditing} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gênero</Label>
                    <Select disabled={!isEditing}>
                      <SelectTrigger>
                        <SelectValue placeholder={mockData.profile.gender} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="feminino">Feminino</SelectItem>
                        <SelectItem value="masculino">Masculino</SelectItem>
                        <SelectItem value="outro">Outro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="height">Altura (cm)</Label>
                    <Input id="height" defaultValue={mockData.profile.height} disabled={!isEditing} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="health" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Informações de Saúde
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentWeight">Peso Atual (kg)</Label>
                    <Input id="currentWeight" defaultValue={mockData.profile.currentWeight} disabled={!isEditing} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goalWeight">Peso Meta (kg)</Label>
                    <Input id="goalWeight" defaultValue={mockData.profile.goalWeight} disabled={!isEditing} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="activityLevel">Nível de Atividade</Label>
                    <Select disabled={!isEditing}>
                      <SelectTrigger>
                        <SelectValue placeholder={mockData.profile.activityLevel} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sedentario">Sedentário</SelectItem>
                        <SelectItem value="leve">Leve</SelectItem>
                        <SelectItem value="moderado">Moderado</SelectItem>
                        <SelectItem value="intenso">Intenso</SelectItem>
                        <SelectItem value="muito-intenso">Muito Intenso</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goal">Objetivo Principal</Label>
                    <Select disabled={!isEditing}>
                      <SelectTrigger>
                        <SelectValue placeholder={mockData.profile.goal} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="emagrecimento">Emagrecimento</SelectItem>
                        <SelectItem value="ganho-massa">Ganho de Massa</SelectItem>
                        <SelectItem value="manutencao">Manutenção</SelectItem>
                        <SelectItem value="performance">Performance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="medicalConditions">Condições Médicas</Label>
                  <Textarea
                    id="medicalConditions"
                    defaultValue={mockData.profile.medicalConditions}
                    disabled={!isEditing}
                    placeholder="Descreva qualquer condição médica relevante"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="allergies">Alergias e Intolerâncias</Label>
                  <Textarea
                    id="allergies"
                    defaultValue={mockData.profile.allergies}
                    disabled={!isEditing}
                    placeholder="Liste suas alergias e intolerâncias alimentares"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="measurements" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Histórico de Medidas
                </CardTitle>
                <CardDescription>Acompanhe sua evolução ao longo do tempo</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockData.measurements.map((measurement, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <Calendar className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="font-medium">{new Date(measurement.date).toLocaleDateString("pt-BR")}</p>
                          <p className="text-sm text-gray-600">Medição {index + 1}</p>
                        </div>
                      </div>
                      <div className="flex gap-6 text-sm">
                        <div className="text-center">
                          <p className="font-medium text-blue-600">{measurement.weight}</p>
                          <p className="text-gray-500">Peso</p>
                        </div>
                        <div className="text-center">
                          <p className="font-medium text-green-600">{measurement.bodyFat}</p>
                          <p className="text-gray-500">Gordura</p>
                        </div>
                        <div className="text-center">
                          <p className="font-medium text-purple-600">{measurement.muscle}</p>
                          <p className="text-gray-500">Músculo</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4 bg-transparent" variant="outline">
                  Adicionar Nova Medição
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="subscription" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Minha Assinatura</CardTitle>
                <CardDescription>Gerencie sua assinatura e benefícios</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-blue-900">Plano {mockData.subscription.plan}</h3>
                    <p className="text-blue-700">Status: {mockData.subscription.status}</p>
                  </div>
                  <Badge className="bg-blue-600">Ativo</Badge>
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium">Benefícios Inclusos:</h4>
                  <ul className="space-y-2">
                    {mockData.subscription.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">
                    Próximo pagamento:{" "}
                    <span className="font-medium">
                      {new Date(mockData.subscription.nextPayment).toLocaleDateString("pt-BR")}
                    </span>
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    Alterar Plano
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    Cancelar Assinatura
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    
  )
}
