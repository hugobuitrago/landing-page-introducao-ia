import type { ReactNode } from "react";
import {
  HOTMART_URL,
  applications,
  audienceItems,
  bonuses,
  courseBenefits,
  courseHighlights,
  faqs,
  heroBenefits,
  modules,
  navLinks,
  notForItems,
  offerItems,
  painCards,
} from "./landing-data";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

function CTAButton({ href, children, variant = "primary", className = "" }: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-cyan-300 text-slate-950 shadow-glow hover:-translate-y-0.5 hover:bg-cyan-200"
      : "border border-white/15 bg-white/5 text-white hover:border-cyan-300/60 hover:bg-cyan-300/10";

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-bold transition duration-200 ${styles} ${className}`}
    >
      {children}
    </a>
  );
}

function SectionShell({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative px-5 py-20 sm:px-6 lg:px-8 ${className}`}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          {eyebrow ? <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-cyan-300">{eyebrow}</p> : null}
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function CheckItem({ children, tone = "cyan" }: { children: ReactNode; tone?: "cyan" | "violet" | "red" }) {
  const toneClass = tone === "red" ? "text-rose-300 bg-rose-400/10" : tone === "violet" ? "text-violet-200 bg-violet-400/10" : "text-cyan-200 bg-cyan-400/10";

  return (
    <li className="flex gap-3 text-sm leading-6 text-slate-200 sm:text-base">
      <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${toneClass}`}>{tone === "red" ? "×" : "✓"}</span>
      <span>{children}</span>
    </li>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-midnight/85 px-5 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6" aria-label="Navegação principal">
        <a href="#top" className="flex items-center gap-3 font-black text-white">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 to-violet-500 text-slate-950 shadow-glow">IA</span>
          <span className="text-lg">IA na Prática</span>
        </a>
        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-slate-300 transition hover:text-cyan-200">
              {link.label}
            </a>
          ))}
        </div>
        <CTAButton href={HOTMART_URL} className="hidden sm:inline-flex">
          Quero aprender IA
        </CTAButton>
      </nav>
    </header>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto mt-12 max-w-xl lg:mt-0">
      <div className="absolute -inset-10 rounded-full bg-radial-cyan blur-2xl" />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-violet backdrop-blur">
        <div className="mb-5 flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/70 p-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">Painel de IA</p>
            <p className="mt-1 text-xl font-black text-white">Prompts que geram resultado</p>
          </div>
          <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-200">Online</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["ChatGPT", "Textos, e-mails e ideias"],
            ["Claude & Gemini", "Escolha a melhor ferramenta"],
            ["Imagens", "Criativos, posts e anúncios"],
            ["Automações", "Fluxos simples com IA"],
          ].map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <div className="mb-4 h-2 w-16 rounded-full bg-gradient-to-r from-cyan-300 to-violet-400" />
              <h3 className="font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm text-slate-400">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4">
          <p className="text-sm font-semibold text-cyan-100">Objetivo da aula</p>
          <p className="mt-2 text-sm text-slate-300">Transformar perguntas genéricas em comandos claros, com contexto, formato e exemplos.</p>
        </div>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden px-5 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute right-0 top-24 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-cyan-100">
            Curso online para iniciantes • Acesso pela Hotmart
          </p>
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Aprenda Inteligência Artificial do zero e use IA no trabalho, nos negócios e no dia a dia
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Um curso prático para quem quer dominar ferramentas como ChatGPT, Claude, Gemini, IA para imagens, automações e produtividade, mesmo sem conhecimento técnico.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {heroBenefits.map((benefit) => (
              <CheckItem key={benefit}>{benefit}</CheckItem>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <CTAButton href={HOTMART_URL} className="text-base">Quero aprender IA agora</CTAButton>
            <CTAButton href="#conteudo" variant="secondary" className="text-base">Ver conteúdo do curso</CTAButton>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

function PainSection() {
  return (
    <SectionShell title="Você sente que todo mundo está falando de IA, mas ainda não sabe como usar isso na prática?" className="bg-nebula/70">
      <p className="max-w-4xl text-lg leading-8 text-slate-300">
        Muitas pessoas já ouviram falar de ChatGPT, Claude, Gemini e automações, mas ainda usam IA de forma superficial: fazem perguntas genéricas, recebem respostas pouco úteis e não conseguem transformar a tecnologia em produtividade real.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {painCards.map((card) => (
          <article key={card.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
            <span className="mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-violet-400/15 text-xl text-violet-200">!</span>
            <h3 className="text-xl font-black text-white">{card.title}</h3>
            <p className="mt-3 text-slate-400">{card.description}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}

function SolutionSection() {
  return (
    <SectionShell title="O problema não é a IA. O problema é não saber como usar a IA corretamente.">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <p className="text-lg leading-8 text-slate-300">
          Quem aprende a usar IA entende como criar bons prompts, escolher a ferramenta certa e aplicar a tecnologia em situações reais. Em vez de depender da sorte, você passa a orientar a IA com clareza para gerar respostas melhores e mais úteis.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {applications.map((item) => (
            <div key={item} className="rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.06] p-4 font-semibold text-cyan-50">
              ✓ {item}
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

function CourseSection() {
  return (
    <SectionShell id="curso" eyebrow="O curso" title="Conheça o curso IA na Prática para Iniciantes" className="bg-nebula/60">
      <div className="grid gap-10 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <p className="text-lg leading-8 text-slate-300">
            O IA na Prática para Iniciantes é um curso online criado para pessoas que querem aprender Inteligência Artificial de forma simples, prática e sem linguagem complicada.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {courseHighlights.map((highlight) => (
              <span key={highlight} className="rounded-full border border-white/10 bg-slate-950/70 px-4 py-2 text-sm font-bold text-slate-100">{highlight}</span>
            ))}
          </div>
          <CTAButton href={HOTMART_URL} className="mt-8">Quero acessar o curso</CTAButton>
        </div>
        <div className="rounded-3xl border border-violet-300/20 bg-gradient-to-br from-violet-500/20 to-cyan-400/10 p-6">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-violet-100">Método prático</p>
          <h3 className="mt-4 text-3xl font-black text-white">Aprenda fazendo</h3>
          <p className="mt-4 text-slate-300">Prompts, ferramentas, exemplos profissionais e aplicações para trabalho, negócios, conteúdo e rotina.</p>
        </div>
      </div>
    </SectionShell>
  );
}

function AudienceSection() {
  return (
    <SectionShell id="para-quem" title="Este curso é para você que…">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/[0.06] p-6 sm:p-8">
          <h3 className="mb-6 text-2xl font-black text-white">Você vai se identificar se:</h3>
          <ul className="grid gap-4">
            {audienceItems.map((item) => <CheckItem key={item}>{item}</CheckItem>)}
          </ul>
        </div>
        <div className="rounded-3xl border border-rose-300/20 bg-rose-400/[0.05] p-6 sm:p-8">
          <h3 className="mb-6 text-2xl font-black text-white">Este curso não é para você se…</h3>
          <ul className="grid gap-4">
            {notForItems.map((item) => <CheckItem key={item} tone="red">{item}</CheckItem>)}
          </ul>
        </div>
      </div>
    </SectionShell>
  );
}

function ModulesSection() {
  return (
    <SectionShell id="conteudo" eyebrow="Conteúdo" title="O que você vai aprender" className="bg-nebula/70">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {modules.map((module) => (
          <article key={module.number} className="rounded-3xl border border-white/10 bg-slate-950/55 p-6 transition hover:-translate-y-1 hover:border-cyan-300/35">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">{module.number}</p>
            <h3 className="mt-3 text-xl font-black text-white">{module.title}</h3>
            <p className="mt-3 text-slate-400">{module.description}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}

function BenefitsSection() {
  return (
    <SectionShell title="Ao entrar no curso, você vai conseguir…">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {courseBenefits.map((benefit) => (
          <div key={benefit} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-slate-100">
            <span className="mr-2 text-cyan-300">✓</span>{benefit}
          </div>
        ))}
      </div>
    </SectionShell>
  );
}

function BonusSection() {
  return (
    <SectionShell id="bonus" eyebrow="Bônus" title="Bônus especiais para alunos" className="bg-nebula/60">
      <div className="grid gap-5 md:grid-cols-2">
        {bonuses.map((bonus) => (
          <article key={bonus.title} className="rounded-3xl border border-violet-300/20 bg-gradient-to-br from-violet-500/15 to-white/[0.03] p-6">
            <h3 className="text-xl font-black text-white">{bonus.title}</h3>
            <p className="mt-3 text-slate-300">{bonus.description}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}

function OfferSection() {
  return (
    <SectionShell id="oferta" eyebrow="Oferta" title="Oferta de lançamento">
      <div className="grid gap-8 rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-cyan-300/12 via-white/[0.04] to-violet-500/12 p-6 shadow-glow sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="text-lg leading-8 text-slate-300">Comece agora sua jornada na Inteligência Artificial com um curso direto, prático e feito para iniciantes.</p>
          <div className="mt-8 rounded-3xl border border-white/10 bg-slate-950/70 p-6">
            <p className="text-slate-400 line-through">De R$ 197</p>
            <p className="mt-2 text-4xl font-black text-white sm:text-5xl">por apenas R$ 97</p>
            <p className="mt-3 text-sm text-slate-300">Ou parcele no cartão conforme as condições disponíveis no checkout.</p>
          </div>
          <CTAButton href={HOTMART_URL} className="mt-8 w-full text-base sm:w-auto">Quero garantir minha vaga</CTAButton>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-950/55 p-6">
          <h3 className="text-2xl font-black text-white">O que está incluso</h3>
          <ul className="mt-6 grid gap-4">
            {offerItems.map((item) => <CheckItem key={item}>{item}</CheckItem>)}
          </ul>
        </div>
      </div>
    </SectionShell>
  );
}

function GuaranteeSection() {
  return (
    <SectionShell id="garantia" title="Teste o curso por 7 dias" className="bg-nebula/70">
      <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-center">
        <p className="text-lg leading-8 text-slate-300">
          Você tem 7 dias para acessar o curso, assistir às aulas e avaliar se o conteúdo faz sentido para você. Se dentro desse prazo entender que o curso não é para você, poderá solicitar o reembolso conforme as regras da plataforma.
        </p>
        <div className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-8 py-10 text-center shadow-glow">
          <p className="text-5xl font-black text-cyan-200">7</p>
          <p className="mt-2 text-xl font-black text-white">Garantia de 7 dias</p>
        </div>
      </div>
    </SectionShell>
  );
}

function FAQSection() {
  return (
    <SectionShell title="Perguntas frequentes">
      <div className="grid gap-4">
        {faqs.map((faq) => (
          <details key={faq.question} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 open:border-cyan-300/30">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-white">
              {faq.question}
              <span className="text-cyan-300 transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-4 text-slate-300">{faq.answer}</p>
          </details>
        ))}
      </div>
    </SectionShell>
  );
}

function FinalCTA() {
  return (
    <section className="px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[2.5rem] border border-cyan-300/25 bg-gradient-to-br from-cyan-300/15 to-violet-500/15 p-8 text-center shadow-violet sm:p-12">
        <h2 className="text-3xl font-black tracking-tight text-white sm:text-5xl">A Inteligência Artificial já está mudando o mercado. Agora é a sua vez de aprender a usar essa tecnologia.</h2>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">Com o curso IA na Prática para Iniciantes, você terá um caminho organizado para entender e aplicar IA de forma simples, prática e objetiva.</p>
        <CTAButton href={HOTMART_URL} className="mt-8 text-base">Quero aprender IA agora</CTAButton>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 px-5 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto]">
        <div>
          <h2 className="text-xl font-black text-white">IA na Prática para Iniciantes</h2>
          <p className="mt-3 max-w-xl text-slate-400">Curso online para quem quer aprender Inteligência Artificial do zero.</p>
          <p className="mt-4 text-sm text-slate-500">Este produto é comercializado pela Hotmart.</p>
          <p className="mt-2 text-sm text-slate-500">© {year} IA na Prática. Todos os direitos reservados.</p>
        </div>
        <div className="flex flex-wrap gap-4 lg:justify-end">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-slate-400 transition hover:text-cyan-200">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_32rem),radial-gradient(circle_at_top_right,rgba(139,92,246,0.2),transparent_28rem),#050816] text-white">
      <Header />
      <HeroSection />
      <PainSection />
      <SolutionSection />
      <CourseSection />
      <AudienceSection />
      <ModulesSection />
      <BenefitsSection />
      <BonusSection />
      <OfferSection />
      <GuaranteeSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
