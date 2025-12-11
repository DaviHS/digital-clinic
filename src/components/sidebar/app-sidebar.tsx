"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { useSession } from "next-auth/react"
import Link from "next/link"

import {
  Home,
  Users,
  Calendar,
  MessageCircle,
  FileText,
  TrendingUp,
  BookOpen,
  Target,
  BarChart3,
  User,
  Camera,
  Gift,
  CreditCard,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { NavMain, type NavItem } from "./nav-main"
import { NavUser } from "./nav-user"

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()
  const { data: session } = useSession()

  const isPatient = pathname.startsWith("/app/patient")
  const isProfessional = pathname.startsWith("/app/professional")

  const user = {
    name: session?.user?.name || "",
    email: session?.user?.email || "email@seuemail.com",
    treatment: isProfessional ? "Dra. Ana Nutricionista" : "Maria Silva",
    avatarSrc: isProfessional ? "/caring-doctor.png" : "/diverse-woman-portrait.png",
  }

  const patientNavItems: NavItem[] = [
    { title: "Dashboard", url: "/app/patient/dashboard", icon: Home },
    { title: "Perfil", url: "/app/patient/profile", icon: User },
    { title: "Consultas", url: "/app/patient/appointments", icon: Calendar },
    { title: "Chat", url: "/app/patient/chat", icon: MessageCircle },
    { title: "Plano Alimentar", url: "/app/patient/meal-plan", icon: FileText },
    { title: "Registro de Refeições", url: "/app/patient/meal-log", icon: Camera },
    { title: "Progresso", url: "/app/patient/progress", icon: TrendingUp },
    { title: "Conteúdos", url: "/app/patient/content", icon: BookOpen },
    { title: "Desafios", url: "/app/patient/challenges", icon: Target },
    { title: "Benefícios", url: "/app/patient/benefits", icon: Gift },
    { title: "Assinatura", url: "/app/patient/subscription", icon: CreditCard },
  ]

  const professionalNavItems: NavItem[] = [
    { title: "Dashboard", url: "/app/professional/dashboard", icon: Home },
    { title: "Pacientes", url: "/app/professional/patients", icon: Users },
    { title: "Agenda", url: "/app/professional/schedule", icon: Calendar },
    { title: "Mensagens", url: "/app/professional/chat", icon: MessageCircle },
    { title: "Planos Alimentares", url: "/app/professional/meal-plans", icon: FileText },
    { title: "Avaliações", url: "/app/professional/assessments", icon: TrendingUp },
    { title: "Conteúdos", url: "/app/professional/content", icon: BookOpen },
    { title: "Desafios", url: "/app/professional/challenges", icon: Target },
    { title: "Relatórios", url: "/app/professional/reports", icon: BarChart3 },
  ]

  const navItems: NavItem[] = isProfessional
    ? professionalNavItems
    : isPatient
    ? patientNavItems
    : []

  return (
    <Sidebar className="top-[--header-height] !h-[calc(100svh-var(--header-height))]" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/">
                <div className="flex h-14 items-center gap-3">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src="/logo.png" alt="Logo" />
                    <AvatarFallback>CD</AvatarFallback>
                  </Avatar>
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">Clínica D'Holanda</span>
                  <span className="truncate text-xs">
                    {isProfessional ? "Área Profissional" : isPatient ? "Área do Paciente" : ""}
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  )
}
