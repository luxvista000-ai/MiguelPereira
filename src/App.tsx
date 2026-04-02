/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  ArrowRight, 
  Send, 
  Zap, 
  Lock
} from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { 
  Reveal, 
  LiveIndicator,
  PremiumBackground,
  Countdown,
  Parallax,
  Modal,
  AnimatedLogo,
  ViralButton
} from "./components/MicroInteractions";

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleTelegramJoin = () => {
    setIsRedirecting(true);
    
    // Register Lead on Meta Pixel
    if (typeof (window as any).fbq === 'function') {
      (window as any).fbq('track', 'Lead');
    }

    setTimeout(() => {
      window.open('https://t.me/MiguelPereirapriv', '_blank');
      setIsRedirecting(false);
      setActiveModal(null);
    }, 1500);
  };
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div ref={containerRef} className="relative min-h-screen selection:bg-gold selection:text-ink">
      <PremiumBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:py-6 bg-ink/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <AnimatedLogo className="w-10 h-10" />
            <span className="text-lg md:text-xl font-display font-bold tracking-tighter uppercase">
              Miguel <span className="text-gold">Pereira</span>
            </span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex items-center gap-8 text-sm font-display font-medium tracking-widest uppercase opacity-60"
          >
            <a href="#stats" className="hover:text-gold transition-colors">Resultados</a>
            <a href="#signals" className="hover:text-gold transition-colors">Estratégia</a>
            <ViralButton 
              onClick={() => setActiveModal('signals')}
              className="px-6 py-2 text-xs rounded-xl bg-gold/20 border-gold/30"
            >
              Últimas Vagas Grátis
            </ViralButton>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 pt-28 pb-12 overflow-hidden">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative z-10 max-w-4xl"
        >
          <Reveal delay={0.1}>
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 backdrop-blur-md mb-6">
              <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-display font-bold text-gold">Acesso Gratuito: Últimas Vagas</span>
            </div>
            <LiveIndicator />
          </Reveal>
          
          <Reveal delay={0.2}>
            <h1 className="text-4xl md:text-8xl font-bold tracking-tighter mt-4 mb-6 leading-[0.95] uppercase">
              O Teu Próximo <span className="serif italic lowercase tracking-normal">Win</span> <br />
              <span className="viral text-gold text-glow">Não Será por Sorte.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="text-base md:text-xl text-paper/60 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Devido ao elevado tráfego de alunos, o círculo privado de Miguel Pereira 
              tornar-se-á <span className="text-paper font-bold underline decoration-gold/50">100% pago</span> em breve. 
              Garante a tua vaga gratuita agora antes que a janela de acesso feche permanentemente.
            </p>
          </Reveal>

          <Reveal delay={0.4} yOffset={40} blur>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <ViralButton 
                onClick={() => setActiveModal('signals')}
                className="px-10 py-5 text-lg w-full sm:w-auto"
              >
                <Send className="w-5 h-5" />
                Aproveitar Vaga Grátis
                <ArrowRight className="w-5 h-5 transition-transform" />
              </ViralButton>
              <div className="flex items-center gap-2 text-xs font-display font-medium text-gold animate-pulse">
                <Lock className="w-4 h-4" />
                Últimas Vagas Gratuitas Disponíveis
              </div>
            </div>
          </Reveal>
        </motion.div>

        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <Parallax offset={100} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-[800px] h-[800px] bg-radial-glow opacity-20" />
          </Parallax>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-12 md:py-20 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-12 lg:gap-24">
          {[
            { label: "Taxa de Sucesso", value: 84, suffix: "%", icon: TrendingUp },
            { label: "Membros Ativos", value: 9700, suffix: "+", icon: Users },
            { label: "Vagas Grátis Restantes", value: 47, suffix: "", icon: Lock },
          ].map((stat, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <Parallax offset={i % 2 === 0 ? 20 : -20}>
                <div className="flex flex-col items-center text-center group">
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center mb-6 transition-transform duration-500">
                    <stat.icon className="w-6 h-6 text-gold" />
                  </div>
                  <div className="text-5xl md:text-7xl font-bold mb-2 viral tracking-wider">
                    {"prefix" in stat ? (stat as any).prefix : ""}{stat.value.toLocaleString()}{stat.suffix}
                  </div>
                  <div className="text-xs uppercase tracking-widest font-display font-semibold opacity-40">{stat.label}</div>
                </div>
              </Parallax>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Live Signals Section */}
      <section id="signals" className="py-12 md:py-20 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <Reveal>
              <div className="text-gold font-display font-semibold tracking-widest uppercase text-xs mb-3">O Meu Método</div>
              <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight uppercase tracking-tighter">
                Sinais do <span className="serif italic lowercase tracking-normal">Miguel</span> <br />
                <span className="opacity-40 text-3xl md:text-6xl viral">Direto no teu Telemóvel.</span>
              </h2>
              <p className="text-paper/60 text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
                Aproveita enquanto o acesso é gratuito. Devido ao elevado tráfego de alunos, 
                o grupo VIP passará a cobrar mensalidade em breve. Garante a tua vaga vitalícia 
                sem custos agora.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
                {[
                  "Algoritmo Validado por Mim",
                  "Alertas Instantâneos no Telegram",
                  "Gestão de Banca Profissional",
                  "Suporte Direto Comigo"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-6 h-6 rounded-full glass flex items-center justify-center transition-colors">
                      <ShieldCheck className="w-3 h-3 text-gold" />
                    </div>
                    <span className="text-sm font-display font-medium opacity-80">{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Cinematic Scarcity Section */}
      <section className="relative py-20 md:py-28 px-6 overflow-hidden bg-ink">
        {/* Immersive Background */}
        <div className="absolute inset-0 z-0">
          <Parallax offset={-150} className="absolute inset-0">
            <motion.img 
              initial={{ scale: 1.2, opacity: 0 }}
              whileInView={{ scale: 1.1, opacity: 0.3 }}
              transition={{ duration: 2, ease: "easeOut" }}
              src="https://images.unsplash.com/photo-1506318137071-a8e063b4bcc0?auto=format&fit=crop&q=80&w=2070" 
              alt="Cinematic Night Sky" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </Parallax>
          
          {/* Drifting Stars/Particles */}
          <div className="absolute inset-0">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: Math.random() * 100 + "%", 
                  y: Math.random() * 100 + "%",
                  opacity: Math.random() * 0.5
                }}
                animate={{
                  x: ["0%", "2%", "0%"],
                  y: ["0%", "-2%", "0%"],
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 10 + Math.random() * 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute w-[1px] h-[1px] bg-white rounded-full"
              />
            ))}
          </div>

          {/* Deep Gradients & Vignette */}
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-transparent to-ink" />
          <div className="absolute inset-0 bg-radial-glow opacity-30" />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <Reveal>
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
              <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-display font-bold text-paper/60">Janela de Acesso Limitada</span>
            </div>
            
            <h2 className="text-5xl md:text-8xl font-bold mb-6 tracking-tighter leading-none uppercase">
              O Acesso Grátis <br />
              <span className="viral text-gold">Vai Acabar.</span>
            </h2>
            
            <p className="text-paper/40 max-w-xl mx-auto mb-2 text-sm md:text-base uppercase tracking-widest font-display font-medium">
              Após o cronómetro, o grupo passará a ser pago:
            </p>
          </Reveal>

          <div className="mb-8 scale-90 md:scale-100">
            <Reveal delay={0.2}>
              <Countdown targetHours={1} targetMinutes={37} />
            </Reveal>
          </div>

          <Reveal delay={0.4} yOffset={40} blur>
            <div className="flex flex-col items-center gap-8">
              <ViralButton 
                onClick={() => setActiveModal('signals')}
                className="px-16 py-7 text-xl shadow-[0_0_50px_rgba(212,175,55,0.2)]"
              >
                <Send className="w-6 h-6" />
                Garantir Vaga Gratuita
                <ArrowRight className="w-6 h-6" />
              </ViralButton>
              <p className="text-[10px] uppercase tracking-[0.4em] font-display font-bold opacity-20">
                O site passará a ser pago após o fim do cronómetro
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-28 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
            <Reveal yOffset={40} blur>
              <div className="mb-12 flex justify-center">
                <AnimatedLogo className="w-20 h-20" />
              </div>
              <h2 className="text-4xl md:text-8xl font-bold mb-6 leading-tight uppercase tracking-tighter">
                Última Chance de <br />
                <span className="serif italic lowercase tracking-normal text-gold">Entrar Grátis.</span>
              </h2>
              <p className="text-paper/60 text-xl mb-10 max-w-2xl mx-auto font-light">
                Não deixes para amanhã. O volume de alunos está no limite e o site 
                passará a cobrar mensalidade assim que o tempo esgotar.
              </p>
              <div className="flex justify-center">
                <ViralButton 
                  onClick={() => setActiveModal('signals')}
                  className="px-16 py-6 text-xl"
                >
                  <Send className="w-6 h-6" />
                  Garantir Acesso Grátis
                  <ArrowRight className="w-6 h-6" />
                </ViralButton>
              </div>
            </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 opacity-40 text-[10px] uppercase tracking-widest font-display font-semibold">
          <div>© 2026 Miguel Pereira. Todos os Direitos Reservados.</div>
          <div className="flex gap-8">
            <span role="button" onClick={() => setActiveModal('privacy')} className="cursor-pointer hover:text-gold transition-colors">Política de Privacidade</span>
            <span role="button" onClick={() => setActiveModal('terms')} className="cursor-pointer hover:text-gold transition-colors">Termos de Serviço</span>
            <span role="button" onClick={() => setActiveModal('support')} className="cursor-pointer hover:text-gold transition-colors">Suporte VIP</span>
          </div>
          <div>Apenas para Maiores de 18 Anos • Joga com Responsabilidade</div>
        </div>
      </footer>

      {/* Modals */}
      <Modal 
        isOpen={activeModal === 'signals'} 
        onClose={() => setActiveModal(null)} 
        title="Acesso ao Grupo VIP"
      >
        <div className="text-center py-8">
          <div className="mb-8 flex justify-center">
            <AnimatedLogo className="w-24 h-24" />
          </div>
          <h4 className="text-2xl font-bold text-white mb-4 uppercase tracking-tighter">Estás Quase Lá!</h4>
          <p className="text-paper/60 mb-8 max-w-md mx-auto">
            Para garantir a tua vaga gratuita vitalícia, clica no botão abaixo para entrar no nosso canal oficial do Telegram.
          </p>
          
          <div className="space-y-6">
            <ViralButton 
              onClick={handleTelegramJoin}
              className="w-full py-6 text-xl"
            >
              {isRedirecting ? (
                <motion.div 
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="flex items-center gap-3"
                >
                  A Redirecionar...
                </motion.div>
              ) : (
                <>
                  <Send className="w-6 h-6" />
                  Entrar no Telegram Agora
                  <ArrowRight className="w-6 h-6" />
                </>
              )}
            </ViralButton>
            
            <div className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-gold/60">
              <ShieldCheck className="w-4 h-4" />
              Acesso Seguro e Verificado
            </div>
          </div>
        </div>
      </Modal>

      <Modal 
        isOpen={activeModal === 'privacy'} 
        onClose={() => setActiveModal(null)} 
        title="Política de Privacidade"
      >
        <div className="space-y-4">
          <p>A tua privacidade é importante para nós. Esta política explica como recolhemos e protegemos os teus dados.</p>
          <h4 className="text-white font-bold">1. Recolha de Dados</h4>
          <p>Recolhemos apenas informações básicas necessárias para o acesso ao grupo VIP, como o teu ID de Telegram ou e-mail de contacto.</p>
          <h4 className="text-white font-bold">2. Uso de Informação</h4>
          <p>Os teus dados são usados exclusivamente para enviar sinais, atualizações do grupo e suporte direto. Nunca partilhamos os teus dados com terceiros.</p>
          <h4 className="text-white font-bold">3. Segurança</h4>
          <p>Implementamos medidas de segurança rigorosas para garantir que a tua informação pessoal está protegida contra acessos não autorizados.</p>
        </div>
      </Modal>

      <Modal 
        isOpen={activeModal === 'terms'} 
        onClose={() => setActiveModal(null)} 
        title="Termos de Serviço"
      >
        <div className="space-y-4">
          <p>Ao acederes aos serviços de Miguel Pereira, concordas com os seguintes termos:</p>
          <h4 className="text-white font-bold">1. Idade Mínima</h4>
          <p>Deves ter pelo menos 18 anos de idade para utilizar os nossos serviços e participar no grupo VIP.</p>
          <h4 className="text-white font-bold">2. Natureza do Serviço</h4>
          <p>Os sinais fornecidos são baseados em análise de probabilidade. Não garantimos lucros certos e não nos responsabilizamos por perdas financeiras.</p>
          <h4 className="text-white font-bold">3. Uso Responsável</h4>
          <p>O jogo deve ser encarado como entretenimento. Recomendamos vivamente que jogues apenas o que podes permitir-te perder.</p>
        </div>
      </Modal>

      <Modal 
        isOpen={activeModal === 'support'} 
        onClose={() => setActiveModal(null)} 
        title="Suporte VIP"
      >
        <div className="space-y-4 text-center py-8">
          <p className="text-xl mb-4">Precisas de ajuda com o teu acesso?</p>
          <p>A nossa equipa de suporte está disponível 24/7 para te ajudar com qualquer questão técnica ou de faturação.</p>
          <div className="mt-8 p-6 bg-white/5 rounded-2xl border border-white/10">
            <p className="text-gold font-bold mb-2 uppercase tracking-widest text-xs">Contacto Direto</p>
            <p className="text-2xl font-bold serif italic">@SuporteMiguelVIP</p>
            <p className="text-[10px] opacity-40 mt-2">Clica no link do Telegram enviado após a compra</p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
