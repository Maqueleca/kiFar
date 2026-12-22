"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BellRing, Check, ChevronDown, CircleHelp, LockKeyhole, MapPin, Menu, Minus, PackageSearch, Plus, ScanLine, ShieldCheck, Stethoscope, X } from "lucide-react";
import {
  CompareCard,
  ConnectPharmacyCard,
  DashboardMiniCard,
  HelloCard,
  NearbyPharmacyCard,
  PharmacyListCard,
  PrescriptionStatusCard,
  RecipeCard,
  ReservationCard,
  ReservationsFilterCard,
  SearchCard,
  StockCard,
} from "./MockCards";

const cities = ["Luanda", "Talatona", "Kilamba", "Viana", "Belas", "Cacuaco", "Ingombota", "Maianga"];

const benefits = [
  {
    icon: PackageSearch,
    title: "Pesquisa que entende o que procura",
    body: "Encontre pelo nome, princípio ativo ou farmácia — sem depender de uma só opção.",
    tone: "mint",
  },
  {
    icon: MapPin,
    title: "Decida pela proximidade e preço",
    body: "Veja disponibilidade, distância e valores em Kwanza antes de sair de casa.",
    tone: "sage",
  },
  {
    icon: ScanLine,
    title: "Receita enviada com segurança",
    body: "Anexe a receita e receba a confirmação da farmácia no mesmo fluxo.",
    tone: "cream",
  },
  {
    icon: BellRing,
    title: "Acompanhe cada etapa",
    body: "Da reserva à confirmação, sabe quando o seu pedido está pronto para levantar.",
    tone: "dark",
  },
];

const faqs = [
  ["Como encontro um medicamento?", "Pesquise pelo nome do medicamento, princípio ativo ou pelo nome de uma farmácia. O Ki-Farma mostra as opções disponíveis para comparar."],
  ["Posso reservar antes de ir à farmácia?", "Sim. Depois de escolher uma opção disponível, envie o pedido de reserva e acompanhe o estado até à confirmação da farmácia."],
  ["Como funciona o envio de receitas?", "Anexe uma fotografia ou ficheiro da receita. A farmácia recebe o pedido, analisa e informa a disponibilidade para a sua reserva."],
  ["Os preços são apresentados em Kwanza?", "Sim. O Ki-Farma apresenta os valores em Kwanza para facilitar a comparação entre as farmácias participantes."],
] as const;

const menus = {
  produto: {
    label: "Produto",
    title: "Tudo para encontrar e reservar com confiança.",
    links: [
      ["Pesquisar medicamentos", "#produto"],
      ["Comparar preços", "#produto"],
      ["Reservas e receitas", "#como-funciona"],
    ],
  },
  comoFunciona: {
    label: "Como funciona",
    title: "Do que precisa até ao levantamento, sem complicações.",
    links: [
      ["1. Pesquisar", "#como-funciona"],
      ["2. Comparar e reservar", "#como-funciona"],
      ["3. Levantar na farmácia", "#como-funciona"],
    ],
  },
  acessos: {
    label: "Acessos",
    title: "Uma experiência pensada para cada utilizador.",
    links: [
      ["Área do cliente", "/registro"],
      ["Portal da farmácia", "/login"],
      ["Administração", "/login"],
    ],
  },
} as const;

type MenuKey = keyof typeof menus;

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="w-8 h-8 rounded-lg bg-forest-900 text-white flex items-center justify-center">
        <Stethoscope className="w-4 h-4" />
      </span>
      <span className="text-[17px] font-semibold tracking-tight">Ki-Farma</span>
      <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-mint-500/15 text-mint-700 border border-mint-500/25">
        Angola
      </span>
    </Link>
  );
}

