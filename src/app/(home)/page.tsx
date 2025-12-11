"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Users, Calendar, MessageCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function LandingPage() {
  const [showLogin, setShowLogin] = useState(false)
  const [loginType, setLoginType] = useState<"patient" | "professional">("patient")
  const [showSignup, setShowSignup] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock login - redirect based on user type
    if (loginType === "patient") {
      window.location.href = "app/patient/dashboard"
    } else {
      window.location.href = "app/professional/dashboard"
    }
  }

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock signup - redirect to patient dashboard
    window.location.href = "/app/patient/dashboard"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-blue-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Image src="/logo.png" alt="Clínica D'Holanda" width={40} height={40} className="rounded-lg" />
              <div>
                <h1 className="font-bold text-blue-900 text-lg">CLÍNICA D'HOLANDA</h1>
                <p className="text-xs text-blue-600">NUTRIÇÃO ESPORTIVA</p>
              </div>
            </div>
            <Button onClick={() => setShowLogin(true)} className="bg-blue-600 hover:bg-blue-700">
              Entrar
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-blue-900 mb-6">
            Transforme sua <span className="text-blue-600">Performance</span>
            <br />
            com Nutrição Especializada
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Acompanhamento nutricional personalizado para atletas e praticantes de atividade física. Alcance seus
            objetivos com orientação profissional especializada.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => setShowSignup(true)}
              className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3"
            >
              Começar Agora
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50 text-lg px-8 py-3 bg-transparent"
            >
              Conhecer Planos
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-blue-900 mb-12">Por que escolher a Clínica D'Holanda?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-blue-100 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="w-12 h-12 text-blue-600 mb-4" />
                <CardTitle className="text-blue-900">Acompanhamento Personalizado</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Planos alimentares individualizados baseados em seus objetivos e necessidades específicas.
                </p>
              </CardContent>
            </Card>
            <Card className="border-blue-100 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Calendar className="w-12 h-12 text-blue-600 mb-4" />
                <CardTitle className="text-blue-900">Consultas Flexíveis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Agende consultas online ou presenciais conforme sua disponibilidade e preferência.
                </p>
              </CardContent>
            </Card>
            <Card className="border-blue-100 hover:shadow-lg transition-shadow">
              <CardHeader>
                <MessageCircle className="w-12 h-12 text-blue-600 mb-4" />
                <CardTitle className="text-blue-900">Suporte Contínuo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Chat direto com nutricionistas para tirar dúvidas e receber orientações a qualquer momento.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16 px-4 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-blue-900 mb-12">Escolha seu Plano</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-900">Básico</CardTitle>
                <CardDescription>Ideal para iniciantes</CardDescription>
                <div className="text-3xl font-bold text-blue-600">
                  R$ 97<span className="text-sm text-gray-500">/mês</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">1 consulta mensal</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Plano alimentar personalizado</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Chat com nutricionista</span>
                </div>
                <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700">Escolher Plano</Button>
              </CardContent>
            </Card>

            <Card className="border-blue-600 relative">
              <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-blue-600">Mais Popular</Badge>
              <CardHeader>
                <CardTitle className="text-blue-900">Premium</CardTitle>
                <CardDescription>Para resultados acelerados</CardDescription>
                <div className="text-3xl font-bold text-blue-600">
                  R$ 197<span className="text-sm text-gray-500">/mês</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">2 consultas mensais</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Plano alimentar + suplementação</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Chat prioritário</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Conteúdos exclusivos</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Desafios nutricionais</span>
                </div>
                <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700">Escolher Plano</Button>
              </CardContent>
            </Card>

            <Card className="border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-900">Elite</CardTitle>
                <CardDescription>Acompanhamento completo</CardDescription>
                <div className="text-3xl font-bold text-blue-600">
                  R$ 297<span className="text-sm text-gray-500">/mês</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Consultas ilimitadas</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Plano completo + receitas</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">WhatsApp direto</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Todos os benefícios</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Sorteios exclusivos</span>
                </div>
                <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700">Escolher Plano</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-blue-900 mb-12">O que nossos pacientes dizem</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria Silva",
                sport: "Corrida",
                text: "Melhorei minha performance em 30% após 3 meses de acompanhamento!",
              },
              {
                name: "João Santos",
                sport: "Musculação",
                text: "Consegui ganhar massa magra e perder gordura ao mesmo tempo.",
              },
              {
                name: "Ana Costa",
                sport: "Crossfit",
                text: "O suporte contínuo fez toda a diferença nos meus resultados.",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="border-blue-100">
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold text-blue-900">{testimonial.name}</p>
                    <p className="text-sm text-blue-600">{testimonial.sport}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Image src="/logo.png" alt="Clínica D'Holanda" width={32} height={32} className="rounded" />
                <div>
                  <h4 className="font-bold">CLÍNICA D'HOLANDA</h4>
                  <p className="text-xs text-blue-300">NUTRIÇÃO ESPORTIVA</p>
                </div>
              </div>
              <p className="text-blue-200 text-sm">Transformando vidas através da nutrição esportiva especializada.</p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Links Úteis</h5>
              <ul className="space-y-2 text-sm text-blue-200">
                <li>
                  <Link href="#" className="hover:text-white">
                    Sobre Nós
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Serviços
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Contato
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Suporte</h5>
              <ul className="space-y-2 text-sm text-blue-200">
                <li>
                  <Link href="#" className="hover:text-white">
                    Central de Ajuda
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Política de Privacidade
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Termos de Uso
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Profissionais</h5>
              <p className="text-blue-200 text-sm mb-4">Faça parte da nossa equipe de nutricionistas especializados.</p>
              <Button variant="outline" className="border-blue-300 text-blue-300 hover:bg-blue-800 bg-transparent">
                Trabalhe Conosco
              </Button>
            </div>
          </div>
          <div className="border-t border-blue-800 mt-8 pt-8 text-center text-blue-300 text-sm">
            <p>&copy; 2025 Clínica D'Holanda. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      <Dialog open={showLogin} onOpenChange={setShowLogin}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-blue-900">Entrar na Plataforma</DialogTitle>
            <DialogDescription>Acesse sua área personalizada</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="flex gap-2 mb-4">
              <Button
                type="button"
                variant={loginType === "patient" ? "default" : "outline"}
                onClick={() => setLoginType("patient")}
                className="flex-1"
              >
                Paciente
              </Button>
              <Button
                type="button"
                variant={loginType === "professional" ? "default" : "outline"}
                onClick={() => setLoginType("professional")}
                className="flex-1"
              >
                Profissional
              </Button>
            </div>
            <div>
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" required />
            </div>
            <div>
              <Label htmlFor="password">Senha</Label>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
              Entrar
            </Button>
            <div className="text-center">
              <Button
                type="button"
                variant="link"
                onClick={() => {
                  setShowLogin(false)
                  setShowSignup(true)
                }}
                className="text-blue-600"
              >
                Não tem conta? Cadastre-se
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Signup Modal */}
      <Dialog open={showSignup} onOpenChange={setShowSignup}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-blue-900">Cadastro de Paciente</DialogTitle>
            <DialogDescription>Crie sua conta e comece sua jornada</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <Label htmlFor="name">Nome Completo</Label>
              <Input id="name" type="text" required />
            </div>
            <div>
              <Label htmlFor="signup-email">E-mail</Label>
              <Input id="signup-email" type="email" required />
            </div>
            <div>
              <Label htmlFor="signup-password">Senha</Label>
              <Input id="signup-password" type="password" required />
            </div>
            <div>
              <Label htmlFor="confirm-password">Confirmar Senha</Label>
              <Input id="confirm-password" type="password" required />
            </div>
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
              Criar Conta
            </Button>
            <div className="text-center">
              <Button
                type="button"
                variant="link"
                onClick={() => {
                  setShowSignup(false)
                  setShowLogin(true)
                }}
                className="text-blue-600"
              >
                Já tem conta? Faça login
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
