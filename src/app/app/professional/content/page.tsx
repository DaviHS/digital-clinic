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

import { Plus, Search, Edit, Trash2, Eye, BookOpen, Video, FileText, Upload, TrendingUp } from "lucide-react"

export default function ProfessionalContent() {
  const [showCreateContent, setShowCreateContent] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  const mockData = {
    myContent: [
      {
        id: 1,
        title: "Guia de Hidratação para Atletas",
        type: "Artigo",
        category: "Nutrição Esportiva",
        status: "Publicado",
        views: 1250,
        likes: 89,
        createdAt: "2025-01-10",
        description: "Guia completo sobre a importância da hidratação adequada para performance esportiva",
      },
      {
        id: 2,
        title: "5 Receitas Pré-Treino",
        type: "Vídeo",
        category: "Receitas",
        status: "Rascunho",
        views: 0,
        likes: 0,
        createdAt: "2025-01-15",
        description: "Receitas práticas e nutritivas para consumir antes do exercício",
      },
      {
        id: 3,
        title: "Calculadora de Necessidades Calóricas",
        type: "Ferramenta",
        category: "Fundamentos",
        status: "Publicado",
        views: 2100,
        likes: 156,
        createdAt: "2025-01-05",
        description: "Ferramenta interativa para calcular necessidades calóricas diárias",
      },
    ],
    templates: [
      {
        id: 1,
        name: "Template de Artigo Educativo",
        description: "Estrutura padrão para artigos educativos sobre nutrição",
        category: "Artigo",
        usageCount: 15,
      },
      {
        id: 2,
        name: "Template de Receita",
        description: "Formato padronizado para receitas saudáveis",
        category: "Receita",
        usageCount: 23,
      },
      {
        id: 3,
        name: "Template de Vídeo Educativo",
        description: "Roteiro base para vídeos educativos",
        category: "Vídeo",
        usageCount: 8,
      },
    ],
    stats: {
      totalContent: 45,
      publishedContent: 38,
      totalViews: 15420,
      averageEngagement: 4.2,
    },
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Publicado":
        return "bg-green-100 text-green-700"
      case "Rascunho":
        return "bg-yellow-100 text-yellow-700"
      case "Revisão":
        return "bg-blue-100 text-blue-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Artigo":
        return <BookOpen className="w-4 h-4" />
      case "Vídeo":
        return <Video className="w-4 h-4" />
      case "Ferramenta":
        return <FileText className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  return (
    
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Meus Conteúdos</h1>
          <Dialog open={showCreateContent} onOpenChange={setShowCreateContent}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Criar Conteúdo
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle>Criar Novo Conteúdo</DialogTitle>
                <DialogDescription>Crie conteúdo educativo para seus pacientes</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Tipo de Conteúdo</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="article">Artigo</SelectItem>
                        <SelectItem value="video">Vídeo</SelectItem>
                        <SelectItem value="recipe">Receita</SelectItem>
                        <SelectItem value="tool">Ferramenta</SelectItem>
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
                        <SelectItem value="sports">Nutrição Esportiva</SelectItem>
                        <SelectItem value="recipes">Receitas</SelectItem>
                        <SelectItem value="basics">Fundamentos</SelectItem>
                        <SelectItem value="supplements">Suplementação</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Título</label>
                  <Input placeholder="Digite o título do conteúdo" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Descrição</label>
                  <Textarea placeholder="Descreva brevemente o conteúdo" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Conteúdo</label>
                  <Textarea placeholder="Escreva o conteúdo completo aqui..." className="min-h-32" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Imagem de Capa</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Clique para fazer upload da imagem</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={() => setShowCreateContent(false)}>
                    Publicar
                  </Button>
                  <Button variant="outline" onClick={() => setShowCreateContent(false)}>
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
              <div className="text-2xl font-bold text-blue-600">{mockData.stats.totalContent}</div>
              <div className="text-sm text-gray-500">Total de Conteúdos</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{mockData.stats.publishedContent}</div>
              <div className="text-sm text-gray-500">Publicados</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">{mockData.stats.totalViews.toLocaleString()}</div>
              <div className="text-sm text-gray-500">Visualizações</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">{mockData.stats.averageEngagement}</div>
              <div className="text-sm text-gray-500">Engajamento Médio</div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Buscar conteúdos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <Tabs defaultValue="content" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="content">Meus Conteúdos</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
          </TabsList>

          <TabsContent value="content" className="space-y-4">
            {mockData.myContent.map((content) => (
              <Card key={content.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-blue-100 rounded-lg">{getTypeIcon(content.type)}</div>
                      <div className="space-y-2">
                        <div>
                          <h3 className="font-semibold">{content.title}</h3>
                          <p className="text-sm text-gray-600">{content.description}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{content.type}</Badge>
                          <Badge variant="outline">{content.category}</Badge>
                          <Badge className={getStatusColor(content.status)}>{content.status}</Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            <span>{content.views} visualizações</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="w-4 h-4" />
                            <span>{content.likes} curtidas</span>
                          </div>
                          <span>Criado em {new Date(content.createdAt).toLocaleDateString("pt-BR")}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4" />
                      </Button>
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
                          <span className="text-gray-500">Categoria:</span>
                          <Badge variant="outline">{template.category}</Badge>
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
                <p className="text-sm text-gray-600 mb-4">Crie um template reutilizável para seus conteúdos</p>
                <Button>Criar Template</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    
  )
}