function Cta({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 h-11 px-5 rounded-full text-[14px] font-medium transition-opacity hover:opacity-80 ${
        dark
          ? "bg-forest-900 text-white shadow-pill"
          : "bg-white/70 text-forest-900 border border-forest-900/10"
      }`}
    >
      {children}
      <ArrowUpRight className="w-4 h-4" />
    </Link>
  );
}

export function HomeLanding() {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  const reveal = {
    initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: reduceMotion ? 0 : 0.68, ease: [0.16, 1, 0.3, 1] as const },
  };

  const revealScale = {
    initial: reduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 26, scale: 0.975 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, amount: 0.1 },
    transition: { duration: reduceMotion ? 0 : 0.78, ease: [0.16, 1, 0.3, 1] as const },
  };

  useEffect(() => {
    const updateHeader = () => setHasScrolled(window.scrollY > 12);
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setActiveMenu(null);

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const closeMenus = () => {
    setActiveMenu(null);
    setOpen(false);
  };

  return (
    <div className="nova-landing min-h-screen overflow-x-hidden">
      <header className={`sticky top-0 z-50 transition-all duration-300 ${hasScrolled || activeMenu ? "border-b border-forest-900/10 bg-[#f5fbf9]/95" : "bg-[#f5fbf9]/80"} backdrop-blur-md`}>
        <div className="max-w-[1180px] mx-auto px-5 h-[72px] flex items-center justify-between">
          <Logo />
          <nav className="hidden md:flex items-center gap-8 text-[14px] text-forest-800/70">
            {(Object.keys(menus) as MenuKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveMenu((current) => (current === key ? null : key))}
                className={`inline-flex items-center gap-1 transition-colors hover:text-forest-900 ${activeMenu === key ? "text-forest-900" : ""}`}
                aria-expanded={activeMenu === key}
                aria-controls="landing-mega-menu"
              >
                {menus[key].label}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeMenu === key ? "rotate-180" : ""}`} />
              </button>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-2.5">
            <Cta href="/login">Iniciar sessão</Cta>
            <Cta href="/registro" dark>Criar conta</Cta>
          </div>
          <button className="md:hidden p-2" onClick={() => setOpen((v) => !v)} aria-label="Menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="md:hidden px-5 pb-5 flex flex-col gap-3 border-t border-forest-900/5">
            <a href="#produto" className="pt-3" onClick={closeMenus}>Produto</a>
            <a href="#como-funciona" onClick={closeMenus}>Como funciona</a>
            <a href="#acessos" onClick={closeMenus}>Acessos</a>
            <Cta href="/login">Iniciar sessão</Cta>
            <Cta href="/registro" dark>Criar conta</Cta>
          </div>
        )}
      </header>

      <AnimatePresence>
        {activeMenu && (
          <motion.div className="nova-menu-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.18 }}>
            <button className="nova-menu-backdrop" type="button" aria-label="Fechar menu" onClick={() => setActiveMenu(null)} />
            <motion.section
              id="landing-mega-menu"
              className="nova-mega-menu"
              aria-label={`Menu ${menus[activeMenu].label}`}
              initial={reduceMotion ? false : { opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: reduceMotion ? 0 : 0.34, ease: [0.16, 1, 0.3, 1] }}
            >
            <div className="max-w-[1080px] mx-auto px-5 py-9 grid md:grid-cols-[220px_1fr] gap-10">
              <div className="md:border-r md:border-forest-900/10">
                <p className="nova-mono text-[11px] uppercase tracking-[0.14em] text-forest-800/45 mb-5">Explorar</p>
                <div className="space-y-3">
                  {menus[activeMenu].links.map(([label, href]) => (
                    <a key={label} href={href} onClick={closeMenus} className="group flex items-center justify-between text-[17px] font-medium text-forest-900/80 hover:text-forest-900">
                      <span>{label}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="grid sm:grid-cols-[1.1fr_.9fr] gap-5 items-stretch">
                <div className="rounded-[24px] bg-sage-100 p-6 flex flex-col justify-between min-h-[190px]">
                  <p className="text-[25px] leading-[1.08] tracking-[-0.03em] font-medium max-w-[370px]">{menus[activeMenu].title}</p>
                  <a href={menus[activeMenu].links[0][1]} onClick={closeMenus} className="inline-flex items-center gap-1.5 mt-6 text-[14px] font-medium">Ver detalhes <ArrowUpRight className="w-4 h-4" /></a>
                </div>
                <div className="rounded-[24px] bg-forest-900 text-white p-6 flex flex-col justify-between min-h-[190px]">
                  {activeMenu === "produto" ? <PackageSearch className="w-7 h-7 text-mint-300" /> : activeMenu === "comoFunciona" ? <MapPin className="w-7 h-7 text-mint-300" /> : <ShieldCheck className="w-7 h-7 text-mint-300" />}
                  <div>
                    <p className="text-[15px] font-medium">Ki-Farma Angola</p>
                    <p className="text-[13px] text-white/60 mt-1">Saúde mais simples, perto de si.</p>
                  </div>
                </div>
              </div>
            </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="relative pt-10 pb-6 px-5">
        <motion.div className="max-w-[820px] mx-auto text-center" initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}>
          <Link
            href="#acessos"
            className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-forest-900/5 shadow-sm px-3 py-1.5 text-[13px] mb-7"
          >
            <span className="w-5 h-5 rounded-full bg-mint-500 inline-flex" />
            Plataforma farmacêutica para Angola
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <h1 className="text-[42px] sm:text-[64px] lg:text-[76px] leading-[0.95] font-medium tracking-[-0.04em]">
            Encontre medicamentos perto de si, em minutos
          </h1>
          <p className="mt-6 text-[16px] sm:text-[18px] text-forest-800/55 max-w-[560px] mx-auto leading-relaxed">
            Pesquise, compare preços em Kwanza, envie receitas e reserve — clientes, farmácias e gestores no mesmo sítio.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Cta href="/registro" dark>Começar agora</Cta>
            <Cta href="/login">Aceder ao sistema</Cta>
          </div>
        </motion.div>

        <motion.div className="relative max-w-[1100px] mx-auto mt-6 h-[420px] sm:h-[520px]" {...revealScale}>
          <img
            src="/nova/79Mtcw7fULA68U4TnlxZLxsbxo.png"
            alt=""
            className="nova-blend nova-float absolute left-[-40px] sm:left-8 top-10 w-[180px] sm:w-[280px] pointer-events-none"
          />
          <img
            src="/nova/9RYAIENdwIJA09yuNFrc85YWG0.png"
            alt=""
            className="nova-blend nova-float-slow absolute right-[-20px] sm:right-6 top-16 w-[170px] sm:w-[260px] pointer-events-none"
          />
          <div className="absolute left-1/2 -translate-x-[58%] top-8 nova-float hidden sm:block">
            <NearbyPharmacyCard />
          </div>
          <div className="absolute left-1/2 -translate-x-[10%] top-24 nova-float-slow z-10">
            <CompareCard />
          </div>
          <div className="absolute left-[12%] bottom-8 hidden md:block">
            <RecipeCard />
          </div>
          <div className="absolute right-[8%] bottom-16 hidden lg:block nova-float">
            <ReservationCard />
          </div>
          <div className="absolute right-[22%] top-6 hidden lg:block">
            <HelloCard />
          </div>
        </motion.div>
      </section>

      <section className="py-10 border-y border-forest-900/10">
        <p className="text-center text-[15px] mb-6">Farmácias em Luanda e arredores</p>
        <div className="overflow-hidden">
          <div className="nova-marquee-track flex w-max gap-16 px-8">
            {[...cities, ...cities, ...cities, ...cities].map((name, i) => (
              <span key={i} className="text-[15px] font-medium text-forest-800/80">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <motion.section className="max-w-[1080px] mx-auto px-5 py-12" {...reveal}>
        <div className="nova-value-strip grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-forest-900/10">
          <ValuePill title="Farmácias próximas" detail="Escolha com base na localização" />
          <ValuePill title="Preços em Kwanza" detail="Compare antes de reservar" />
          <ValuePill title="Reserva acompanhada" detail="Receba atualizações do pedido" />
        </div>
      </motion.section>

      <motion.section className="max-w-[920px] mx-auto px-5 py-20 sm:py-28" {...reveal}>
        <p className="text-[28px] sm:text-[40px] leading-[1.2] tracking-[-0.03em] font-medium text-center">
          Precisa de um medicamento? Encontra, vê onde está disponível e compara opções.
          <span className="text-forest-800/40">
            {" "}Escolhe a farmácia, reserva e acompanha até ao levantamento.
          </span>
        </p>
      </motion.section>

      <motion.section className="relative max-w-[1100px] mx-auto px-5 h-[380px] sm:h-[460px] mb-10" {...revealScale}>
        <div className="absolute left-[8%] top-0 hidden sm:block nova-float">
          <SearchCard />
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 top-16 z-10">
          <StockCard />
        </div>
        <div className="absolute right-[6%] top-4 hidden md:block nova-float-slow">
          <DashboardMiniCard />
        </div>
      </motion.section>

      <motion.section className="max-w-[1080px] mx-auto px-5 py-16" id="produto" {...reveal}>
        <p className="nova-eyebrow">O essencial, num só lugar</p>
        <h2 className="text-[40px] sm:text-[52px] font-medium tracking-[-0.04em] mb-4">O Ki-Farma ajuda a…</h2>
        <p className="text-forest-800/55 max-w-[570px] mb-10">Uma experiência simples para clientes e uma operação mais organizada para as farmácias.</p>
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-16">
          <Feature
            title="Encontrar o que precisa"
            body="Pesquise medicamentos, produtos e farmácias. Veja dosagem, fabricante e disponibilidade em tempo quase real."
          >
            <SearchCard />
          </Feature>
          <Feature
            title="Comparar preços em Kz"
            body="O mesmo medicamento, várias farmácias. Ordene por menor preço, distância ou farmácia aberta agora."
          >
            <CompareCard />
          </Feature>
          <Feature
            title="Reservar e acompanhar"
            body="Confirme quantidade, receba o código KF e o estado: pendente, confirmada, pronta ou concluída."
          >
            <ReservationCard />
          </Feature>
          <Feature
            title="Enviar receitas com segurança"
            body="Fotografe ou anexe a receita. A farmácia analisa e informa a disponibilidade."
          >
            <PrescriptionStatusCard />
          </Feature>
        </div>
      </motion.section>

      <motion.section className="max-w-[1080px] mx-auto px-5 py-20" {...reveal}>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
          <div>
            <p className="nova-eyebrow">Benefícios</p>
            <h2 className="text-[38px] sm:text-[52px] font-medium tracking-[-0.04em] leading-[1.02]">Pensado para o seu dia a dia.</h2>
          </div>
          <p className="text-[15px] text-forest-800/55 max-w-[340px]">Menos tempo à procura. Mais clareza para decidir e levantar com tranquilidade.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.article
                key={benefit.title}
                className={`nova-benefit-card nova-benefit-${benefit.tone} ${index === 0 ? "md:col-span-2" : ""}`}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reduceMotion ? undefined : { y: -5 }}
                viewport={{ once: true, amount: 0.24 }}
                transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="nova-benefit-icon"><Icon className="w-5 h-5" /></div>
                <div className="relative z-10 max-w-[430px]">
                  <h3 className="text-[25px] sm:text-[30px] font-medium tracking-[-0.03em] leading-tight">{benefit.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed opacity-65">{benefit.body}</p>
                </div>
                {index === 0 && <div className="nova-benefit-orb" aria-hidden="true" />}
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      <motion.section className="max-w-[1080px] mx-auto px-5 py-20" {...reveal}>
        <h2 className="text-[40px] sm:text-[56px] font-medium tracking-[-0.04em] max-w-[720px] leading-[1.05]">
          Três acessos. Uma plataforma.
        </h2>
        <div className="grid md:grid-cols-3 gap-10 mt-12">
          <Mini title="Cliente" body="Pesquisar, comparar, reservar, receitas, favoritos e notificações no telemóvel." />
          <Mini title="Farmácia" body="Dashboard, stock, preços, reservas, receitas, clientes, funcionários e relatórios." />
          <Mini title="Administração" body="Aprovar farmácias, gerir utilizadores, catálogo nacional e auditoria." />
        </div>

        <div className="mt-16 relative flex flex-col lg:flex-row items-center justify-center gap-8">
          <div className="relative w-[280px] sm:w-[320px]">
            <div className="absolute inset-[6%] rounded-[42px] overflow-hidden bg-white">
              <div className="pt-12 px-3">
                <PharmacyListCard className="!w-full !shadow-none !border-0" />
              </div>
            </div>
            <Image
              src="/nova/H6ikNqzkIq1SwwLemc1wA6DPYQE.png"
              alt=""
              width={320}
              height={650}
              className="relative z-10 w-full h-auto pointer-events-none"
            />
          </div>
          <div className="space-y-4 max-w-[340px]">
            <p className="text-[14px] font-medium">Pesquisa, mapa e farmácias próximas</p>
            <p className="text-[14px] text-forest-800/55">
              Localização só com autorização. Filtros: aberta agora, menor preço, mais próxima.
            </p>
            <PrescriptionStatusCard />
          </div>
        </div>
      </motion.section>

      <motion.section className="max-w-[1080px] mx-auto px-5 py-16 space-y-24" id="como-funciona" {...reveal}>
        <Step n="Passo 1" title="Pesquisar" body="Procure pelo nome, princípio ativo ou farmácia. O Ki-Farma sugere enquanto escreve.">
          <ConnectPharmacyCard />
        </Step>
        <Step n="Passo 2" title="Comparar e reservar" body="Veja preço, distância e stock. Reserve só o que está disponível. Receba o código da reserva." reverse>
          <ReservationsFilterCard />
        </Step>
        <Step n="Passo 3" title="Levantar" body="A farmácia confirma, prepara e notifica. Apresente o código KF ou o QR no balcão.">
          <ReservationCard />
        </Step>
      </motion.section>

      <motion.section className="max-w-[1080px] mx-auto px-5 py-20" {...reveal}>
        <div className="nova-trust-panel">
          <div className="max-w-[620px]">
            <p className="nova-eyebrow !text-mint-200">Confiança em cada etapa</p>
            <h2 className="text-[36px] sm:text-[52px] font-medium tracking-[-0.04em] leading-[1.04]">Feito para tornar o acesso à saúde mais simples.</h2>
            <p className="text-white/65 mt-5 leading-relaxed max-w-[510px]">Informação clara, pedidos rastreáveis e receitas tratadas no fluxo certo — do seu telemóvel até à farmácia.</p>
          </div>
          <div className="grid gap-3 mt-10 sm:grid-cols-3">
            <TrustItem icon={<LockKeyhole className="w-5 h-5" />} title="Dados protegidos" />
            <TrustItem icon={<MapPin className="w-5 h-5" />} title="Farmácias por perto" />
            <TrustItem icon={<CircleHelp className="w-5 h-5" />} title="Estado sempre claro" />
          </div>
        </div>
      </motion.section>

      <motion.section className="max-w-[1080px] mx-auto px-5 py-16" id="acessos" {...reveal}>
        <h2 className="text-[40px] sm:text-[52px] font-medium tracking-[-0.04em]">Entre no sistema</h2>
        <p className="text-forest-800/50 mt-2 mb-10">Cliente, farmácia ou administração — cada um no seu portal.</p>
        <div className="grid md:grid-cols-2 gap-5 relative">
          <img
            src="/nova/79Mtcw7fULA68U4TnlxZLxsbxo.png"
            alt=""
            className="nova-blend absolute -left-10 -top-10 w-40 pointer-events-none hidden md:block"
          />
          <PriceCard
            name="Farmácia"
            price="Dashboard"
            items={["Reservas e receitas", "Stock e preços em Kz", "Funcionários e permissões", "Relatórios"]}
            cta="Aceder à farmácia"
            href="/login"
          />
          <PriceCard
            name="Administração"
            price="Painel"
            badge="nacional"
            items={["Aprovar farmácias", "Utilizadores e catálogo", "Reservas e receitas", "Auditoria"]}
            cta="Aceder ao admin"
            href="/login"
            highlight
          />
        </div>
      </motion.section>

      <motion.section className="max-w-[860px] mx-auto px-5 py-20" {...reveal}>
        <div className="text-center max-w-[590px] mx-auto mb-10">
          <p className="nova-eyebrow">Perguntas frequentes</p>
          <h2 className="text-[38px] sm:text-[52px] font-medium tracking-[-0.04em] leading-[1.04]">Tudo o que precisa de saber.</h2>
          <p className="text-forest-800/55 mt-4">Respostas rápidas para começar a usar o Ki-Farma com confiança.</p>
        </div>
        <div className="nova-faq-list">
          {faqs.map(([question, answer], index) => {
            const isOpen = openFaq === index;
            return (
              <div key={question} className={`nova-faq-item ${isOpen ? "is-open" : ""}`}>
                <button type="button" className="nova-faq-trigger" onClick={() => setOpenFaq(isOpen ? null : index)} aria-expanded={isOpen}>
                  <span>{question}</span>
                  {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}>
                      <p className="nova-faq-answer">{answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.section>

      <motion.section className="relative max-w-[1080px] mx-auto px-5 py-24 text-center" {...reveal}>
        <div className="nova-final-cta">
          <p className="nova-eyebrow !text-mint-200">Comece agora</p>
          <h2 className="relative text-[36px] sm:text-[56px] font-medium tracking-[-0.04em] leading-[1.05] max-w-[720px] mx-auto">
            Do telemóvel à farmácia: encontrar, reservar e levantar.
          </h2>
          <p className="text-white/65 mt-5 max-w-[510px] mx-auto">Crie a sua conta para começar a procurar medicamentos e gerir as suas reservas.</p>
          <div className="relative mt-8">
            <Cta href="/registro">Criar conta</Cta>
          </div>
        </div>
      </motion.section>

      <footer className="border-t border-forest-900/10 py-12 px-5">
        <div className="max-w-[1080px] mx-auto flex flex-col md:flex-row justify-between gap-10">
          <div>
            <Logo />
            <p className="text-[13px] text-forest-800/45 mt-4">© 2026 Ki-Farma Angola</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 text-[14px]">
            <div className="space-y-2">
              <p className="font-medium mb-3">Produto</p>
              <a href="#produto" className="block text-forest-800/55">Produto</a>
              <a href="#como-funciona" className="block text-forest-800/55">Como funciona</a>
              <a href="#acessos" className="block text-forest-800/55">Acessos</a>
            </div>
            <div className="space-y-2">
              <p className="font-medium mb-3">Sistema</p>
              <Link href="/login" className="block text-forest-800/55">Iniciar sessão</Link>
              <Link href="/registro" className="block text-forest-800/55">Criar conta</Link>
              <Link href="/pharmacy" className="block text-forest-800/55">Farmácia</Link>
            </div>
            <div className="space-y-2">
              <p className="font-medium mb-3">Legal</p>
              <span className="block text-forest-800/55">Privacidade</span>
              <span className="block text-forest-800/55">Termos</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Feature({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-[28px] font-medium tracking-tight leading-tight">{title}</h3>
      <p className="text-forest-800/50 mt-2 mb-6 max-w-[420px]">{body}</p>
      {children}
    </div>
  );
}

function Mini({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className="text-[20px] font-medium">{title}</h3>
      <p className="text-forest-800/50 mt-2 text-[15px]">{body}</p>
    </div>
  );
}

function ValuePill({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="px-6 py-5 text-center sm:text-left">
      <p className="font-medium text-[16px]">{title}</p>
      <p className="text-[13px] text-forest-800/50 mt-1">{detail}</p>
    </div>
  );
}

function TrustItem({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="nova-trust-item">
      <span>{icon}</span>
      <p>{title}</p>
    </div>
  );
}

function Step({
  n,
  title,
  body,
  children,
  reverse,
}: {
  n: string;
  title: string;
  body: string;
  children: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className={`grid md:grid-cols-2 gap-10 items-center ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}>
      <div>
        <p className="nova-mono text-[13px] text-forest-800/45">{n}</p>
        <h3 className="text-[32px] font-medium tracking-tight mt-2">{title}</h3>
        <p className="text-forest-800/50 mt-3 max-w-[420px]">{body}</p>
      </div>
      <div className="flex justify-center">{children}</div>
    </div>
  );
}

function PriceCard({
  name,
  price,
  badge,
  items,
  cta,
  href,
  highlight,
}: {
  name: string;
  price: string;
  badge?: string;
  items: string[];
  cta: string;
  href: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-[32px] p-8 bg-white/80 backdrop-blur-md border ${
        highlight ? "border-mint-300 shadow-[0_30px_60px_-30px_rgba(3,54,42,0.28)]" : "border-white/80"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="text-[18px] font-medium">{name}</p>
        {badge && <span className="text-[12px] px-2 py-0.5 rounded-full bg-sage-100">{badge}</span>}
      </div>
      <p className="text-[40px] font-medium tracking-tight mt-4">{price}</p>
      <ul className="mt-6 space-y-3 text-[14px]">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <Check className="w-4 h-4 text-mint-600" /> {item}
          </li>
        ))}
      </ul>
      <Link
        href={href}
        className={`mt-8 h-11 px-5 rounded-full inline-flex items-center gap-1.5 text-[14px] font-medium ${
          highlight ? "bg-forest-900 text-white" : "border border-forest-900/15"
        }`}
      >
        {cta}
        <ArrowUpRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
