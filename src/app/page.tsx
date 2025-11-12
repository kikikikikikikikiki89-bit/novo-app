"use client"

import { useState } from "react"
import { 
  TrendingUp, 
  Users, 
  Target, 
  Zap,
  PiggyBank,
  Shield,
  Smartphone,
  Check,
  ArrowRight,
  Star,
  Play,
  Menu,
  X,
  Sparkles,
  TrendingDown,
  Award,
  Lock,
  Globe,
  MessageCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function LandingPage() {
  const [menuAberto, setMenuAberto] = useState(false)
  const [planoSelecionado, setPlanoSelecionado] = useState<'mensal' | 'anual'>('mensal')

  const beneficios = [
    {
      icon: <Users className="w-6 h-6" />,
      titulo: "Grupos Financeiros",
      descricao: "Junte amigos e família para economizar juntos. Dividam contas, planejem viagens e atinjam metas coletivas.",
      cor: "from-blue-500 to-indigo-600"
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      titulo: "IA que Ensina",
      descricao: "Inteligência artificial que analisa seus gastos e explica onde você pode economizar de forma simples.",
      cor: "from-purple-500 to-pink-500"
    },
    {
      icon: <Target className="w-6 h-6" />,
      titulo: "Metas Gamificadas",
      descricao: "Transforme economia em diversão. Conquiste badges, suba no ranking e compete com amigos de forma saudável.",
      cor: "from-emerald-500 to-teal-600"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      titulo: "Integração Pix",
      descricao: "Conecte com seus bancos via Open Finance. Sincronização automática e segura de todas as suas contas.",
      cor: "from-amber-500 to-orange-600"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      titulo: "Segurança Total",
      descricao: "Criptografia de ponta a ponta. Seus dados financeiros protegidos com a mesma tecnologia dos grandes bancos.",
      cor: "from-rose-500 to-red-600"
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      titulo: "Interface Simples",
      descricao: "Design intuitivo e visual. Qualquer pessoa consegue usar, mesmo sem conhecimento financeiro.",
      cor: "from-cyan-500 to-blue-600"
    }
  ]

  const planos = [
    {
      nome: "Gratuito",
      preco: 0,
      descricao: "Perfeito para começar",
      recursos: [
        "Controle básico de gastos",
        "1 grupo financeiro",
        "2 metas pessoais",
        "Relatórios mensais",
        "Suporte por email"
      ],
      destaque: false
    },
    {
      nome: "Premium",
      preco: 14.90,
      descricao: "Para quem quer economizar de verdade",
      recursos: [
        "Tudo do plano Gratuito",
        "Grupos ilimitados",
        "Metas ilimitadas",
        "IA com insights personalizados",
        "Relatórios avançados em PDF",
        "Integração com todos os bancos",
        "Cashback em parceiros",
        "Suporte prioritário 24/7"
      ],
      destaque: true
    },
    {
      nome: "Família",
      preco: 24.90,
      descricao: "Até 5 pessoas economizando juntas",
      recursos: [
        "Tudo do plano Premium",
        "5 contas conectadas",
        "Dashboard familiar compartilhado",
        "Controle parental de gastos",
        "Metas familiares especiais",
        "Consultoria financeira mensal"
      ],
      destaque: false
    }
  ]

  const depoimentos = [
    {
      nome: "Maria Silva",
      cargo: "Professora",
      foto: "👩‍🏫",
      texto: "Consegui economizar R$ 3.500 em 6 meses para minha viagem! O grupo com minhas amigas tornou tudo mais fácil e divertido.",
      estrelas: 5
    },
    {
      nome: "João Santos",
      cargo: "MEI - Designer",
      foto: "👨‍💼",
      texto: "Como MEI, precisava separar gastos pessoais e profissionais. O FinanSocial resolveu isso de forma simples. A IA me ajudou a economizar 20% por mês!",
      estrelas: 5
    },
    {
      nome: "Ana & Pedro Costa",
      cargo: "Casal",
      foto: "👫",
      texto: "Finalmente conseguimos organizar as finanças do casal. Dividir contas ficou transparente e sem brigas. Já juntamos R$ 12 mil para a casa própria!",
      estrelas: 5
    }
  ]

  const stats = [
    { numero: "50K+", label: "Usuários ativos" },
    { numero: "R$ 15M+", label: "Economizados" },
    { numero: "4.9/5", label: "Avaliação" },
    { numero: "98%", label: "Satisfação" }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Header/Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/90 dark:bg-slate-950/90 border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                <PiggyBank className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  FinanSocial
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">Economize com amigos</p>
              </div>
            </div>

            {/* Menu Desktop */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#beneficios" className="text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium">
                Benefícios
              </a>
              <a href="#como-funciona" className="text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium">
                Como Funciona
              </a>
              <a href="#planos" className="text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium">
                Planos
              </a>
              <a href="#depoimentos" className="text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium">
                Depoimentos
              </a>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <Button variant="ghost" className="rounded-full">
                Entrar
              </Button>
              <Button className="rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg">
                Começar Grátis
              </Button>
            </div>

            {/* Menu Mobile */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden rounded-full"
              onClick={() => setMenuAberto(!menuAberto)}
            >
              {menuAberto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>

          {/* Menu Mobile Expandido */}
          {menuAberto && (
            <div className="md:hidden mt-4 pb-4 space-y-3 border-t border-slate-200 dark:border-slate-800 pt-4">
              <a href="#beneficios" className="block py-2 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium">
                Benefícios
              </a>
              <a href="#como-funciona" className="block py-2 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium">
                Como Funciona
              </a>
              <a href="#planos" className="block py-2 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium">
                Planos
              </a>
              <a href="#depoimentos" className="block py-2 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium">
                Depoimentos
              </a>
              <div className="flex flex-col gap-2 pt-2">
                <Button variant="outline" className="rounded-full w-full">
                  Entrar
                </Button>
                <Button className="rounded-full w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700">
                  Começar Grátis
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50 dark:from-slate-950 dark:via-emerald-950/20 dark:to-slate-950">
        <div className="absolute inset-0 bg-grid-slate-200/50 dark:bg-grid-slate-800/50 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.5))]" />
        
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 px-4 py-1.5 text-sm font-medium">
                🚀 Mais de 50 mil pessoas economizando juntas
              </Badge>
              
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Economize mais,
                <span className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  junto com amigos
                </span>
              </h1>
              
              <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                O app de finanças pessoais que transforma economia em diversão. 
                Crie grupos, defina metas coletivas e aprenda com IA enquanto economiza.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-xl hover:shadow-2xl transition-all duration-300 text-lg px-8 py-6">
                  Começar Grátis
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="rounded-full border-2 text-lg px-8 py-6">
                  <Play className="w-5 h-5 mr-2" />
                  Ver Como Funciona
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="flex -space-x-3">
                  {['👨', '👩', '👨‍🦱', '👩‍🦰', '👨‍🦳'].map((emoji, i) => (
                    <div key={i} className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xl border-4 border-white dark:border-slate-950 shadow-lg">
                      {emoji}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <span className="font-bold">4.9/5</span> de 12.000+ avaliações
                  </p>
                </div>
              </div>
            </div>

            {/* Mockup do App */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl blur-3xl opacity-20 animate-pulse" />
              <div className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-6 border border-slate-200 dark:border-slate-800">
                <div className="space-y-4">
                  {/* Header do Mockup */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                        <PiggyBank className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-slate-100">Seu Saldo</p>
                        <p className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                          R$ 4.250,80
                        </p>
                      </div>
                    </div>
                    <Badge className="bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                      +12.5%
                    </Badge>
                  </div>

                  {/* Cards de Resumo */}
                  <div className="grid grid-cols-2 gap-3">
                    <Card className="border-0 bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                      <CardContent className="p-4">
                        <p className="text-emerald-100 text-sm mb-1">Receitas</p>
                        <p className="text-2xl font-bold">R$ 6.500</p>
                      </CardContent>
                    </Card>
                    <Card className="border-0 bg-gradient-to-br from-rose-500 to-red-600 text-white">
                      <CardContent className="p-4">
                        <p className="text-rose-100 text-sm mb-1">Despesas</p>
                        <p className="text-2xl font-bold">R$ 2.249</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Grupos */}
                  <div className="space-y-3">
                    <p className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Seus Grupos
                    </p>
                    {[
                      { nome: "Viagem Cancún 2025", progresso: 65, emoji: "🏖️" },
                      { nome: "Churrasco Família", progresso: 81, emoji: "🍖" }
                    ].map((grupo, i) => (
                      <Card key={i} className="border border-slate-200 dark:border-slate-800">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xl">
                              {grupo.emoji}
                            </div>
                            <div className="flex-1">
                              <p className="font-semibold text-sm text-slate-900 dark:text-slate-100">{grupo.nome}</p>
                              <p className="text-xs text-slate-500">{grupo.progresso}% completo</p>
                            </div>
                          </div>
                          <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-500"
                              style={{ width: `${grupo.progresso}%` }}
                            />
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
                  {stat.numero}
                </p>
                <p className="text-slate-600 dark:text-slate-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefícios Section */}
      <section id="beneficios" className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 mb-4">
              Por que escolher o FinanSocial?
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Tudo que você precisa para
              <span className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                economizar de verdade
              </span>
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Recursos pensados para jovens adultos, famílias e MEIs que querem controlar gastos de forma simples e divertida
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {beneficios.map((beneficio, i) => (
              <Card key={i} className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer overflow-hidden">
                <div className={`h-1 bg-gradient-to-r ${beneficio.cor}`} />
                <CardContent className="p-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${beneficio.cor} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                    {beneficio.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-slate-100">
                    {beneficio.titulo}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {beneficio.descricao}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Como Funciona Section */}
      <section id="como-funciona" className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800 mb-4">
              Simples e rápido
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Comece a economizar em
              <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                menos de 3 minutos
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                numero: "1",
                titulo: "Crie sua conta grátis",
                descricao: "Cadastro rápido com email ou Google. Sem burocracia, sem cartão de crédito.",
                icon: <Smartphone className="w-8 h-8" />,
                cor: "from-emerald-500 to-teal-600"
              },
              {
                numero: "2",
                titulo: "Conecte seus bancos",
                descricao: "Integração segura via Open Finance. Sincronização automática de transações.",
                icon: <Lock className="w-8 h-8" />,
                cor: "from-blue-500 to-indigo-600"
              },
              {
                numero: "3",
                titulo: "Comece a economizar",
                descricao: "Crie grupos, defina metas e receba insights da IA. Simples assim!",
                icon: <Target className="w-8 h-8" />,
                cor: "from-purple-500 to-pink-500"
              }
            ].map((passo, i) => (
              <div key={i} className="relative">
                {i < 2 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-slate-300 to-transparent dark:from-slate-700 -z-10" />
                )}
                <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group">
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${passo.cor} opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500`} />
                  <CardContent className="p-8 relative z-10">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${passo.cor} flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                      {passo.icon}
                    </div>
                    <div className={`text-6xl font-bold bg-gradient-to-r ${passo.cor} bg-clip-text text-transparent mb-4 opacity-20`}>
                      {passo.numero}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-slate-100">
                      {passo.titulo}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {passo.descricao}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planos Section */}
      <section id="planos" className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800 mb-4">
              Planos para todos
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Escolha o plano ideal
              <span className="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                para você ou sua família
              </span>
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8">
              Comece grátis e faça upgrade quando quiser. Sem compromisso, cancele quando quiser.
            </p>

            {/* Toggle Mensal/Anual */}
            <div className="inline-flex items-center gap-3 bg-white dark:bg-slate-900 p-2 rounded-full shadow-lg">
              <button
                onClick={() => setPlanoSelecionado('mensal')}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  planoSelecionado === 'mensal'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                Mensal
              </button>
              <button
                onClick={() => setPlanoSelecionado('anual')}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                  planoSelecionado === 'anual'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                Anual
                <Badge className="bg-emerald-100 text-emerald-700 text-xs">-20%</Badge>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {planos.map((plano, i) => (
              <Card 
                key={i} 
                className={`border-0 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden ${
                  plano.destaque ? 'ring-2 ring-purple-500 scale-105' : ''
                }`}
              >
                {plano.destaque && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 text-sm font-bold rounded-bl-xl">
                    MAIS POPULAR
                  </div>
                )}
                <div className={`h-2 bg-gradient-to-r ${plano.destaque ? 'from-purple-500 to-pink-500' : 'from-slate-300 to-slate-400'}`} />
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-slate-100">{plano.nome}</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6">{plano.descricao}</p>
                  
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        R$ {planoSelecionado === 'anual' && plano.preco > 0 ? (plano.preco * 0.8).toFixed(2) : plano.preco.toFixed(2)}
                      </span>
                      {plano.preco > 0 && (
                        <span className="text-slate-500 dark:text-slate-400">/mês</span>
                      )}
                    </div>
                    {planoSelecionado === 'anual' && plano.preco > 0 && (
                      <p className="text-sm text-emerald-600 dark:text-emerald-400 mt-1">
                        Economize R$ {(plano.preco * 12 * 0.2).toFixed(2)}/ano
                      </p>
                    )}
                  </div>

                  <Button 
                    className={`w-full rounded-full mb-6 ${
                      plano.destaque 
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg' 
                        : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100'
                    }`}
                  >
                    {plano.preco === 0 ? 'Começar Grátis' : 'Assinar Agora'}
                  </Button>

                  <div className="space-y-3">
                    {plano.recursos.map((recurso, j) => (
                      <div key={j} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">{recurso}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Garantia */}
          <div className="text-center mt-12">
            <Card className="inline-block border-0 shadow-lg bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-lg">Garantia de 7 dias</p>
                  <p className="text-emerald-100 text-sm">Não gostou? Devolvemos 100% do seu dinheiro</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Depoimentos Section */}
      <section id="depoimentos" className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800 mb-4">
              O que nossos usuários dizem
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Mais de 50 mil pessoas
              <span className="block bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                economizando com a gente
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {depoimentos.map((depoimento, i) => (
              <Card key={i} className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(depoimento.estrelas)].map((_, j) => (
                      <Star key={j} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 mb-6 leading-relaxed italic">
                    "{depoimento.texto}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-2xl">
                      {depoimento.foto}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-slate-100">{depoimento.nome}</p>
                      <p className="text-sm text-slate-500">{depoimento.cargo}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-500 via-teal-600 to-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.5))]" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Pronto para economizar de verdade?
            </h2>
            <p className="text-xl text-emerald-50 mb-8 leading-relaxed">
              Junte-se a mais de 50 mil pessoas que já economizaram R$ 15 milhões usando o FinanSocial. 
              Comece grátis hoje mesmo, sem cartão de crédito.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="rounded-full bg-white text-emerald-600 hover:bg-emerald-50 shadow-2xl text-lg px-8 py-6 font-bold">
                Começar Grátis Agora
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6">
                <MessageCircle className="w-5 h-5 mr-2" />
                Falar com Vendas
              </Button>
            </div>
            <p className="text-emerald-100 text-sm mt-6">
              ✓ Sem cartão de crédito  ✓ Cancele quando quiser  ✓ Suporte 24/7
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                  <PiggyBank className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">FinanSocial</span>
              </div>
              <p className="text-sm leading-relaxed">
                O app de finanças pessoais que transforma economia em diversão.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Produto</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Recursos</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Planos</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Segurança</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Integrações</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Empresa</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Sobre nós</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Carreiras</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Contato</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Cookies</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Licenças</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm">
              © 2025 FinanSocial. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-emerald-400 transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-emerald-400 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
