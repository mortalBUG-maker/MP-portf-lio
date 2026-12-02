/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Gamepad2,
  BookOpen,
  PenTool,
  Layout,
  Palette,
  Code2,
  Check,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Send,
  Layers,
} from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import GradientText from './components/GlitchText';
import CustomCursor from './components/CustomCursor';
import ArtistCard from './components/ArtistCard';
import DesignSystemVisual from './components/DesignSystemVisual';
import { ProjectItem } from './types';

import landingPageImg from './src/assets/images/portfolio_landing_page_1796219507661.jpg';
import webDesignImg from './src/assets/images/portfolio_web_design_1796219508048.jpg';
import graphicDesignImg from './src/assets/images/portfolio_graphic_design_1796219508210.jpg';
import gameUiImg from './src/assets/images/portfolio_game_ui_1796219508790.jpg';
import sketchbookImg from './src/assets/images/portfolio_illustration_sketch_1796219508966.jpg';
import aboutMiguelImg from './src/assets/images/about_miguel_universe_1796219509160.jpg';

const PROJECTS: ProjectItem[] = [
  {
    id: '1',
    title: 'Landing Pages de Impacto',
    category: 'Web & Conversão',
    year: '2025',
    image: landingPageImg,
    stack: ['React', 'Tailwind CSS', 'Motion'],
    description:
      'Páginas criadas do zero para prender a atenção logo nos primeiros segundos. Estrutura clara, carregamento rápido e foco em contar a história do seu projeto sem enrolação.',
  },
  {
    id: '2',
    title: 'Interfaces & Web Design',
    category: 'UI Design',
    year: '2025',
    image: webDesignImg,
    stack: ['Figma', 'Grid Editorial', 'Responsivo'],
    description:
      'Layouts organizados, fáceis de navegar e com respiro visual. Gosto de unir tipografia marcante, contraste bem pensado e microinterações que deixam o site vivo em qualquer tela.',
  },
  {
    id: '3',
    title: 'Design Gráfico & Cartazes',
    category: 'Direção Visual',
    year: '2024',
    image: graphicDesignImg,
    stack: ['Composição', 'Tipografia', 'Identidade'],
    description:
      'Peças visuais, cartazes geométricos e exploração de formas e texturas. Esse lado gráfico alimenta diretamente o meu trabalho na web para evitar sites genéricos.',
  },
  {
    id: '4',
    title: 'Mundos & UI para Jogos',
    category: 'Games & Conceito',
    year: '2025',
    image: gameUiImg,
    stack: ['HUD Design', 'Atmosfera', 'Worldbuilding'],
    description:
      'Sou muito fã de videogames e adoro estudar interfaces de jogos, menus estilizados e direção de arte. Muita da minha noção de imersão e ritmo visual vem das horas jogando.',
  },
  {
    id: '5',
    title: 'Sketchbook & Ilustração',
    category: 'Desenho & Traço',
    year: '2025',
    image: sketchbookImg,
    stack: ['Nanquim', 'Personagens', 'Wireframes'],
    description:
      'Antes de abrir o editor de código, quase tudo começa no papel. Desenhar personagens, testar ideias no caderno e rascunhar layouts à mão faz parte da minha rotina.',
  },
  {
    id: '6',
    title: 'Código & Sistema Visual',
    category: 'Front-end Craft',
    year: '2025',
    visualType: 'specimen',
    stack: ['TypeScript', 'Componentes', 'Tokens'],
    description:
      'Código limpo andando junto com estética. Criação de componentes reutilizáveis, paletas bem definidas e sistemas visuais práticos de evoluir no dia a dia.',
  },
];

