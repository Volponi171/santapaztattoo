import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-tattoo.jpg";
import studioImg from "@/assets/studio.jpg";
import p1 from "@/assets/portfolio-1.png";
import p2 from "@/assets/portfolio-2.png";
import p3 from "@/assets/portfolio-3.png";
import p4 from "@/assets/portfolio-4.png";
import p5 from "@/assets/portfolio-5.png";
import p6 from "@/assets/portfolio-6.png";
import artistImg from "@/assets/leandro-bio.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const WHATSAPP_URL =
  "https://wa.me/5513988792122?text=Vim%20pelo%20site%20da%20Santa%20Paz%20Tattoo,%20gostaria%20de%20fazer%20um%20orçamento";
const PHONE_DISPLAY = "(13) 98879-2122";
const ADDRESS = "Av. Presidente Wilson, 1553 - sala 22 - Centro, São Vicente - SP";

const portfolio = [
  { src: p1, alt: "Bússola e corda em realismo black & grey" },
  { src: p2, alt: "Peça de armadura detalhada na perna" },
  { src: p3, alt: "Tatuagem de escrita 'Resilience' nas costelas" },
  { src: p4, alt: "Caveira mexicana com detalhes coloridos" },
  { src: p5, alt: "Olhar de tigre em realismo no antebraço" },
  { src: p6, alt: "Rosas em black & grey na canela" },
];

const testimonials = [
  {
    name: "Sereia Black",
    text: "Meu lugar 😍✒️ Pessoas maravilhosas e ótimo ambiente e profissionais 🥰",
  },
  {
    name: "ALEXANDRE BJJ",
    text: "O cara é fera, simply the best, valeu Leandro as tattoos ficaram show. Me preparando para a próxima sessão.",
  },
  {
    name: "Patrícia Brito",
    text: "O Leandro é super simpático e calmo. Fiquei bem tranquila não doeu pra fazer as tattoos, ele tem a mão muito boa! Amei o resultado.",
  },
];

const diferenciais = [
  {
    title: "Estúdio seguro",
    desc: "Localizado em prédio comercial com portaria. Discrição e segurança do início ao fim.",
  },
  {
    title: "Estacionamento no local",
    desc: "Conforto total: chegue, estacione e foque só na sua arte.",
  },
  {
    title: "Atendimento personalizado",
    desc: "Cada projeto é desenhado do zero pra você. Nada de catálogo pronto.",
  },
  {
    title: "Especialista em traço fino",
    desc: "Realismo, fine line e arte detalhada executados com precisão cirúrgica.",
  },
  {
    title: "Ambiente acolhedor",
    desc: "Empaço seguro e respeitoso para todos — inclusive a comunidade LGBTQ+.",
  },
  {
    title: "Higiene cirúrgica",
    desc: "Material descartável, biossegurança e protocolos rigorosos em todas as sessões.",
  },
];

