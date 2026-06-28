import React, { useEffect, useState } from "react";
import { Droplet, CheckCircle, Clock, FileX, LayoutDashboard, GitBranch, Calendar, Camera, BarChart2, Users, Archive, Shield, Lock, ChevronRight, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { DashboardMockup } from "@/components/DashboardMockup";
import { Reveal } from "@/hooks/useScrollReveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "wouter";

// Reusable Components
const ButtonPrimary = ({ children, className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button 
    className={`bg-gradient-to-br from-[var(--lm-blue)] to-[var(--lm-blue-highlight)] text-white px-7 py-3 rounded-lg font-semibold text-[15px] hover:shadow-[0_0_20px_rgba(0,191,255,0.4)] transition-all duration-200 ${className}`}
    {...props}
  >
    {children}
  </button>
);

const ButtonSecondary = ({ children, className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button 
    className={`bg-transparent text-white border-[1.5px] border-[rgba(30,136,229,0.4)] px-7 py-3 rounded-lg font-semibold text-[15px] hover:border-[var(--lm-blue-highlight)] hover:bg-[rgba(0,191,255,0.05)] transition-all duration-200 ${className}`}
    {...props}
  >
    {children}
  </button>
);

const ButtonGhost = ({ children, className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button 
    className={`bg-transparent text-[var(--lm-text-secondary)] font-medium text-[15px] hover:text-white transition-colors duration-200 ${className}`}
    {...props}
  >
    {children}
  </button>
);

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-block uppercase font-semibold text-[11px] md:text-xs text-[var(--lm-text-accent)] bg-[rgba(0,191,255,0.08)] border border-[rgba(0,191,255,0.2)] rounded-full px-3 py-1 mb-6 tracking-[0.08em]">
    {children}
  </div>
);

const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-[var(--lm-bg-secondary)] border border-[var(--lm-border-default)] rounded-2xl p-7 md:p-8 hover:border-[var(--lm-border-hover)] hover:shadow-[0_0_24px_rgba(0,191,255,0.1)] transition-all duration-200 ${className}`}>
    {children}
  </div>
);

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--lm-bg-primary)] text-white selection:bg-[var(--lm-blue)] selection:text-white overflow-x-hidden">
      
      {/* 1. NAVBAR */}
      <nav className={`fixed top-0 left-0 right-0 h-16 z-50 transition-all duration-300 ${scrolled ? 'backdrop-blur-md bg-[rgba(11,15,26,0.9)] border-b border-[rgba(30,136,229,0.1)]' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} data-testid="link-logo">
            <Droplet className="text-[var(--lm-blue-highlight)]" size={24} fill="currentColor" fillOpacity={0.2} />
            <span className="font-bold text-xl text-white">Lava-me</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {['Recursos', 'Como Funciona', 'Segurança', 'Preços'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollTo(item.toLowerCase().replace(' ', '-').replace('ç', 'c'))}
                className="text-sm font-medium text-[var(--lm-text-secondary)] hover:text-white transition-colors"
                data-testid={`link-nav-${item.toLowerCase().replace(' ', '-')}`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <ButtonGhost className="hidden sm:block" data-testid="button-login">Entrar</ButtonGhost>
            <ButtonPrimary className="py-2 px-5 text-sm" data-testid="button-nav-demo">Solicitar Demo</ButtonPrimary>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="relative min-h-[100dvh] pt-32 pb-20 px-6 flex items-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_50%,rgba(30,136,229,0.12),transparent)] pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 items-center">
          <div className="flex flex-col items-start z-10">
            <Reveal>
              <h1 className="text-[56px] md:text-[60px] lg:text-[72px] font-extrabold leading-[1.1] tracking-[-0.03em] mb-6">
                Transforme seu lava-jato em uma <span className="gradient-text">operação inteligente</span>.
              </h1>
            </Reveal>
            <Reveal staggerDelay={100}>
              <p className="text-lg text-[var(--lm-text-secondary)] leading-[1.7] max-w-2xl mb-10">
                Gerencie serviços, funcionários, agendamentos, faturamento e acompanhe cada veículo em tempo real. Mais organização para sua equipe e mais transparência para seus clientes.
              </p>
            </Reveal>
            <Reveal staggerDelay={200}>
              <div className="flex flex-wrap gap-4 mb-12">
                <ButtonPrimary data-testid="button-hero-demo">Solicitar Demonstração</ButtonPrimary>
                <ButtonSecondary data-testid="button-hero-start">Começar Agora</ButtonSecondary>
              </div>
            </Reveal>
            <Reveal staggerDelay={300}>
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: CheckCircle, value: '100%', label: 'Rastreabilidade' },
                  { icon: Clock, value: '24/7', label: 'Tempo real' },
                  { icon: FileX, value: '0', label: 'Papel' }
                ].map((badge, i) => (
                  <div key={i} className="flex items-center gap-2 bg-[var(--lm-bg-secondary)] border border-[rgba(30,136,229,0.2)] rounded-lg py-2 px-4">
                    <badge.icon className="text-[var(--lm-blue)]" size={16} />
                    <span className="font-bold text-white text-base leading-none">{badge.value}</span>
                    <span className="text-[13px] text-[var(--lm-text-secondary)] leading-none">{badge.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="relative z-10 w-full mt-10 lg:mt-0">
            <Reveal staggerDelay={200}>
              <DashboardMockup />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. WHY LAVA-ME */}
      <section id="recursos" className="py-24 px-6 bg-[var(--lm-bg-secondary)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <Eyebrow>⚡ Por que Lava-me</Eyebrow>
              <h2 className="text-[40px] md:text-[48px] font-bold leading-[1.15] tracking-[-0.02em] mb-6">
                Tudo que seu lava-jato precisa em um único sistema
              </h2>
              <p className="text-lg text-[var(--lm-text-secondary)] leading-[1.7]">
                Pare de usar planilhas, anotações e grupos de mensagens para controlar sua operação.
              </p>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: LayoutDashboard, title: "Gestão Completa", desc: "Cadastre funcionários, serviços, preços, horários e acompanhe toda a operação em um único painel." },
              { icon: GitBranch, title: "Esteira de Produção", desc: "Visualize exatamente em qual etapa cada veículo está e elimine gargalos no atendimento." },
              { icon: Calendar, title: "Agendamentos Inteligentes", desc: "Controle horários, evite conflitos e organize a capacidade diária do estabelecimento." },
              { icon: Camera, title: "Evidências Fotográficas", desc: "Registre fotos antes e depois do serviço para garantir transparência e segurança." },
              { icon: BarChart2, title: "Dashboard Gerencial", desc: "Acompanhe produtividade, faturamento, eficiência da equipe e indicadores estratégicos." },
              { icon: Users, title: "Experiência do Cliente", desc: "O cliente acompanha o serviço em tempo real, recebe atualizações e visualiza o resultado final." },
            ].map((feat, i) => (
              <Reveal key={i} staggerDelay={i * 80}>
                <Card className="h-full">
                  <div className="w-10 h-10 rounded-lg bg-[rgba(30,136,229,0.12)] flex items-center justify-center mb-6">
                    <feat.icon className="text-[var(--lm-blue-highlight)]" size={20} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feat.title}</h3>
                  <p className="text-[15px] text-[var(--lm-text-secondary)] leading-[1.6]">
                    {feat.desc}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section id="como-funciona" className="py-24 px-6 bg-[var(--lm-bg-primary)] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <Reveal>
              <Eyebrow>🔄 Como Funciona</Eyebrow>
              <h2 className="text-[40px] md:text-[48px] font-bold leading-[1.15] tracking-[-0.02em]">
                Do agendamento à entrega do veículo
              </h2>
            </Reveal>
          </div>
          
          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-6 left-12 right-12 h-px border-t-2 border-dashed border-[rgba(30,136,229,0.3)] z-0" />
            
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-6 relative z-10">
              {[
                { title: "Cliente agenda", desc: "Escolhe data, horário e serviço." },
                { title: "Veículo é recebido", desc: "Registro da entrada e fotos iniciais." },
                { title: "Serviço iniciado", desc: "Equipe acompanha a OS pela esteira de produção." },
                { title: "Atualizações em tempo real", desc: "Cliente acompanha o andamento diretamente pelo aplicativo." },
                { title: "Entrega concluída", desc: "Fotos finais e histórico ficam disponíveis para consulta." }
              ].map((step, i) => (
                <Reveal key={i} staggerDelay={i * 100} className="flex-1">
                  <div className="relative flex flex-row lg:flex-col items-start gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-[var(--lm-blue)] to-[var(--lm-blue-highlight)] flex items-center justify-center text-white font-bold text-lg shadow-[0_0_15px_rgba(0,191,255,0.3)] z-10">
                      {i + 1}
                    </div>
                    <Card className="flex-1 !p-6 lg:mt-4 w-full">
                      <h4 className="text-lg font-semibold text-white mb-2">{step.title}</h4>
                      <p className="text-sm text-[var(--lm-text-secondary)] leading-[1.6]">
                        {step.desc}
                      </p>
                    </Card>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ / RESPONDE */}
      <section id="seguranca" className="py-24 px-6 bg-[var(--lm-bg-secondary)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <Eyebrow>💬 Lava-me Responde</Eyebrow>
              <h2 className="text-[40px] md:text-[48px] font-bold leading-[1.15] tracking-[-0.02em] mb-6">
                Pergunte. O Lava-me responde.
              </h2>
              <p className="text-lg text-[var(--lm-text-secondary)] leading-[1.7]">
                Informações importantes disponíveis em segundos para clientes e gestores.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <Reveal staggerDelay={100}>
              <div className="flex flex-col gap-6">
                <div className="inline-block bg-[rgba(30,136,229,0.1)] text-[var(--lm-blue-highlight)] px-4 py-1.5 rounded-full text-sm font-semibold w-max border border-[rgba(30,136,229,0.2)]">
                  Para Clientes
                </div>
                <Accordion type="single" collapsible className="w-full">
                  {[
                    "Quando meu carro ficará pronto?",
                    "Meu veículo já entrou para lavagem?",
                    "Posso cancelar meu agendamento?",
                    "Como ficou meu veículo?"
                  ].map((q, i) => (
                    <AccordionItem key={i} value={`client-${i}`} className="border-b border-[rgba(255,255,255,0.06)]">
                      <AccordionTrigger className="text-white text-base font-medium hover:text-[var(--lm-blue-highlight)] hover:no-underline py-5 text-left">
                        {q}
                      </AccordionTrigger>
                      <AccordionContent className="text-[14px] text-[var(--lm-text-secondary)] bg-[rgba(30,136,229,0.05)] p-4 rounded-b-lg mb-2">
                        O Lava-me oferece total transparência. Através do aplicativo ou link de acompanhamento, você tem a resposta exata para essa pergunta em tempo real.
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </Reveal>

            <Reveal staggerDelay={200}>
              <div className="flex flex-col gap-6">
                <div className="inline-block bg-[rgba(30,136,229,0.1)] text-[var(--lm-blue-highlight)] px-4 py-1.5 rounded-full text-sm font-semibold w-max border border-[rgba(30,136,229,0.2)]">
                  Para Gestores
                </div>
                <Accordion type="single" collapsible className="w-full">
                  {[
                    "Quantos carros estão agendados para hoje?",
                    "Qual funcionário realizou mais serviços?",
                    "Qual etapa está gerando atrasos?",
                    "Quanto faturamos este mês?"
                  ].map((q, i) => (
                    <AccordionItem key={i} value={`manager-${i}`} className="border-b border-[rgba(255,255,255,0.06)]">
                      <AccordionTrigger className="text-white text-base font-medium hover:text-[var(--lm-blue-highlight)] hover:no-underline py-5 text-left">
                        {q}
                      </AccordionTrigger>
                      <AccordionContent className="text-[14px] text-[var(--lm-text-secondary)] bg-[rgba(30,136,229,0.05)] p-4 rounded-b-lg mb-2">
                        Acesse seu dashboard gerencial de qualquer lugar. Todos os dados da sua operação são processados automaticamente para entregar essas métricas na tela inicial.
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. SECURITY */}
      <section className="py-24 px-6 bg-[var(--lm-bg-primary)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <Eyebrow>🔒 Segurança</Eyebrow>
              <h2 className="text-[40px] md:text-[48px] font-bold leading-[1.15] tracking-[-0.02em] mb-6">
                Transparência e proteção para seu negócio
              </h2>
              <p className="text-lg text-[var(--lm-text-secondary)] leading-[1.7]">
                Cada serviço registrado, cada etapa documentada.
              </p>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Camera, title: "Registro Fotográfico", desc: "Fotos antes e depois do serviço garantem evidências e respaldo para ambas as partes." },
              { icon: Archive, title: "Histórico Completo", desc: "Todas as ordens de serviço permanecem armazenadas e disponíveis para consulta." },
              { icon: Shield, title: "Controle de Acesso", desc: "Permissões específicas para gestores e colaboradores." },
              { icon: Lock, title: "Dados Protegidos", desc: "Informações armazenadas com segurança e monitoramento contínuo." }
            ].map((feat, i) => (
              <Reveal key={i} staggerDelay={i * 100}>
                <Card className="h-full">
                  <div className="w-10 h-10 rounded-lg bg-[rgba(30,136,229,0.12)] flex items-center justify-center mb-6">
                    <feat.icon className="text-[var(--lm-blue-highlight)]" size={20} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feat.title}</h3>
                  <p className="text-[15px] text-[var(--lm-text-secondary)] leading-[1.6]">
                    {feat.desc}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HIGHLIGHT STRIP */}
      <section className="bg-gradient-to-br from-[var(--lm-blue)] to-[var(--lm-blue-highlight)] px-6 py-12 md:py-16">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <h2 className="text-[28px] md:text-[32px] font-bold text-white leading-tight">
              Menos papel. Menos confusão. Mais controle. Mais faturamento.
            </h2>
          </Reveal>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section id="precos" className="py-32 px-6 bg-[var(--lm-bg-surface)] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_50%,rgba(30,136,229,0.15),transparent)] pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Reveal>
            <h2 className="text-[40px] md:text-[48px] font-bold text-white leading-[1.15] tracking-[-0.02em] mb-6">
              Seu lava-jato merece uma gestão à altura da qualidade do seu serviço.
            </h2>
            <p className="text-lg text-[var(--lm-text-secondary)] leading-[1.7] mb-10 max-w-2xl mx-auto">
              Modernize sua operação, aumente a produtividade da equipe e entregue mais confiança aos seus clientes.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <ButtonPrimary data-testid="button-cta-demo">Solicitar Demonstração</ButtonPrimary>
              <ButtonSecondary data-testid="button-cta-sales">Falar com Especialista</ButtonSecondary>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-[var(--lm-bg-dark)] border-t border-[rgba(30,136,229,0.1)] pt-16 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <Droplet className="text-[var(--lm-blue-highlight)]" size={24} fill="currentColor" fillOpacity={0.2} />
                <span className="font-bold text-xl text-white">Lava-me</span>
              </div>
              <p className="text-[14px] text-[var(--lm-text-secondary)] leading-[1.6] max-w-[280px]">
                A plataforma completa para gestão inteligente de lava-jatos.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-[var(--lm-text-secondary)] hover:text-[var(--lm-blue-highlight)] transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-[var(--lm-text-secondary)] hover:text-[var(--lm-blue-highlight)] transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="text-[var(--lm-text-secondary)] hover:text-[var(--lm-blue-highlight)] transition-colors">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>
            
            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-white mb-2">Produto</h4>
              {['Recursos', 'Planos', 'Demonstração', 'Integrações'].map(link => (
                <a key={link} href="#" className="text-[14px] text-[var(--lm-text-secondary)] hover:text-white transition-colors">{link}</a>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-white mb-2">Empresa</h4>
              {['Sobre', 'Contato', 'Blog', 'Suporte'].map(link => (
                <a key={link} href="#" className="text-[14px] text-[var(--lm-text-secondary)] hover:text-white transition-colors">{link}</a>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="font-semibold text-white mb-2">Contato</h4>
              <span className="text-[14px] text-[var(--lm-text-secondary)]">contato@lavame.com.br</span>
              <span className="text-[14px] text-[var(--lm-text-secondary)]">WhatsApp Comercial</span>
              <span className="text-[14px] text-[var(--lm-text-secondary)]">Redes Sociais</span>
            </div>
          </div>

          <div className="border-t border-[rgba(255,255,255,0.06)] pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="text-[14px] text-[var(--lm-text-secondary)]">
              © 2026 Lava-me. Todos os direitos reservados.
            </span>
            <div className="flex gap-6">
              <a href="#" className="text-[14px] text-[var(--lm-text-secondary)] hover:text-white transition-colors">Política de Privacidade</a>
              <a href="#" className="text-[14px] text-[var(--lm-text-secondary)] hover:text-white transition-colors">Termos de Uso</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
