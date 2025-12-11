"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { BookOpen, Play, Download, Search, Clock, Star, Eye } from "lucide-react"

export default function PatientContent() {
  const mockData = {
    featured: [
      {
        id: 1,
        title: "Guia Completo de Hidratação para Atletas",
        description: "Aprenda a importância da hidratação adequada para performance esportiva",
        type: "Artigo",
        duration: "8 min",
        thumbnail: "/content-hydration.png",
        category: "Nutrição Esportiva",
        premium: false,
      },
      {
        id: 2,
        title: "Receitas Pré-Treino: 5 Opções Práticas",
        description: "Receitas rápidas e nutritivas para consumir antes do exercício",
        type: "Vídeo",
        duration: "12 min",
        thumbnail: "/content-recipes.png",
        category: "Receitas",
        premium: true,
      },
    ],
    articles: [
      {
        id: 3,
        title: "Como Calcular Suas Necessidades Calóricas",
        description: "Entenda como determinar quantas calorias você precisa por dia",
        type: "Artigo",
        duration: "6 min",
        views: 1250,
        rating: 4.8,
        category: "Fundamentos",
        premium: false,
      },
      {
        id: 4,
        title: "Suplementação: O Que Realmente Funciona",
        description: "Análise científica dos suplementos mais populares",
        type: "Artigo",
        duration: "10 min",
        views: 890,
        rating: 4.9,
        category: "Suplementação",
        premium: true,
      },
      {
        id: 5,
        title: "Meal Prep: Planejamento de Refeições",
        description: "Estratégias para organizar suas refeições da semana",
        type: "Artigo",
        duration: "7 min",
        views: 2100,
        rating: 4.7,
        category: "Planejamento",
        premium: false,
      },
    ],
    videos: [
      {
        id: 6,
        title: "Técnicas de Cozimento Saudável",
        description: "Aprenda métodos de preparo que preservam os nutrientes",
        type: "Vídeo",
        duration: "15 min",
        views: 3200,
        rating: 4.9,
        category: "Culinária",
        premium: false,
      },
      {
        id: 7,
        title: "Nutrição para Ganho de Massa Muscular",
        description: "Estratégias nutricionais para hipertrofia",
        type: "Vídeo",
        duration: "20 min",
        views: 1800,
        rating: 4.8,
        category: "Nutrição Esportiva",
        premium: true,
      },
    ],
    recipes: [
      {
        id: 8,
        title: "Smoothie Proteico Pós-Treino",
        description: "Receita rica em proteínas para recuperação muscular",
        type: "Receita",
        duration: "5 min",
        difficulty: "Fácil",
        category: "Bebidas",
        premium: false,
      },
      {
        id: 9,
        title: "Bowl de Quinoa com Legumes",
        description: "Refeição completa e balanceada para o almoço",
        type: "Receita",
        duration: "25 min",
        difficulty: "Médio",
        category: "Pratos Principais",
        premium: false,
      },
    ],
  }

  const categories = ["Todos", "Nutrição Esportiva", "Receitas", "Fundamentos", "Suplementação", "Planejamento"]

  return (
    
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Conteúdos Educativos</h1>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input placeholder="Buscar conteúdos..." className="pl-10 w-64" />
            </div>
          </div>
        </div>

        {/* Featured Content */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Conteúdos em Destaque</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {mockData.featured.map((content) => (
              <Card key={content.id} className="overflow-hidden">
                <div className="aspect-video bg-gray-100 relative">
                  <img
                    src={"/placeholder.svg"}
                    alt={content.title}
                    className="w-full h-full object-cover"
                  />
                  {content.type === "Vídeo" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                        <Play className="w-8 h-8 text-white ml-1" />
                      </div>
                    </div>
                  )}
                  {content.premium && <Badge className="absolute top-2 right-2 bg-yellow-500">Premium</Badge>}
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">{content.category}</Badge>
                    <Badge variant="outline">{content.type}</Badge>
                  </div>
                  <h3 className="font-semibold mb-2">{content.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{content.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      {content.duration}
                    </div>
                    <Button size="sm">
                      {content.type === "Vídeo" ? (
                        <>
                          <Play className="w-4 h-4 mr-2" />
                          Assistir
                        </>
                      ) : (
                        <>
                          <BookOpen className="w-4 h-4 mr-2" />
                          Ler
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button key={category} variant="outline" className="whitespace-nowrap bg-transparent">
              {category}
            </Button>
          ))}
        </div>

        <Tabs defaultValue="articles" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="articles">Artigos</TabsTrigger>
            <TabsTrigger value="videos">Vídeos</TabsTrigger>
            <TabsTrigger value="recipes">Receitas</TabsTrigger>
          </TabsList>

          <TabsContent value="articles" className="space-y-4">
            {mockData.articles.map((article) => (
              <Card key={article.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary">{article.category}</Badge>
                        {article.premium && <Badge className="bg-yellow-500">Premium</Badge>}
                      </div>
                      <h3 className="font-semibold mb-2">{article.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{article.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {article.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {article.views} visualizações
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          {article.rating}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button size="sm">
                        <BookOpen className="w-4 h-4 mr-2" />
                        Ler
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="videos" className="space-y-4">
            {mockData.videos.map((video) => (
              <Card key={video.id}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-32 h-20 bg-gray-100 rounded-lg overflow-hidden relative">
                      <img
                        src={"/placeholder.svg"}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Play className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary">{video.category}</Badge>
                        {video.premium && <Badge className="bg-yellow-500">Premium</Badge>}
                      </div>
                      <h3 className="font-semibold mb-2">{video.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{video.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {video.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {video.views} visualizações
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          {video.rating}
                        </div>
                      </div>
                    </div>
                    <Button size="sm">
                      <Play className="w-4 h-4 mr-2" />
                      Assistir
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="recipes" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              {mockData.recipes.map((recipe) => (
                <Card key={recipe.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">{recipe.category}</Badge>
                      <Badge variant="outline">{recipe.difficulty}</Badge>
                    </div>
                    <h3 className="font-semibold mb-2">{recipe.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{recipe.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        {recipe.duration}
                      </div>
                      <Button size="sm">
                        <BookOpen className="w-4 h-4 mr-2" />
                        Ver Receita
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    
  )
}
