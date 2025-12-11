"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Check, Crown, Star, Zap, CreditCard, Calendar, AlertCircle } from "lucide-react"

export default function SubscriptionPage() {
  const currentSubscription = {
    plan: "Premium",
    status: "Ativo",
    nextBilling: "15/03/2025",
    amount: "R$ 89,90",
    method: "Cartão •••• 4532",
  }

  const plans = [
    {
      name: "Básico",
      price: "R$ 39,90",
      period: "/mês",
      description: "Ideal para quem está começando",
      features: [
        "2 consultas por mês",
        "Plano alimentar básico",
        "Chat com nutricionista",
        "Acompanhamento de peso",
        "Receitas básicas",
      ],
      popular: false,
      current: false,
    },
    {
      name: "Premium",
      price: "R$ 89,90",
      period: "/mês",
      description: "Nosso plano mais popular",
      features: [
        "Consultas ilimitadas",
        "Planos personalizados",
        "Chat 24/7",
        "Acompanhamento completo",
        "Receitas exclusivas",
        "Suporte prioritário",
        "Conteúdo premium",
      ],
      popular: true,
      current: true,
    },
    {
      name: "VIP",
      price: "R$ 149,90",
      period: "/mês",
      description: "Experiência completa e exclusiva",
      features: [
        "Tudo do Premium",
        "Nutricionista dedicado",
        "Consultas presenciais",
        "Avaliação bioimpedância",
        "Plano de suplementação",
        "Acompanhamento familiar",
        "Desconto em produtos",
      ],
      popular: false,
      current: false,
    },
  ]

  const billingHistory = [
    {
      date: "15/02/2025",
      description: "Plano Premium - Fevereiro",
      amount: "R$ 89,90",
      status: "Pago",
    },
    {
      date: "15/01/2025",
      description: "Plano Premium - Janeiro",
      amount: "R$ 89,90",
      status: "Pago",
    },
    {
      date: "15/12/2024",
      description: "Plano Premium - Dezembro",
      amount: "R$ 89,90",
      status: "Pago",
    },
    {
      date: "15/11/2024",
      description: "Upgrade para Premium",
      amount: "R$ 89,90",
      status: "Pago",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Assinatura</h1>
        <p className="text-gray-600 mt-2">Gerencie seu plano e histórico de pagamentos</p>
      </div>

      {/* Status Atual */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-yellow-500" />
            Assinatura Atual
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">Plano {currentSubscription.plan}</h3>
              <p className="text-gray-600">
                Status: <Badge variant="default">{currentSubscription.status}</Badge>
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-blue-600">{currentSubscription.amount}</p>
              <p className="text-sm text-gray-600">por mês</p>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>Próxima cobrança: {currentSubscription.nextBilling}</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-gray-400" />
              <span>Método: {currentSubscription.method}</span>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              Alterar Método de Pagamento
            </Button>
            <Button variant="outline" size="sm">
              Cancelar Assinatura
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Planos Disponíveis */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Alterar Plano</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative ${plan.popular ? "ring-2 ring-blue-500" : ""} ${plan.current ? "bg-blue-50" : ""}`}
            >
              {plan.popular && (
                <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-blue-600">Mais Popular</Badge>
              )}
              {plan.current && (
                <Badge variant="secondary" className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                  Plano Atual
                </Badge>
              )}

              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-2">
                  {plan.name === "VIP" && <Crown className="w-5 h-5 text-yellow-500" />}
                  {plan.name === "Premium" && <Star className="w-5 h-5 text-blue-500" />}
                  {plan.name === "Básico" && <Zap className="w-5 h-5 text-green-500" />}
                  {plan.name}
                </CardTitle>
                <div>
                  <span className="text-3xl font-bold">{plan.price}</span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button className="w-full" variant={plan.current ? "secondary" : "default"} disabled={plan.current}>
                  {plan.current ? "Plano Atual" : "Selecionar Plano"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Histórico de Pagamentos */}
      <Card>
        <CardHeader>
          <CardTitle>Histórico de Pagamentos</CardTitle>
          <CardDescription>Suas últimas transações</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {billingHistory.map((transaction, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <h4 className="font-medium">{transaction.description}</h4>
                  <p className="text-sm text-gray-600">{transaction.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{transaction.amount}</p>
                  <Badge variant="secondary" className="text-xs">
                    {transaction.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Aviso */}
      <Card className="border-orange-200 bg-orange-50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-orange-800">Informações Importantes</h4>
              <p className="text-sm text-orange-700 mt-1">
                Você pode cancelar sua assinatura a qualquer momento. O cancelamento será efetivo no final do período
                atual de cobrança. Para dúvidas sobre cobrança, entre em contato com nosso suporte.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