function CTAButton({
  children,
  size = "md",
  className = "",
}: {
  children: React.ReactNode;
  size?: "md" | "lg";
  className?: string;
}) {
  const sizeClasses =
    size === "lg" ? "px-10 py-5 text-base md:text-lg" : "px-7 py-4 text-sm md:text-base";
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex items-center justify-center gap-3 overflow-hidden bg-primary font-display tracking-widest text-primary-foreground uppercase glow-blood transition-all hover:scale-[1.02] hover:bg-primary/90 active:scale-[0.98] ${sizeClasses} ${className}`}
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
      <span>{children}</span>
    </a>
  );
}

function Stars({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} de 5 estrelas`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          fill={i < Math.floor(rating) ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={1}
          className="h-5 w-5 text-gold"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background bg-grain text-foreground">
      {/* NAV */}
      <nav className="absolute top-0 right-0 left-0 z-30 flex items-center justify-between px-6 py-5 md:px-12">
        <div className="font-display text-lg tracking-[0.25em] text-foreground md:text-xl">
          SANTA PAZ<span className="text-primary">.</span>TATTOO
        </div>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden font-display text-sm tracking-[0.2em] text-foreground uppercase transition-colors hover:text-primary md:block"
        >
          {PHONE_DISPLAY}
        </a>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Tatuagem de leão e caveira em braço fechado"
            width={1080}
            height={1920}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pt-32 pb-24 md:px-12">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-3 border border-primary/40 bg-primary/10 px-4 py-2 backdrop-blur-sm">
              <span className="h-2 w-2 animate-flicker bg-primary" />
              <span className="font-display text-xs tracking-[0.3em] text-primary uppercase">
                Estúdio Premium · São Vicente / SP
              </span>
            </div>

            <h1 className="font-display text-5xl leading-[0.9] tracking-tight text-foreground uppercase sm:text-6xl md:text-7xl lg:text-8xl">
              Sua pele <br />
              <span className="text-gradient-blood">não é lugar</span> <br />
              pra erro.
            </h1>

            <p className="mt-8 max-w-xl font-serif text-xl leading-relaxed text-muted-foreground italic md:text-2xl">
              Tatue com quem é{" "}
              <span className="text-gradient-gold not-italic">referência na Baixada</span>.
              Realismo, traço fino e arte autoral executados com a precisão que sua história merece.
            </p>

            <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <CTAButton size="lg">Agendar agora no WhatsApp</CTAButton>
              <div className="flex items-center gap-3">
                <Stars rating={4.9} />
                <span className="font-display text-sm tracking-widest text-muted-foreground uppercase">
                  4.9 · 30 avaliações
                </span>
              </div>
            </div>

            <div className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-border/50 pt-8">
              <div>
                <div className="font-display text-3xl text-gradient-gold md:text-4xl">16+</div>
                <div className="mt-1 font-display text-xs tracking-widest text-muted-foreground uppercase">
                  Anos de traço
                </div>
              </div>
              <div>
                <div className="font-display text-3xl text-gradient-gold md:text-4xl">2K+</div>
                <div className="mt-1 font-display text-xs tracking-widest text-muted-foreground uppercase">
                  Peles marcadas
                </div>
              </div>
              <div>
                <div className="font-display text-3xl text-gradient-gold md:text-4xl">4.9</div>
                <div className="mt-1 font-display text-xs tracking-widest text-muted-foreground uppercase">
                  30 Avaliações
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* marquee */}
        <div className="relative z-10 overflow-hidden border-t border-b border-border/50 bg-background/60 py-4 backdrop-blur-sm">
          <div className="marquee flex shrink-0 gap-12 whitespace-nowrap font-display text-sm tracking-[0.4em] text-muted-foreground uppercase">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex shrink-0 gap-12">
                {[
                  "Realismo",
                  "✦",
                  "Fine Line",
                  "✦",
                  "Black & Grey",
                  "✦",
                  "Cobertura",
                  "✦",
                  "Lettering",
                  "✦",
                  "Projetos Autorais",
                  "✦",
                ].map((w, i) => (
                  <span key={i} className={i % 2 === 1 ? "text-primary" : ""}>
                    {w}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="relative overflow-hidden border-y border-border bg-card/40 px-6 py-24 md:px-12 md:py-32">
        <div className="absolute inset-0 bg-grain opacity-50" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 font-display text-xs tracking-[0.4em] text-primary uppercase">
              ◢ Por que o estúdio
            </p>
            <h2 className="font-display text-4xl leading-[0.95] uppercase md:text-6xl">
              Onde precisão <br />
              encontra <span className="text-gradient-blood">obsessão</span>.
            </h2>
            <p className="mt-6 font-serif text-lg text-muted-foreground italic md:text-xl">
              Nada aqui é improvisado. Cada detalhe — do desenho à cicatrização — é pensado pra
              entregar o resultado que você vai exibir pra vida toda.
            </p>
          </div>

          <div className="grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
            {diferenciais.map((d, i) => (
              <div
                key={i}
                className="group relative bg-background p-8 transition-colors hover:bg-card md:p-10"
              >
                <div className="mb-6 font-display text-5xl text-gradient-gold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-display text-2xl tracking-wide uppercase">{d.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{d.desc}</p>
                <div className="absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROVA SOCIAL */}
      <section className="relative px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="mb-4 font-display text-xs tracking-[0.4em] text-primary uppercase">
                ◢ Quem tatua, recomenda
              </p>
              <h2 className="font-display text-4xl leading-[0.95] uppercase md:text-6xl">
                Reputação <span className="text-gradient-gold">construída</span> <br />
                no traço.
              </h2>
            </div>
            <div className="flex items-center gap-4 border border-gold/40 bg-card px-6 py-4">
              <div className="font-display text-5xl text-gradient-gold">4.9</div>
              <div>
                <Stars rating={4.9} />
                <p className="mt-1 text-xs tracking-widest text-muted-foreground uppercase">
                  30 avaliações reais
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <article
                key={i}
                className="group relative border border-border bg-card p-8 transition-all hover:border-primary/60 hover:bg-card/80"
              >
                <div className="absolute top-4 right-4 font-serif text-6xl leading-none text-primary/30 transition-colors group-hover:text-primary/60">
                  &ldquo;
                </div>
                <Stars rating={5} />
                <p className="mt-5 font-serif text-lg leading-relaxed text-foreground italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <div className="flex h-10 w-10 items-center justify-center bg-primary/20 font-display text-primary">
                    {t.name.charAt(0)}
                  </div>
                  <div className="font-display text-sm tracking-widest uppercase">{t.name}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BIO DO ARTISTA */}
      <section className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="relative aspect-[4/5] overflow-hidden border border-border bg-card md:aspect-square lg:aspect-[4/5]">
              <img
                src={artistImg}
                alt="Leandro — O Artista"
                loading="lazy"
                width={800}
                height={1000}
                className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-primary/30" />
              <div className="absolute -right-4 -bottom-4 -z-10 h-32 w-32 bg-primary/20 blur-2xl" />
            </div>

            <div className="relative">
              <p className="mb-4 font-display text-xs tracking-[0.4em] text-primary uppercase">
                ◢ O Artista por trás da agulha
              </p>
              <h2 className="font-display text-5xl leading-[0.95] uppercase md:text-7xl">
                Santa Paz <br />
                <span className="text-gradient-blood">Tattoo</span>.
              </h2>
              
              <div className="mt-8 space-y-6">
                <p className="font-serif text-xl leading-relaxed text-foreground italic">
                  "Minha missão é transformar sua visão em uma obra de arte que você carregará com orgulho pelo resto da vida."
                </p>
                
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Com anos de experiência no cenário da tatuagem, Leandro se consolidou como uma das principais referências em São Vicente.
                  </p>
                  <p>
                    Sua jornada começou pela paixão pelo desenho clássico, o que trouxe para suas tatuagens uma precisão técnica e um olhar artístico diferenciado. Cada projeto no estúdio é tratado como único, respeitando a anatomia e a história de cada cliente.
                  </p>
                  <p>
                    Localizado no Centro de São Vicente, o estúdio oferece um ambiente exclusivo e seguro para transformar ideias em arte permanente.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="border border-border bg-card/50 px-4 py-2">
                    <span className="font-display text-xs tracking-widest text-gold uppercase">Realismo</span>
                  </div>
                  <div className="border border-border bg-card/50 px-4 py-2">
                    <span className="font-display text-xs tracking-widest text-gold uppercase">Fine Line</span>
                  </div>
                  <div className="border border-border bg-card/50 px-4 py-2">
                    <span className="font-display text-xs tracking-widest text-gold uppercase">Black & Grey</span>
                  </div>
                </div>
                
                <div className="pt-6">
                  <CTAButton>Conhecer mais no WhatsApp</CTAButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFÓLIO */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 font-display text-xs tracking-[0.4em] text-primary uppercase">
                ◢ Portfólio
              </p>
              <h2 className="font-display text-4xl leading-[0.95] uppercase md:text-6xl">
                O traço que <br />
                <span className="text-gradient-blood">vira assinatura</span>.
              </h2>
            </div>
            <p className="max-w-md font-serif text-lg text-muted-foreground italic">
              Realismo, fine line, blackwork e projetos autorais. Sua próxima tatuagem pode ser a
              próxima do feed.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {portfolio.map((p, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden bg-card ${
                  i === 0 ? "col-span-2 row-span-2 md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute right-0 bottom-0 left-0 translate-y-4 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="font-display text-sm tracking-widest text-gold uppercase">
                    Santa Paz Tattoo
                  </p>
                  <p className="mt-1 font-serif text-foreground italic">{p.alt}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <CTAButton size="lg">Quero minha tattoo agora</CTAButton>
          </div>
        </div>
      </section>

      {/* URGÊNCIA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={studioImg}
            alt="Leandro trabalhando no estúdio"
            loading="lazy"
            width={1536}
            height={1024}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/30" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-40">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-3 border border-primary bg-primary/15 px-4 py-2">
              <span className="h-2 w-2 animate-flicker bg-primary" />
              <span className="font-display text-xs tracking-[0.3em] text-primary uppercase">
                Agenda limitada
              </span>
            </div>
            <h2 className="font-display text-4xl leading-[0.95] uppercase md:text-6xl lg:text-7xl">
              Os melhores <br />
              horários <span className="text-gradient-blood">somem rápido</span>.
            </h2>
            <p className="mt-6 max-w-xl font-serif text-lg leading-relaxed text-muted-foreground italic md:text-xl">
              Atendimento exclusivamente mediante agendamento no Centro de São Vicente. Cada sessão recebe atenção total — e
              é exatamente por isso que as vagas concorridas acabam primeiro.
            </p>
            <div className="mt-10">
              <CTAButton size="lg">Garantir meu horário</CTAButton>
              <p className="mt-4 font-display text-xs tracking-widest text-muted-foreground uppercase">
                Resposta em até 1h em horário comercial
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LOCALIZAÇÃO */}
      <section className="border-y border-border bg-card/40 px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 font-display text-xs tracking-[0.4em] text-primary uppercase">
              ◢ Onde encontrar
            </p>
            <h2 className="font-display text-4xl leading-[0.95] uppercase md:text-6xl">
              No coração de <br />
              <span className="text-gradient-gold">São Vicente</span>.
            </h2>
            <p className="mt-6 font-serif text-lg text-muted-foreground italic md:text-xl">
              Localizado no Helbor Offices São Vicente. Estúdio em prédio comercial seguro, com acesso fácil e estacionamento no local.
            </p>

            <div className="mt-8 space-y-5 border-t border-border pt-8">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-primary/20 text-primary">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-display text-sm tracking-widest text-gold uppercase">
                    Endereço
                  </p>
                  <p className="mt-1 text-foreground">{ADDRESS}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-primary/20 text-primary">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                  </svg>
                </div>
                <div>
                  <p className="font-display text-sm tracking-widest text-gold uppercase">
                    WhatsApp
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-foreground transition-colors hover:text-primary"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-primary/20 text-primary">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-display text-sm tracking-widest text-gold uppercase">
                    Funcionamento
                  </p>
                  <p className="mt-1 text-foreground">Aberto · Fecha 19:00</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <CTAButton>Falar agora no WhatsApp</CTAButton>
            </div>
          </div>

          <div className="relative aspect-square overflow-hidden border border-border bg-background">
            <iframe
              title="Localização do estúdio em São Vicente"
              src="https://www.google.com/maps?q=Av.%20Presidente%20Wilson%2C%201553%20-%20sala%2022%20-%20Centro%2C%20S%C3%A3o%20Vicente&output=embed"
              loading="lazy"
              className="h-full w-full grayscale invert-[0.92] hue-rotate-180"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-primary/30" />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden px-6 py-24 md:px-12 md:py-40">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
        <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/30 blur-[120px]" />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="mb-6 font-display text-xs tracking-[0.4em] text-primary uppercase">
            ◢ Última chamada
          </p>
          <h2 className="font-display text-5xl leading-[0.9] uppercase md:text-7xl lg:text-8xl">
            A tatuagem certa <br />
            <span className="text-gradient-blood">não espera.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-2xl font-serif text-xl leading-relaxed text-muted-foreground italic md:text-2xl">
            Fecha agora e transforme aquela ideia que vive na sua cabeça em arte permanente — feita
            por um dos melhores tatuadores da Baixada.
          </p>
          <div className="mt-12 flex flex-col items-center gap-5">
            <CTAButton size="lg">Quero minha tattoo agora</CTAButton>
            <p className="font-display text-xs tracking-widest text-muted-foreground uppercase">
              {PHONE_DISPLAY} · Resposta rápida
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-background px-6 py-12 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-4">
            <div className="font-display text-lg tracking-[0.25em]">
              SANTA PAZ<span className="text-primary">.</span>TATTOO
            </div>
            <a
              href="https://www.instagram.com/santapaztattoo/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Santa Paz Tattoo"
              className="flex h-9 w-9 items-center justify-center border border-border bg-card/50 text-muted-foreground transition-all hover:border-primary hover:text-primary hover:scale-110"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} · Estúdio de Tatuagem · São Vicente / SP
          </p>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg glow-blood transition-transform hover:scale-110 md:h-16 md:w-16"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 md:h-8 md:w-8">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary/40" />
      </a>
    </main>
  );
}