const SERVICES = [
  {
    title: 'Landing Pages',
    subtitle: 'Para lançar sua ideia',
    accent: 'bg-white/5 border-white/15',
    highlightColor: 'text-white',
    icon: Layout,
    items: [
      'Layout exclusivo e 100% responsivo',
      'Código front-end rápido e organizado',
      'Animações leves e boa legibilidade',
    ],
    cta: 'Quero uma Landing Page',
  },
  {
    title: 'Web Design & UI',
    subtitle: 'Sites e interfaces completas',
    accent: 'bg-[#4fb7b3]/10 border-[#4fb7b3]/50',
    highlightColor: 'text-[#4fb7b3]',
    icon: Code2,
    items: [
      'Design de telas do rascunho ao protótipo',
      'Experiência fluida no celular e desktop',
      'Componentes prontos em React e Tailwind',
      'Cuidado com tipografia e contraste',
    ],
    cta: 'Bora desenhar um site',
  },
  {
    title: 'Design Gráfico',
    subtitle: 'Identidade com personalidade',
    accent: 'bg-[#637ab9]/10 border-[#637ab9]/50',
    highlightColor: 'text-[#a8fbd3]',
    icon: Palette,
    items: [
      'Cartazes, peças digitais e direção visual',
      'Paleta de cores e tipografia sob medida',
      'Ilustrações e elementos gráficos autorais',
      'Visual alinhado à sua história',
    ],
    cta: 'Criar identidade visual',
  },
];

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalImageError, setModalImageError] = useState(false);
  const [aboutImageError, setAboutImageError] = useState(false);

  const [selectedServiceIndex, setSelectedServiceIndex] = useState<number | null>(null);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [messageSent, setMessageSent] = useState(false);

  useEffect(() => {
    setModalImageError(false);
  }, [selectedProject]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedProject) return;
      if (e.key === 'ArrowLeft') navigateProject('prev');
      if (e.key === 'ArrowRight') navigateProject('next');
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 96;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const navigateProject = (direction: 'next' | 'prev') => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % PROJECTS.length
        : (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIndex]);
  };

  const handleSelectService = (index: number) => {
    setSelectedServiceIndex(index);
    setMessageSent(false);
    setSubmitError(null);
    const service = SERVICES[index];
    setContactMessage(
      `Oi Miguel! Tenho interesse em conversar sobre ${service.title.toLowerCase()}.`
    );
  };

  const handleSendContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim() || isSending) {
      return;
    }

    setIsSending(true);
    setSubmitError(null);

    try {
      const response = await fetch('https://formspree.io/f/xkjrdkne', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: contactName.trim(),
          email: contactEmail.trim(),
          service:
            selectedServiceIndex !== null
              ? SERVICES[selectedServiceIndex].title
              : 'Geral',
          message: contactMessage.trim(),
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const errorMsg =
          data?.errors?.[0]?.message ||
          'Não foi possível enviar sua mensagem agora. Tente novamente em instantes.';
        setSubmitError(errorMsg);
        return;
      }

      setMessageSent(true);
    } catch {
      setSubmitError(
        'Erro de conexão ao enviar sua mensagem. Verifique sua internet e tente novamente.'
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="relative min-h-screen text-white selection:bg-[#4fb7b3] selection:text-black cursor-auto md:cursor-none overflow-x-hidden">
      <CustomCursor />
      <FluidBackground />

      {/* Top Navigation — 3-Zone Contract */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between gap-8 px-6 md:px-10 py-5 mix-blend-difference">
        <a
          href="#topo"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-heading text-lg md:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 z-50"
          data-hover="true"
        >
          MIGUEL PEDRO
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-xs font-bold tracking-widest uppercase">
          {[
            { label: 'Projetos', id: 'projetos' },
            { label: 'Sobre Mim', id: 'sobre-mim' },
            { label: 'Serviços', id: 'contato' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="hover:text-[#a8fbd3] hover:underline underline-offset-8 transition-colors text-white cursor-pointer bg-transparent border-none whitespace-nowrap shrink-0"
              data-hover="true"
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => scrollToSection('contato')}
          className="hidden md:inline-block border border-white px-6 py-2.5 text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-200 text-white cursor-pointer bg-transparent whitespace-nowrap shrink-0"
          data-hover="true"
        >
          Bora Conversar
        </button>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white z-50 relative w-11 h-11 flex items-center justify-center"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-[#31326f]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {[
              { label: 'Projetos', id: 'projetos' },
              { label: 'Sobre Mim', id: 'sobre-mim' },
              { label: 'Serviços', id: 'contato' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-3xl font-heading font-bold text-white hover:text-[#a8fbd3] transition-colors uppercase bg-transparent border-none whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contato')}
              className="mt-4 border border-white px-8 py-3.5 text-sm font-bold tracking-widest uppercase bg-white text-black whitespace-nowrap"
            >
              Bora Conversar
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <header
        id="topo"
        className="relative h-[100svh] min-h-[620px] flex flex-col items-center justify-center overflow-hidden px-4"
      >
        <motion.div
          style={{ y, opacity }}
          className="z-10 text-center flex flex-col items-center w-full max-w-6xl pb-24 md:pb-20"
        >
          {/* Kicker Metadata — Clean unboxed typography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs md:text-sm font-mono text-[#a8fbd3] tracking-[0.2em] uppercase mb-5"
          >
            <span>Front-end</span>
            <span aria-hidden="true" className="text-white/50">·</span>
            <span>Landing Pages</span>
            <span aria-hidden="true" className="text-white/50">·</span>
            <span>Web &amp; Design Gráfico</span>
          </motion.div>

          {/* Main Hero Title */}
          <div className="relative w-full flex justify-center items-center">
            <GradientText
              text="MIGUEL PEDRO"
              as="h1"
              className="text-[11vw] sm:text-[9.5vw] md:text-[8.5vw] leading-[0.95] font-black tracking-tighter text-center [text-wrap:balance]"
            />
            <motion.div
              className="absolute -z-20 w-[45vw] h-[45vw] bg-white/5 blur-[40px] rounded-full pointer-events-none will-change-transform"
              animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.25, 0.5, 0.25] }}
              transition={{ duration: 6, repeat: Infinity }}
              style={{ transform: 'translateZ(0)' }}
            />
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: 'circOut' }}
            className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-white/50 to-transparent mt-5 md:mt-8 mb-6 md:mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-base md:text-xl font-light max-w-2xl mx-auto text-white/90 leading-relaxed drop-shadow-lg px-4"
          >
            Oi! Eu crio landing pages, sites e designs com personalidade — unindo código front-end, boas histórias e aquela energia de quem curte jogos, leitura e desenho.
          </motion.p>
        </motion.div>

        {/* MARQUEE DIVIDER */}
        <div className="absolute bottom-12 md:bottom-16 left-0 w-full py-4 md:py-5 bg-white text-black z-20 overflow-hidden border-y-4 border-black shadow-[0_0_40px_rgba(255,255,255,0.35)]">
          <motion.div
            className="flex w-fit will-change-transform"
            animate={{ x: '-50%' }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          >
            {[0, 1].map((key) => (
              <div key={key} className="flex whitespace-nowrap shrink-0">
                {[...Array(4)].map((_, i) => (
                  <span
                    key={i}
                    className="text-2xl md:text-6xl font-heading font-black px-8 flex items-center gap-4"
                  >
                    FRONT-END <span className="text-black text-xl md:text-3xl">●</span>{' '}
                    WEB DESIGN <span className="text-black text-xl md:text-3xl">●</span>{' '}
                    DESIGN GRÁFICO <span className="text-black text-xl md:text-3xl">●</span>
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </header>

      {/* PROJETOS / SHOWCASE SECTION */}
      <section id="projetos" className="relative z-10 py-20 md:py-28">
        <div className="max-w-[1600px] mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-12 md:mb-16 px-4">
            <h2 className="text-4xl md:text-7xl font-heading font-bold uppercase leading-[0.95] drop-shadow-lg [text-wrap:balance]">
              O Que Eu <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] to-[#4fb7b3]">
                Curto Criar
              </span>
            </h2>
            <p className="text-sm md:text-base text-white/75 max-w-md font-light leading-relaxed">
              Um recorte das áreas que mais gosto de explorar — de páginas rápidas na web até estudos gráficos, interfaces de jogos e rabiscos no papel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10 bg-black/20 backdrop-blur-sm">
            {PROJECTS.map((project) => (
              <ArtistCard
                key={project.id}
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE MIM SECTION */}
      <section
        id="sobre-mim"
        className="relative z-10 py-20 md:py-28 bg-black/20 backdrop-blur-sm border-t border-white/10 overflow-hidden"
      >
        <div
          className="absolute top-1/2 right-[-20%] w-[50vw] h-[50vw] bg-[#4fb7b3]/20 rounded-full blur-[40px] pointer-events-none will-change-transform"
          style={{ transform: 'translateZ(0)' }}
        />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col justify-center">
              <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6 leading-tight [text-wrap:balance]">
                Prazer, <br />
                <GradientText text="MIGUEL" className="text-5xl md:text-7xl" />
              </h2>
              <p className="text-base md:text-lg text-gray-200 mb-8 md:mb-10 font-light leading-relaxed drop-shadow-md">
                Sou apaixonado por front-end, landing pages, web design e design gráfico. Gosto de transformar ideias soltas em páginas leves, bonitas e fáceis de usar — sem complicação. Quando não estou ajustando pixels ou escrevendo código, estou recarregando as ideias nos meus hobbies favoritos:
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: Gamepad2,
                    title: 'Jogos & Imersão',
                    desc: 'Curto explorar mundos virtuais, interfaces criativas de RPGs e entender o que torna uma experiência divertida.',
                  },
                  {
                    icon: BookOpen,
                    title: 'Leitura & Histórias',
                    desc: 'Ler bons livros me ajuda a pensar em narrativa, ritmo e clareza na hora de estruturar uma página.',
                  },
                  {
                    icon: PenTool,
                    title: 'Desenho & Rabiscos',
                    desc: 'Adoro desenhar no caderno e testar composições à mão antes mesmo de abrir o computador.',
                  },
                ].map((hobby, i) => (
                  <div key={i} className="flex items-start gap-5">
                    <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 shrink-0">
                      <hobby.icon className="w-5 h-5 text-[#a8fbd3]" />
                    </div>
                    <div>
                      <h3 className="text-base md:text-lg font-bold mb-1 font-heading text-white">
                        {hobby.title}
                      </h3>
                      <p className="text-sm text-gray-300 leading-relaxed">{hobby.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[420px] lg:min-h-[620px] w-full order-1 lg:order-2">
              <div className="absolute inset-0 bg-gradient-to-br from-[#637ab9] to-[#4fb7b3] rounded-3xl rotate-2 opacity-25 blur-xl" />
              <div className="relative h-full w-full rounded-3xl overflow-hidden border border-white/15 group shadow-2xl bg-[#1a1b3b]">
                {!aboutImageError ? (
                  <img
                    src={aboutMiguelImg}
                    alt="Ilustração do espaço criativo de Miguel Pedro com monitor de design, livros, caderno de desenho e controle de videogame"
                    referrerPolicy="no-referrer"
                    onError={() => setAboutImageError(true)}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 will-change-transform"
                  />
                ) : (
                  <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#31326f] to-[#1a1b3b]">
                    <Layers className="w-12 h-12 text-[#a8fbd3] mb-3" />
                    <p className="font-heading text-xl font-bold text-white">
                      Café, Código &amp; Rabiscos
                    </p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10">
                  <div className="text-xs font-mono text-[#a8fbd3] uppercase tracking-widest mb-2">
                    Bastidores do Dia a Dia
                  </div>
                  <div className="text-xl md:text-2xl font-heading font-bold text-white">
                    Café, Código, Jogos &amp; Sketchbook
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS & CONTATO SECTION */}
      <section id="contato" className="relative z-10 py-20 md:py-28 px-4 md:px-6 bg-black/30 backdrop-blur-lg border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl md:text-7xl font-heading font-bold text-white uppercase tracking-tight [text-wrap:balance]">
              Bora Criar Algo Junto?
            </h2>
            <p className="text-[#a8fbd3] font-mono uppercase tracking-widest mt-4 text-xs md:text-sm">
              Escolha o que você precisa para o seu projeto
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => {
              const isSelected = selectedServiceIndex === i;
              const ServiceIcon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.2 }}
                  className={`relative p-8 md:p-10 border backdrop-blur-md flex flex-col min-h-[420px] transition-colors duration-200 ${service.accent} ${
                    isSelected ? 'ring-2 ring-[#a8fbd3]' : ''
                  } will-change-transform`}
                  data-hover="true"
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-xs font-mono uppercase tracking-widest text-white/70">
                        {service.subtitle}
                      </span>
                      <ServiceIcon className={`w-5 h-5 ${service.highlightColor}`} />
                    </div>
                    <h3 className={`text-2xl md:text-3xl font-heading font-bold mb-6 ${service.highlightColor}`}>
                      {service.title}
                    </h3>
                    <ul className="space-y-4 text-sm text-gray-200">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <Check className="w-4 h-4 text-[#a8fbd3] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectService(i)}
                    className={`w-full py-3.5 px-4 text-xs font-bold uppercase tracking-[0.18em] border transition-all duration-200 mt-8 cursor-pointer ${
                      isSelected
                        ? 'bg-[#a8fbd3] text-black border-[#a8fbd3]'
                        : 'border-white/25 text-white hover:bg-white hover:text-black'
                    }`}
                    data-hover="true"
                  >
                    {isSelected ? 'Selecionado' : service.cta}
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Contact Panel */}
          <AnimatePresence>
            {selectedServiceIndex !== null && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.25 }}
                className="mt-10 max-w-3xl mx-auto border border-[#4fb7b3]/40 bg-[#1a1b3b]/90 backdrop-blur-xl p-6 md:p-8"
              >
                {!messageSent ? (
                  <form onSubmit={handleSendContact} className="space-y-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-mono uppercase tracking-widest text-[#a8fbd3]">
                          Contato Direto · {SERVICES[selectedServiceIndex].title}
                        </p>
                        <h4 className="text-xl md:text-2xl font-heading font-bold text-white mt-1">
                          Me conta sua ideia
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedServiceIndex(null)}
                        className="p-2 text-white/60 hover:text-white transition-colors"
                        aria-label="Fechar formulário"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-mono uppercase tracking-wider text-white/75 mb-2"
                        >
                          Seu nome
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Como posso te chamar?"
                          className="w-full bg-black/30 border border-white/15 px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#a8fbd3]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-mono uppercase tracking-wider text-white/75 mb-2"
                        >
                          Seu e-mail *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="voce@exemplo.com"
                          className="w-full bg-black/30 border border-white/15 px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#a8fbd3]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block text-xs font-mono uppercase tracking-wider text-white/75 mb-2"
                        >
                          Área de interesse
                        </label>
                        <input
                          id="contact-service"
                          name="service"
                          type="text"
                          readOnly
                          value={SERVICES[selectedServiceIndex].title}
                          className="w-full bg-black/20 border border-white/10 px-4 py-3 text-sm text-[#a8fbd3] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-msg"
                        className="block text-xs font-mono uppercase tracking-wider text-white/75 mb-2"
                      >
                        Sobre o projeto
                      </label>
                      <textarea
                        id="contact-msg"
                        name="message"
                        rows={3}
                        required
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        className="w-full bg-black/30 border border-white/15 px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#a8fbd3]"
                      />
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="border border-rose-400/50 bg-rose-950/50 px-4 py-3 text-xs md:text-sm text-rose-200"
                      >
                        {submitError}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-end gap-4">
                      <button
                        type="submit"
                        disabled={isSending}
                        className="inline-flex items-center gap-2 bg-[#a8fbd3] text-black px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                        data-hover="true"
                      >
                        <Send className="w-4 h-4" />
                        <span>{isSending ? 'Enviando...' : 'Enviar Mensagem'}</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-4 space-y-3" role="status" aria-live="polite">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#a8fbd3]/15 text-[#a8fbd3] mb-1">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-heading font-bold text-white">
                      Mensagem enviada! Valeu, {contactName}!
                    </h4>
                    <p className="text-sm text-gray-300 max-w-md mx-auto">
                      Recebi sua ideia sobre <span className="text-[#a8fbd3]">{SERVICES[selectedServiceIndex].title}</span>. Assim que puder, respondo para <span className="text-white">{contactEmail}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setMessageSent(false);
                        setContactName('');
                        setContactEmail('');
                        setContactMessage('');
                        setSelectedServiceIndex(null);
                      }}
                      className="mt-2 inline-block border border-white/25 px-5 py-2 text-xs font-bold uppercase tracking-widest text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                    >
                      Fechar
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/10 py-12 md:py-16 bg-black/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div>
            <div className="font-heading text-2xl md:text-3xl font-bold tracking-tight mb-3 text-white">
              MIGUEL PEDRO
            </div>
            <p className="text-xs md:text-sm font-mono text-gray-400">
              Front-end · Landing Pages · Web Design · Design Gráfico
            </p>
          </div>

          <div className="flex gap-6 md:gap-8 flex-wrap text-xs font-bold uppercase tracking-widest">
            <button
              type="button"
              onClick={() => scrollToSection('projetos')}
              className="text-gray-400 hover:text-white transition-colors cursor-pointer bg-transparent border-none"
              data-hover="true"
            >
              Projetos
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('sobre-mim')}
              className="text-gray-400 hover:text-white transition-colors cursor-pointer bg-transparent border-none"
              data-hover="true"
            >
              Sobre Mim
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contato')}
              className="text-gray-400 hover:text-white transition-colors cursor-pointer bg-transparent border-none"
              data-hover="true"
            >
              Contato
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-[#a8fbd3] hover:text-white transition-colors cursor-pointer bg-transparent border-none"
              data-hover="true"
            >
              Topo
            </button>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md cursor-auto"
          >
            <motion.div
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#1a1b3b] border border-white/15 overflow-hidden flex flex-col md:flex-row shadow-2xl shadow-[#4fb7b3]/15"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                data-hover="true"
                aria-label="Fechar detalhes"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Navigation Buttons */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateProject('prev');
                }}
                className="absolute left-4 bottom-4 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-20 p-3 rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors border border-white/15 backdrop-blur-sm cursor-pointer"
                data-hover="true"
                aria-label="Projeto anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateProject('next');
                }}
                className="absolute right-4 bottom-4 md:top-1/2 md:bottom-auto md:-translate-y-1/2 md:right-6 z-20 p-3 rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors border border-white/15 backdrop-blur-sm cursor-pointer"
                data-hover="true"
                aria-label="Próximo projeto"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Visual Side */}
              <div className="w-full md:w-1/2 h-72 md:h-auto min-h-[320px] relative overflow-hidden bg-[#191a3d]">
                <AnimatePresence mode="wait">
                  {selectedProject.visualType === 'specimen' ? (
                    <motion.div
                      key={selectedProject.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="absolute inset-0"
                    >
                      <DesignSystemVisual />
                    </motion.div>
                  ) : selectedProject.image && !modalImageError ? (
                    <motion.img
                      key={selectedProject.id}
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      onError={() => setModalImageError(true)}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#31326f] to-[#1a1b3b]">
                      <Layers className="w-10 h-10 text-[#a8fbd3] mb-2" />
                      <span className="font-heading text-lg font-bold text-white">
                        {selectedProject.title}
                      </span>
                    </div>
                  )}
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b3b] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#1a1b3b]/80 pointer-events-none" />
              </div>

              {/* Content Side */}
              <div className="w-full md:w-1/2 p-8 pb-20 md:p-12 md:pr-16 flex flex-col justify-center relative">
                <motion.div
                  key={selectedProject.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="text-[#4fb7b3] font-mono text-xs tracking-widest uppercase mb-3 tabular-nums">
                    {selectedProject.year} · {selectedProject.category}
                  </div>

                  <h3 className="text-3xl md:text-5xl font-heading font-bold uppercase leading-tight mb-3 text-white">
                    {selectedProject.title}
                  </h3>

                  <p className="text-sm text-[#a8fbd3] font-mono tracking-wider uppercase mb-6">
                    {selectedProject.stack.join(' · ')}
                  </p>

                  <div className="h-px w-16 bg-white/20 mb-6" />

                  <p className="text-gray-300 leading-relaxed text-base md:text-lg font-light mb-8">
                    {selectedProject.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(null);
                      scrollToSection('contato');
                    }}
                    className="border border-white/30 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                    data-hover="true"
                  >
                    Quero um projeto assim
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;