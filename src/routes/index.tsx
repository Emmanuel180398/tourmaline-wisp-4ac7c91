import { createFileRoute } from '@tanstack/react-router'
import React, { useState, useEffect, useRef, useCallback } from 'react'
import {
  products,
  CATEGORIES,
  getProductsByCategory,
  formatPrice,
  buildWhatsAppLink,
  buildProductWhatsAppLink,
  WHATSAPP_NUMBER,
  type Product,
} from '@/data/skincare-products'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' },
    )
    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

// ─── Announcement Ticker ──────────────────────────────────────────────────────
function AnnouncementTicker() {
  const messages = [
    '🌿 Envío GRATIS a todo Colombia en compras mayores a $150.000',
    '✨ Nuevos sérums con activos premium — ¡Conoce la colección!',
    '🎁 Kit de regalo especial con tu primera compra',
    '💬 Atención personalizada por WhatsApp · 7 días a la semana',
    '🌱 Fórmulas cruelty-free · Sin parabenos · Sin sulfatos',
    '⭐ +5.000 clientas satisfechas en Colombia',
    '🚚 Despacho en 24-48 horas hábiles · Bogotá, Medellín, Cali y más',
  ]
  const text = messages.join('   ·   ')
  return (
    <div className="bg-[var(--dark)] text-[var(--blush-light)] text-xs py-2 overflow-hidden sticky top-0 z-50">
      <div className="ticker-wrap">
        <div className="ticker-content font-sans tracking-wide">
          <span>{text}&nbsp;&nbsp;&nbsp;·&nbsp;&nbsp;&nbsp;{text}&nbsp;&nbsp;&nbsp;·&nbsp;&nbsp;&nbsp;</span>
        </div>
      </div>
    </div>
  )
}

// ─── Navigation ───────────────────────────────────────────────────────────────
function Navigation({
  onCatalogOpen,
  onAdminOpen,
}: {
  onCatalogOpen: () => void
  onAdminOpen: () => void
}) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = [
    { label: 'Rutina', href: '#rutina' },
    { label: 'Productos', href: '#productos', action: onCatalogOpen },
    { label: 'Ingredientes', href: '#ingredientes' },
    { label: 'Quiz de Piel', href: '#quiz' },
    { label: 'FAQ', href: '#faq' },
  ]

  return (
    <>
      <nav
        className={`fixed top-8 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'bg-[var(--ivory)]/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="font-serif text-xl font-semibold text-[var(--dark)] tracking-wide">
            LÍNEA<span className="text-[var(--terracotta)]"> SAGRADA</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={link.action ? (e) => { e.preventDefault(); link.action!() } : undefined}
                className="font-sans text-sm text-[var(--mid)] hover:text-[var(--terracotta)] transition-colors cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={buildWhatsAppLink('¡Hola! Quisiera más información sobre LÍNEA SAGRADA SKIN 🌿')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[var(--terracotta)] text-white text-sm font-sans font-medium px-5 py-2.5 rounded-full hover:bg-[var(--terracotta-dark)] transition-colors"
            >
              <WhatsAppIcon size={16} />
              Contáctanos
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden p-2 text-[var(--dark)]"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/40" onClick={() => setMenuOpen(false)} />
          <div className="w-72 bg-[var(--ivory)] h-full flex flex-col p-6 shadow-xl">
            <div className="flex justify-between items-center mb-8">
              <span className="font-serif text-xl font-semibold text-[var(--dark)]">
                LÍNEA<span className="text-[var(--terracotta)]"> SAGRADA</span>
              </span>
              <button onClick={() => setMenuOpen(false)} className="text-[var(--mid)] p-1">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="4" y1="4" x2="16" y2="16" />
                  <line x1="16" y1="4" x2="4" y2="16" />
                </svg>
              </button>
            </div>
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    setMenuOpen(false)
                    if (link.action) { e.preventDefault(); link.action() }
                  }}
                  className="font-sans text-base text-[var(--dark)] hover:text-[var(--terracotta)] py-2 border-b border-[var(--cream-dark)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-auto pt-6">
              <a
                href={buildWhatsAppLink('¡Hola! Quisiera más información sobre LÍNEA SAGRADA SKIN 🌿')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[var(--terracotta)] text-white font-sans font-medium py-3 rounded-full"
                onClick={() => setMenuOpen(false)}
              >
                <WhatsAppIcon size={18} />
                Escríbenos por WhatsApp
              </a>
              <button
                onClick={() => { setMenuOpen(false); onAdminOpen() }}
                className="w-full text-center text-xs text-[var(--mid)]/40 mt-6 py-2"
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection({ onCatalogOpen }: { onCatalogOpen: () => void }) {
  const particles = [
    { size: 8, top: '20%', left: '10%', delay: '0s', color: 'var(--blush)' },
    { size: 12, top: '60%', left: '5%', delay: '1s', color: 'var(--terracotta)' },
    { size: 6, top: '80%', left: '20%', delay: '2s', color: 'var(--sage)' },
    { size: 10, top: '15%', right: '10%', delay: '0.5s', color: 'var(--blush)' },
    { size: 14, top: '50%', right: '8%', delay: '1.5s', color: 'var(--terracotta)' },
    { size: 7, top: '75%', right: '15%', delay: '2.5s', color: 'var(--sage)' },
  ]

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 20% 40%, rgba(232, 180, 160, 0.4) 0%, transparent 60%),
          radial-gradient(ellipse 60% 80% at 80% 60%, rgba(138, 158, 123, 0.25) 0%, transparent 60%),
          radial-gradient(ellipse 100% 100% at 50% 50%, var(--cream) 0%, var(--ivory) 100%)
        `,
      }}
    >
      {/* Decorative particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          className="particle hidden md:block"
          style={{
            width: p.size,
            height: p.size,
            background: p.color,
            top: p.top,
            left: (p as any).left,
            right: (p as any).right,
            animationDelay: p.delay,
            opacity: 0.5,
          }}
        />
      ))}

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-28 pb-20">
        <p className="font-sans text-sm tracking-[0.2em] uppercase text-[var(--terracotta)] mb-4 font-medium">
          Skincare Premium · Hecho para ti
        </p>
        <h1 className="font-serif text-6xl md:text-8xl font-light text-[var(--dark)] leading-tight mb-6">
          Tu piel merece
          <br />
          <span className="italic text-[var(--terracotta)]">lo sagrado</span>
        </h1>
        <p className="font-sans text-lg md:text-xl text-[var(--mid)] max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Rutinas de skincare con activos de alta eficacia, formuladas para el clima colombiano.
          Porque cuidar tu piel es un ritual, no una obligación.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={onCatalogOpen}
            className="bg-[var(--terracotta)] text-white font-sans font-medium px-8 py-4 rounded-full hover:bg-[var(--terracotta-dark)] transition-all hover:shadow-lg hover:shadow-terracotta/30 text-base"
          >
            Ver Catálogo
          </button>
          <a
            href="#quiz"
            className="border-2 border-[var(--dark)] text-[var(--dark)] font-sans font-medium px-8 py-4 rounded-full hover:bg-[var(--dark)] hover:text-white transition-all text-base"
          >
            Descubre tu rutina
          </a>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-6 mt-16 text-xs font-sans text-[var(--mid)]">
          {[
            { icon: '🌱', text: 'Cruelty-Free' },
            { icon: '🚫', text: 'Sin Parabenos' },
            { icon: '🧪', text: 'Dermatológicamente Probado' },
            { icon: '🇨🇴', text: 'Envíos Colombia' },
          ].map((badge) => (
            <div key={badge.text} className="flex items-center gap-1.5">
              <span>{badge.icon}</span>
              <span>{badge.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg width="24" height="24" fill="none" stroke="var(--mid)" strokeWidth="1.5" viewBox="0 0 24 24">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  )
}

// ─── Promo Strip ──────────────────────────────────────────────────────────────
function PromoStrip() {
  return (
    <div className="bg-[var(--terracotta)] text-white py-3 px-4">
      <p className="text-center font-sans text-sm font-medium">
        🎉 <strong>BIENVENIDA OFERTA:</strong> 15% de descuento en tu primer pedido · Código:{' '}
        <span className="bg-white/20 px-2 py-0.5 rounded font-bold tracking-wide">SAGRADA15</span>
        {' '}·{' '}
        <a
          href={buildWhatsAppLink('¡Hola! Quiero usar el código SAGRADA15 para mi primer pedido 🌿')}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:no-underline"
        >
          Pedirlo ahora →
        </a>
      </p>
    </div>
  )
}

// ─── Stats Bar ────────────────────────────────────────────────────────────────
function StatsBar() {
  const stats = [
    { value: '+5.000', label: 'Clientas Felices' },
    { value: '100%', label: 'Cruelty-Free' },
    { value: '+30', label: 'Activos Premium' },
    { value: '4.9★', label: 'Valoración Media' },
    { value: '24h', label: 'Despacho' },
  ]
  return (
    <section className="bg-[var(--dark)] py-8 reveal">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="font-serif text-3xl font-semibold text-[var(--blush)] mb-1">{s.value}</div>
            <div className="font-sans text-xs uppercase tracking-wider text-white/60">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Routine Section ──────────────────────────────────────────────────────────
function RoutineSection() {
  const steps = [
    {
      num: '01',
      title: 'Limpiar',
      subtitle: 'Mañana & Noche',
      desc: 'Elimina impurezas, exceso de sebo y maquillaje sin dañar la barrera cutánea.',
      tip: 'Usa agua tibia, nunca caliente. Masajea en círculos suaves por 60 segundos.',
      icon: '🫧',
      color: 'var(--blush)',
    },
    {
      num: '02',
      title: 'Tonificar',
      subtitle: 'Mañana & Noche',
      desc: 'Equilibra el pH y prepara la piel para absorber mejor los activos siguientes.',
      tip: 'Aplica con manos limpias, da golpecitos suaves hasta absorber.',
      icon: '💧',
      color: 'var(--terracotta)',
    },
    {
      num: '03',
      title: 'Sérum',
      subtitle: 'Según necesidad',
      desc: 'Concentrado de activos para tratar preocupaciones específicas: manchas, arrugas, poros.',
      tip: 'Aplica de más liviano a más denso. Vitamina C en la mañana, retinol en la noche.',
      icon: '✨',
      color: 'var(--sage)',
    },
    {
      num: '04',
      title: 'Hidratación',
      subtitle: 'Mañana & Noche',
      desc: 'Sella la hidratación y refuerza la barrera cutánea con una crema adecuada a tu tipo de piel.',
      tip: 'Aplica mientras la piel aún está ligeramente húmeda para mayor absorción.',
      icon: '🌸',
      color: 'var(--blush)',
    },
    {
      num: '05',
      title: 'Protección Solar',
      subtitle: 'Solo en la mañana',
      desc: 'El paso más importante del cuidado anti-edad. SPF 50+ todos los días, llueva o truene.',
      tip: 'El sol es el principal causante del envejecimiento prematuro. ¡Sin excusas!',
      icon: '☀️',
      color: 'var(--terracotta)',
    },
  ]

  return (
    <section id="rutina" className="py-24 bg-[var(--cream)]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16 reveal">
          <p className="font-sans text-sm uppercase tracking-[0.2em] text-[var(--terracotta)] mb-3">
            El Ritual
          </p>
          <h2 className="font-serif text-5xl md:text-6xl font-light text-[var(--dark)] mb-4">
            Tu rutina en 5 pasos
          </h2>
          <p className="font-sans text-[var(--mid)] max-w-xl mx-auto leading-relaxed">
            Una rutina consistente y adaptada a tu tipo de piel es más efectiva que los productos más caros del mundo.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="reveal card-hover bg-white rounded-2xl p-6 text-center relative"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl"
                style={{ background: `${step.color}20` }}
              >
                {step.icon}
              </div>
              <div className="font-serif text-3xl font-light text-[var(--blush)] mb-2">{step.num}</div>
              <h3 className="font-serif text-xl font-semibold text-[var(--dark)] mb-1">{step.title}</h3>
              <p className="font-sans text-xs text-[var(--terracotta)] mb-3 font-medium">{step.subtitle}</p>
              <p className="font-sans text-sm text-[var(--mid)] leading-relaxed mb-4">{step.desc}</p>
              <div className="bg-[var(--cream)] rounded-xl p-3 text-left">
                <p className="font-sans text-xs text-[var(--mid)] italic">💡 {step.tip}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 reveal">
          <a
            href={buildWhatsAppLink('¡Hola! Me gustaría recibir una rutina personalizada según mi tipo de piel 🌿')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-[var(--terracotta)] text-[var(--terracotta)] font-sans font-medium px-7 py-3.5 rounded-full hover:bg-[var(--terracotta)] hover:text-white transition-all"
          >
            <WhatsAppIcon size={18} />
            Recibe una rutina personalizada
          </a>
        </div>
      </div>
    </section>
  )
}

// ─── Category Grid ────────────────────────────────────────────────────────────
function CategoryGrid({ onCatalogOpen }: { onCatalogOpen: (cat?: string) => void }) {
  return (
    <section id="productos" className="py-24 bg-[var(--ivory)]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16 reveal">
          <p className="font-sans text-sm uppercase tracking-[0.2em] text-[var(--terracotta)] mb-3">
            Catálogo
          </p>
          <h2 className="font-serif text-5xl md:text-6xl font-light text-[var(--dark)] mb-4">
            Explora por categoría
          </h2>
          <p className="font-sans text-[var(--mid)] max-w-xl mx-auto leading-relaxed">
            Cada producto está formulado con activos de alta eficacia y pensado para el clima tropical colombiano.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((cat, i) => {
            const count = getProductsByCategory(cat.id).length
            return (
              <button
                key={cat.id}
                onClick={() => onCatalogOpen(cat.id)}
                className={`reveal card-hover bg-white rounded-2xl p-6 text-left group cursor-pointer border border-[var(--cream-dark)] hover:border-[var(--blush)] ${
                  i === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="text-3xl mb-3">{cat.icon}</div>
                <h3 className="font-serif text-xl font-semibold text-[var(--dark)] mb-1 group-hover:text-[var(--terracotta)] transition-colors">
                  {cat.label}
                </h3>
                <p className="font-sans text-sm text-[var(--mid)] mb-3 leading-relaxed hidden md:block">
                  {cat.description}
                </p>
                <span className="inline-block font-sans text-xs text-[var(--terracotta)] font-medium">
                  {count} producto{count !== 1 ? 's' : ''} →
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── Ingredients Section ──────────────────────────────────────────────────────
function IngredientsSection() {
  const ingredients = [
    {
      name: 'Ácido Hialurónico',
      emoji: '💧',
      tagline: 'El rey de la hidratación',
      benefits: ['Retiene 1.000x su peso en agua', 'Hidratación en múltiples capas', 'Rellena líneas finas', 'Apto para todos los tipos de piel'],
      howItWorks: 'El ácido hialurónico es una molécula naturalmente presente en nuestra piel que atrae y retiene la humedad. Con la edad, sus niveles disminuyen, por eso lo incorporamos en nuestras fórmulas en múltiples pesos moleculares.',
      color: 'var(--blush)',
    },
    {
      name: 'Vitamina C',
      emoji: '🍊',
      tagline: 'El poder del antioxidante',
      benefits: ['Unifica el tono y reduce manchas', 'Estimula producción de colágeno', 'Protege contra radicales libres', 'Ilumina la piel apagada'],
      howItWorks: 'La vitamina C (ácido L-ascórbico) es el antioxidante más estudiado en dermatología. Inhibe la melanogénesis para reducir manchas y activa la síntesis de colágeno. Siempre usar en la mañana bajo protector solar.',
      color: 'var(--terracotta)',
    },
    {
      name: 'Retinol',
      emoji: '⭐',
      tagline: 'El gold standard antiedad',
      benefits: ['Acelera renovación celular', 'Reduce líneas y arrugas', 'Mejora textura y poros', 'Estimula colágeno a largo plazo'],
      howItWorks: 'El retinol (vitamina A) es el ingrediente antiedad más respaldado por décadas de evidencia científica. Acelera la renovación celular y estimula la producción de colágeno. Empieza con concentraciones bajas y úsalo solo en la noche.',
      color: 'var(--sage)',
    },
    {
      name: 'Niacinamida',
      emoji: '🌿',
      tagline: 'El multitarea de tu rutina',
      benefits: ['Minimiza poros visibles', 'Controla la producción de sebo', 'Fortalece la barrera cutánea', 'Compatibe con casi todos los activos'],
      howItWorks: 'La niacinamida (vitamina B3) es uno de los ingredientes más versátiles y tolerados en skincare. Trabaja en múltiples vías para mejorar la apariencia de la piel, desde controlar el sebo hasta reforzar la barrera hidrolipídica.',
      color: 'var(--blush)',
    },
  ]

  return (
    <section id="ingredientes" className="py-24 bg-[var(--cream)]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16 reveal">
          <p className="font-sans text-sm uppercase tracking-[0.2em] text-[var(--terracotta)] mb-3">
            Activos Premium
          </p>
          <h2 className="font-serif text-5xl md:text-6xl font-light text-[var(--dark)] mb-4">
            Ingredientes que transforman
          </h2>
          <p className="font-sans text-[var(--mid)] max-w-xl mx-auto leading-relaxed">
            Cada producto está respaldado por ciencia. Conoce los activos clave detrás de nuestras fórmulas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {ingredients.map((ing, i) => (
            <div
              key={ing.name}
              className={`reveal ${i % 2 === 0 ? 'reveal-left' : 'reveal-right'} bg-white rounded-2xl p-8 card-hover`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-start gap-4 mb-6">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${ing.color}20` }}
                >
                  {ing.emoji}
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[var(--dark)]">{ing.name}</h3>
                  <p className="font-sans text-sm text-[var(--terracotta)] font-medium">{ing.tagline}</p>
                </div>
              </div>
              <p className="font-sans text-sm text-[var(--mid)] leading-relaxed mb-6">{ing.howItWorks}</p>
              <div className="grid grid-cols-2 gap-2">
                {ing.benefits.map((b) => (
                  <div key={b} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--terracotta)] flex-shrink-0" />
                    <span className="font-sans text-xs text-[var(--mid)]">{b}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Skin Quiz ────────────────────────────────────────────────────────────────
function SkinQuiz({ onCatalogOpen }: { onCatalogOpen: (cat?: string) => void }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [result, setResult] = useState<null | {
    type: string
    headline: string
    desc: string
    steps: string[]
    products: string[]
  }>(null)

  const questions = [
    {
      q: '¿Cómo describes tu piel al mediodía (sin productos)?',
      opts: [
        { val: 'grasa', label: 'Brillosa en toda la cara', icon: '🌟' },
        { val: 'seca', label: 'Tirante y seca', icon: '🏜️' },
        { val: 'mixta', label: 'Grasa en la T, seca en mejillas', icon: '🌗' },
        { val: 'sensible', label: 'Enrojecida o reactiva', icon: '🌸' },
        { val: 'normal', label: 'Fresca y equilibrada', icon: '✨' },
      ],
    },
    {
      q: '¿Cuál es tu principal preocupación?',
      opts: [
        { val: 'acne', label: 'Acné y poros abiertos', icon: '😣' },
        { val: 'manchas', label: 'Manchas e hiperpigmentación', icon: '🟤' },
        { val: 'arrugas', label: 'Líneas finas y arrugas', icon: '🕐' },
        { val: 'hidratacion', label: 'Falta de hidratación', icon: '💧' },
        { val: 'opaca', label: 'Piel apagada y sin brillo', icon: '🌑' },
      ],
    },
    {
      q: '¿Cuántos pasos incluye tu rutina actual?',
      opts: [
        { val: 'ninguno', label: 'No tengo rutina aún', icon: '🌱' },
        { val: 'basica', label: '1-2 pasos (limpiador + hidratante)', icon: '🌿' },
        { val: 'media', label: '3-4 pasos con sérum', icon: '🌺' },
        { val: 'completa', label: '5+ pasos, me gusta el skincare', icon: '🌸' },
      ],
    },
  ]

  const routines: Record<string, Record<string, { type: string; headline: string; desc: string; steps: string[]; products: string[] }>> = {
    grasa: {
      acne: {
        type: 'Piel Grasa con Tendencia Acneica',
        headline: 'Control de sebo + tratamiento de imperfecciones',
        desc: 'Tu piel necesita limpieza profunda sin sobre-resecar, junto con activos que controlen el sebo y traten las imperfecciones.',
        steps: ['Espuma Limpiadora Vitamina C (AM+PM)', 'Sérum Niacinamida 10% (AM)', 'Gel Hidratante Ligero (AM+PM)', 'Protector Solar Matificante SPF 50+ (AM)'],
        products: ['serums', 'hidratantes', 'protectores'],
      },
      manchas: {
        type: 'Piel Grasa con Manchas',
        headline: 'Unificación del tono + control de brillo',
        desc: 'Combina activos que reducen la hiperpigmentación con una rutina ligera que no obstruya los poros.',
        steps: ['Espuma Limpiadora Vitamina C (AM+PM)', 'Sérum Vitamina C 15% (AM)', 'Gel Hidratante Niacinamida (AM+PM)', 'Protector Solar SPF 50+ (AM)'],
        products: ['serums', 'protectores'],
      },
    },
    seca: {
      hidratacion: {
        type: 'Piel Seca - Necesita Hidratación Intensa',
        headline: 'Hidratación profunda + reparación de barrera',
        desc: 'Tu piel necesita capas de hidratación y activos que refuercen la barrera cutánea para retener la humedad.',
        steps: ['Gel Limpiador Hialurónico (AM+PM)', 'Sérum HA Triple Peso (AM+PM)', 'Crema con Ceramidas (AM)', 'Protector Solar SPF 50+ (AM)', 'Bálsamo Nocturno (PM)'],
        products: ['limpiadores', 'serums', 'hidratantes'],
      },
      arrugas: {
        type: 'Piel Seca Madura',
        headline: 'Anti-edad + hidratación profunda',
        desc: 'Una rutina rica en activos regeneradores e hidratantes para combatir las arrugas y mejorar la elasticidad.',
        steps: ['Aceite Limpiador Rosa Mosqueta (PM)', 'Sérum Vitamina C 15% (AM)', 'Sérum Retinol 0.5% (PM)', 'Crema con Ceramidas (AM+PM)', 'Protector Solar SPF 50+ (AM)'],
        products: ['serums', 'hidratantes', 'kits'],
      },
    },
    mixta: {
      manchas: {
        type: 'Piel Mixta con Manchas',
        headline: 'Balance + iluminación',
        desc: 'Activos que unifican el tono sin ser agresivos, con hidratación diferenciada para zona T y mejillas.',
        steps: ['Espuma Limpiadora Vitamina C (AM+PM)', 'Sérum Vitamina C 15% (AM)', 'Gel Hidratante Niacinamida (AM+PM)', 'Protector Solar SPF 50+ (AM)'],
        products: ['limpiadores', 'serums', 'protectores'],
      },
      acne: {
        type: 'Piel Mixta con Imperfecciones',
        headline: 'Balance sebáceo + tratamiento localizado',
        desc: 'Control del sebo en zona T mientras mantienes hidratadas las zonas más secas.',
        steps: ['Espuma Limpiadora Vitamina C (AM+PM)', 'Sérum Niacinamida 10% (AM+PM)', 'Gel Hidratante Ligero (AM+PM)', 'Protector Solar SPF 50+ (AM)'],
        products: ['limpiadores', 'serums', 'hidratantes'],
      },
    },
    sensible: {
      hidratacion: {
        type: 'Piel Sensible - Deshidratada',
        headline: 'Calmante + hidratación suave',
        desc: 'Fórmulas mínimas con activos seguros y reconfortantes. Sin fragancias ni ingredientes irritantes.',
        steps: ['Gel Limpiador Hialurónico (AM+PM)', 'Sérum HA Triple Peso (AM+PM)', 'Crema con Ceramidas (AM+PM)', 'Protector Solar SPF 50+ (AM)'],
        products: ['limpiadores', 'hidratantes', 'serums'],
      },
      opaca: {
        type: 'Piel Sensible Apagada',
        headline: 'Luminosidad suave + calma',
        desc: 'Elige activos de baja concentración para iluminar sin irritar.',
        steps: ['Gel Limpiador Hialurónico (AM+PM)', 'Sérum HA Triple Peso (AM)', 'Crema con Ceramidas (AM+PM)', 'BB Cream SPF 30 (AM)'],
        products: ['limpiadores', 'hidratantes', 'maquillaje'],
      },
    },
    normal: {
      opaca: {
        type: 'Piel Normal - Quiere más Brillo',
        headline: 'Mantenimiento + luminosidad',
        desc: '¡Tienes suerte! Tu piel solo necesita una rutina de mantenimiento con algunos activos para potenciar su brillo natural.',
        steps: ['Gel Limpiador Hialurónico (AM+PM)', 'Sérum Vitamina C 15% (AM)', 'Sérum HA Triple Peso (PM)', 'Crema con Ceramidas (AM+PM)', 'Protector Solar SPF 50+ (AM)'],
        products: ['serums', 'hidratantes', 'protectores'],
      },
      arrugas: {
        type: 'Piel Normal - Enfoque Antiedad',
        headline: 'Prevención + tratamiento antiedad',
        desc: 'Empieza tu rutina antiedad ahora para mantener la piel joven por más tiempo.',
        steps: ['Gel Limpiador Hialurónico (AM)', 'Sérum Vitamina C 15% (AM)', 'Sérum Retinol 0.5% (PM 3x/semana)', 'Crema con Ceramidas (AM+PM)', 'Protector Solar SPF 50+ (AM)'],
        products: ['serums', 'hidratantes', 'kits'],
      },
    },
  }

  function getResult(ans: Record<number, string>) {
    const skin = ans[0] || 'normal'
    const concern = ans[1] || 'hidratacion'
    const routinesBySkin = routines[skin] || routines['normal']
    return routinesBySkin[concern] || Object.values(routinesBySkin)[0] || {
      type: 'Rutina Personalizada',
      headline: 'Rutina equilibrada para ti',
      desc: 'Te recomendamos comenzar con una rutina básica y ajustar según como reaccione tu piel.',
      steps: ['Limpiador suave (AM+PM)', 'Sérum de ácido hialurónico (AM+PM)', 'Hidratante ligero (AM+PM)', 'Protector solar SPF 50+ (AM)'],
      products: ['limpiadores', 'serums', 'hidratantes'],
    }
  }

  function handleAnswer(val: string) {
    const newAnswers = { ...answers, [step]: val }
    setAnswers(newAnswers)
    if (step < questions.length - 1) {
      setStep(step + 1)
    } else {
      setResult(getResult(newAnswers))
    }
  }

  function reset() {
    setStep(0)
    setAnswers({})
    setResult(null)
  }

  return (
    <section id="quiz" className="py-24 bg-[var(--ivory)]">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12 reveal">
          <p className="font-sans text-sm uppercase tracking-[0.2em] text-[var(--terracotta)] mb-3">
            Quiz de Piel
          </p>
          <h2 className="font-serif text-5xl md:text-6xl font-light text-[var(--dark)] mb-4">
            ¿Qué necesita tu piel?
          </h2>
          <p className="font-sans text-[var(--mid)] max-w-xl mx-auto">
            Responde 3 preguntas y descubre la rutina perfecta para ti.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm reveal">
          {!result ? (
            <>
              {/* Progress */}
              <div className="flex gap-2 mb-8">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className="h-1.5 flex-1 rounded-full transition-all duration-500"
                    style={{ background: i <= step ? 'var(--terracotta)' : 'var(--cream-dark)' }}
                  />
                ))}
              </div>
              <p className="font-sans text-xs text-[var(--mid)] mb-2">Pregunta {step + 1} de {questions.length}</p>
              <h3 className="font-serif text-2xl font-semibold text-[var(--dark)] mb-8">
                {questions[step].q}
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {questions[step].opts.map((opt) => (
                  <button
                    key={opt.val}
                    onClick={() => handleAnswer(opt.val)}
                    className="flex items-center gap-3 p-4 rounded-xl border-2 border-[var(--cream-dark)] hover:border-[var(--terracotta)] hover:bg-[var(--cream)] transition-all text-left group"
                  >
                    <span className="text-xl">{opt.icon}</span>
                    <span className="font-sans text-sm text-[var(--dark)] group-hover:text-[var(--terracotta)] transition-colors">
                      {opt.label}
                    </span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center">
              <div className="text-5xl mb-4">🌸</div>
              <p className="font-sans text-sm uppercase tracking-wider text-[var(--terracotta)] mb-2">Tu Tipo de Piel</p>
              <h3 className="font-serif text-2xl font-bold text-[var(--dark)] mb-2">{result.type}</h3>
              <p className="font-sans text-lg text-[var(--terracotta)] font-medium mb-4">{result.headline}</p>
              <p className="font-sans text-sm text-[var(--mid)] mb-8 leading-relaxed max-w-lg mx-auto">{result.desc}</p>

              <div className="bg-[var(--cream)] rounded-2xl p-6 text-left mb-8">
                <h4 className="font-serif text-lg font-semibold text-[var(--dark)] mb-4">Tu rutina recomendada:</h4>
                <ol className="space-y-2">
                  {result.steps.map((s, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-[var(--terracotta)] text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-sans font-medium">
                        {i + 1}
                      </span>
                      <span className="font-sans text-sm text-[var(--dark)]">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => onCatalogOpen(result.products[0])}
                  className="bg-[var(--terracotta)] text-white font-sans font-medium px-6 py-3.5 rounded-full hover:bg-[var(--terracotta-dark)] transition-colors"
                >
                  Ver productos recomendados
                </button>
                <a
                  href={buildWhatsAppLink(`¡Hola! Hice el quiz y me salió: "${result.type}". ¿Pueden ayudarme a armar mi rutina? 🌿`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border-2 border-[var(--dark)] text-[var(--dark)] font-sans font-medium px-6 py-3.5 rounded-full hover:bg-[var(--dark)] hover:text-white transition-all"
                >
                  <WhatsAppIcon size={18} />
                  Asesoría personalizada
                </a>
              </div>
              <button onClick={reset} className="font-sans text-sm text-[var(--mid)] mt-6 hover:text-[var(--terracotta)] transition-colors">
                Volver a tomar el quiz
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

// ─── FAQ Section ──────────────────────────────────────────────────────────────
function FAQSection({ onFAQModalOpen }: { onFAQModalOpen: () => void }) {
  const [open, setOpen] = useState<number | null>(null)
  const faqs = [
    {
      q: '¿Hacen envíos a todo Colombia?',
      a: 'Sí, hacemos envíos a todas las ciudades y municipios de Colombia. El tiempo de entrega es de 2-5 días hábiles para ciudades principales (Bogotá, Medellín, Cali, Barranquilla, Cartagena) y 5-8 días para municipios.',
    },
    {
      q: '¿Cómo hago mi pedido?',
      a: 'Puedes hacer tu pedido directamente por WhatsApp al +57 304 446 9658. Escríbenos el nombre del producto y te guiaremos en el proceso de compra. También puedes hacer clic en cualquier botón "Comprar por WhatsApp" en el sitio.',
    },
    {
      q: '¿Cuánto cuesta el envío?',
      a: 'El envío es GRATIS en compras mayores a $150.000 COP. Para pedidos menores, el costo de envío varía según la ciudad: $8.000-$15.000 para ciudades principales y $15.000-$22.000 para municipios.',
    },
    {
      q: '¿Sus productos son cruelty-free?',
      a: 'Absolutamente. Todos nuestros productos son 100% cruelty-free, libre de pruebas en animales. Además son veganos, sin parabenos, sin sulfatos agresivos y sin fragancias sintéticas en la mayoría de nuestras fórmulas.',
    },
    {
      q: '¿Aceptan devoluciones?',
      a: 'Sí. Tienes 15 días desde la recepción del producto para solicitar un cambio o devolución si el producto llegó dañado, vencido o no corresponde a lo pedido. Escríbenos por WhatsApp con fotos del producto.',
    },
    {
      q: '¿Tienen asesoría personalizada?',
      a: '¡Sí! Nuestro equipo de asesoras de skincare está disponible de lunes a sábado de 8am a 8pm por WhatsApp. Te ayudamos a armar la rutina perfecta según tu tipo de piel, clima y objetivos.',
    },
  ]
  return (
    <section id="faq" className="py-24 bg-[var(--cream)]">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12 reveal">
          <p className="font-sans text-sm uppercase tracking-[0.2em] text-[var(--terracotta)] mb-3">FAQ</p>
          <h2 className="font-serif text-5xl md:text-6xl font-light text-[var(--dark)] mb-4">
            Preguntas frecuentes
          </h2>
        </div>
        <div className="space-y-3 reveal">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden">
              <button
                className="w-full flex items-center justify-between p-6 text-left hover:bg-[var(--cream)]/50 transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-sans font-medium text-[var(--dark)] pr-4">{faq.q}</span>
                <svg
                  width="20" height="20" fill="none" stroke="var(--terracotta)" strokeWidth="2"
                  className={`flex-shrink-0 transition-transform duration-300 ${open === i ? 'rotate-45' : ''}`}
                >
                  <line x1="10" y1="4" x2="10" y2="16" />
                  <line x1="4" y1="10" x2="16" y2="10" />
                </svg>
              </button>
              <div className={`faq-answer ${open === i ? 'open' : ''}`}>
                <p className="font-sans text-sm text-[var(--mid)] leading-relaxed px-6 pb-6">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8 reveal">
          <button
            onClick={onFAQModalOpen}
            className="font-sans text-sm text-[var(--terracotta)] hover:underline"
          >
            Ver todas las preguntas frecuentes →
          </button>
        </div>
      </div>
    </section>
  )
}

// ─── WhatsApp CTA Section ─────────────────────────────────────────────────────
function WhatsAppCTASection() {
  return (
    <section className="py-20 bg-[var(--dark)]">
      <div className="max-w-4xl mx-auto px-4 text-center reveal">
        <div className="text-5xl mb-6">💚</div>
        <h2 className="font-serif text-4xl md:text-5xl font-light text-white mb-4">
          ¿Tienes dudas sobre qué producto elegir?
        </h2>
        <p className="font-sans text-[var(--blush-light)] text-lg mb-8 max-w-xl mx-auto leading-relaxed font-light">
          Nuestras asesoras de skincare están listas para ayudarte a construir la rutina perfecta. ¡Escríbenos ahora!
        </p>
        <a
          href={buildWhatsAppLink('¡Hola! Me gustaría recibir asesoría personalizada de skincare 🌿')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-[#25D366] text-white font-sans font-semibold px-8 py-4 rounded-full hover:bg-[#20BD5C] transition-all wa-pulse text-base"
        >
          <WhatsAppIcon size={22} />
          Chatear por WhatsApp
        </a>
        <p className="font-sans text-white/40 text-xs mt-4">
          Lun–Sáb · 8am–8pm · Respuesta en menos de 1 hora
        </p>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer({ onReturnOpen, onFAQModalOpen, onCatalogOpen }: {
  onReturnOpen: () => void
  onFAQModalOpen: () => void
  onCatalogOpen: () => void
}) {
  return (
    <footer className="bg-[var(--dark)] pt-16 pb-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="font-serif text-2xl font-semibold text-white mb-4">
              LÍNEA<span className="text-[var(--blush)]"> SAGRADA</span>
            </div>
            <p className="font-sans text-white/50 text-sm leading-relaxed mb-6">
              Skincare premium para mujeres colombianas que creen que cuidar su piel es un acto sagrado.
            </p>
            <div className="flex gap-4">
              <a
                href={`https://instagram.com/lineasagrada.skin`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--terracotta)] transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={`https://tiktok.com/@lineasagrada.skin`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--terracotta)] transition-colors"
                aria-label="TikTok"
              >
                <TikTokIcon />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#25D366] transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={18} color="white" />
              </a>
            </div>
          </div>

          {/* Productos */}
          <div>
            <h4 className="font-sans font-semibold text-white text-sm uppercase tracking-wider mb-4">Productos</h4>
            <ul className="space-y-2">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={onCatalogOpen}
                    className="font-sans text-sm text-white/50 hover:text-[var(--blush)] transition-colors"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Información */}
          <div>
            <h4 className="font-sans font-semibold text-white text-sm uppercase tracking-wider mb-4">Información</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={onFAQModalOpen} className="font-sans text-sm text-white/50 hover:text-[var(--blush)] transition-colors">
                  Preguntas Frecuentes
                </button>
              </li>
              <li>
                <button onClick={onReturnOpen} className="font-sans text-sm text-white/50 hover:text-[var(--blush)] transition-colors">
                  Política de Devoluciones
                </button>
              </li>
              <li>
                <a href="#rutina" className="font-sans text-sm text-white/50 hover:text-[var(--blush)] transition-colors">
                  Guía de Rutinas
                </a>
              </li>
              <li>
                <a href="#quiz" className="font-sans text-sm text-white/50 hover:text-[var(--blush)] transition-colors">
                  Quiz de Piel
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-sans font-semibold text-white text-sm uppercase tracking-wider mb-4">Contacto</h4>
            <p className="font-sans text-sm text-white/50 mb-4 leading-relaxed">
              Atención al cliente disponible Lun–Sáb de 8am–8pm.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white font-sans text-sm font-medium px-4 py-2.5 rounded-full hover:bg-[#20BD5C] transition-colors"
            >
              <WhatsAppIcon size={16} />
              +57 304 446 9658
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs font-sans text-white/30">
          <p>© 2024 LÍNEA SAGRADA SKIN · Todos los derechos reservados · Colombia</p>
          <p>🌱 Cruelty-Free · Sin Parabenos · Vegano</p>
        </div>
      </div>
    </footer>
  )
}

// ─── WhatsApp FAB ─────────────────────────────────────────────────────────────
function WhatsAppFAB() {
  return (
    <a
      href={buildWhatsAppLink('¡Hola! Estoy visitando su tienda LÍNEA SAGRADA SKIN y tengo una pregunta 🌿')}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 md:bottom-8 right-4 md:right-6 z-40 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform wa-pulse"
      aria-label="WhatsApp"
    >
      <WhatsAppIcon size={28} color="white" />
    </a>
  )
}

// ─── Mobile CTA Bar ───────────────────────────────────────────────────────────
function MobileCTABar({ onCatalogOpen }: { onCatalogOpen: () => void }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-white border-t border-[var(--cream-dark)] px-4 py-3 flex gap-2 shadow-lg">
      <button
        onClick={onCatalogOpen}
        className="flex-1 bg-[var(--terracotta)] text-white font-sans font-medium text-sm py-3 rounded-full hover:bg-[var(--terracotta-dark)] transition-colors"
      >
        Ver Catálogo
      </button>
      <a
        href={buildWhatsAppLink('¡Hola! Quiero hacer un pedido en LÍNEA SAGRADA SKIN 🌿')}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 border-2 border-[#25D366] text-[#25D366] font-sans font-medium text-sm py-3 rounded-full"
      >
        <WhatsAppIcon size={16} color="#25D366" />
        Pedir
      </a>
    </div>
  )
}

// ─── Product Catalog Modal ────────────────────────────────────────────────────
function ProductCatalogModal({
  open,
  onClose,
  initialCategory,
}: {
  open: boolean
  onClose: () => void
  initialCategory?: string
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory || 'limpiadores')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    if (initialCategory) setActiveCategory(initialCategory)
  }, [initialCategory])

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  const categoryProducts = getProductsByCategory(activeCategory)

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div className="absolute inset-0 bg-black/50 modal-overlay" onClick={onClose} />

      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[var(--ivory)] rounded-t-3xl md:rounded-3xl shadow-2xl flex flex-col overflow-hidden bottom-sheet open">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[var(--cream-dark)] flex-shrink-0">
          <div>
            {selectedProduct ? (
              <button
                onClick={() => { setSelectedProduct(null); setActiveImage(0) }}
                className="flex items-center gap-2 text-[var(--mid)] hover:text-[var(--dark)] font-sans text-sm transition-colors"
              >
                ← Volver al catálogo
              </button>
            ) : (
              <h2 className="font-serif text-2xl font-semibold text-[var(--dark)]">Catálogo</h2>
            )}
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-[var(--cream-dark)] flex items-center justify-center hover:bg-[var(--blush)] transition-colors">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="2" y1="2" x2="14" y2="14" /><line x1="14" y1="2" x2="2" y2="14" />
            </svg>
          </button>
        </div>

        {!selectedProduct ? (
          <>
            {/* Category tabs */}
            <div className="flex gap-2 px-5 py-3 overflow-x-auto border-b border-[var(--cream-dark)] flex-shrink-0 scrollbar-hide">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex-shrink-0 font-sans text-sm px-4 py-2 rounded-full transition-all ${
                    activeCategory === cat.id
                      ? 'bg-[var(--terracotta)] text-white'
                      : 'bg-[var(--cream)] text-[var(--mid)] hover:bg-[var(--blush-light)]'
                  }`}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>

            {/* Products grid */}
            <div className="flex-1 overflow-y-auto p-5">
              {categoryProducts.length === 0 ? (
                <div className="text-center py-16 text-[var(--mid)] font-sans">
                  No hay productos en esta categoría aún.
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {categoryProducts.map((product) => (
                    <div
                      key={product.id}
                      className="bg-white rounded-2xl overflow-hidden cursor-pointer card-hover border border-[var(--cream-dark)] hover:border-[var(--blush)]"
                      onClick={() => { setSelectedProduct(product); setActiveImage(0) }}
                    >
                      <div className="aspect-square overflow-hidden">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4">
                        {product.badge && (
                          <span className="inline-block bg-[var(--terracotta)] text-white text-xs font-sans font-medium px-2 py-0.5 rounded-full mb-2">
                            {product.badge}
                          </span>
                        )}
                        <h3 className="font-serif text-base font-semibold text-[var(--dark)] leading-snug mb-1">
                          {product.name}
                        </h3>
                        <p className="font-sans text-sm text-[var(--mid)] mb-3 line-clamp-2 leading-relaxed">
                          {product.shortDescription}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="font-sans font-semibold text-[var(--dark)]">{formatPrice(product.price)}</span>
                          <span className="font-sans text-xs text-[var(--terracotta)]">Ver más →</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          /* Product Detail */
          <div className="flex-1 overflow-y-auto">
            <div className="md:flex">
              {/* Image gallery */}
              <div className="md:w-1/2 p-5">
                <div className="aspect-square rounded-2xl overflow-hidden mb-3">
                  <img
                    src={selectedProduct.images[activeImage]}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {selectedProduct.images.length > 1 && (
                  <div className="flex gap-2">
                    {selectedProduct.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImage(i)}
                        className={`gallery-thumb w-16 h-16 rounded-xl overflow-hidden ${activeImage === i ? 'active' : ''}`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product info */}
              <div className="md:w-1/2 p-5 md:p-8">
                {selectedProduct.badge && (
                  <span className="inline-block bg-[var(--terracotta)] text-white text-xs font-sans font-medium px-3 py-1 rounded-full mb-3">
                    {selectedProduct.badge}
                  </span>
                )}
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[var(--dark)] mb-2">
                  {selectedProduct.name}
                </h2>
                <p className="font-sans text-2xl font-semibold text-[var(--terracotta)] mb-4">
                  {formatPrice(selectedProduct.price)}
                </p>
                <p className="font-sans text-sm text-[var(--mid)] leading-relaxed mb-6">
                  {selectedProduct.description}
                </p>

                {selectedProduct.ingredients.length > 0 && (
                  <div className="mb-6">
                    <h4 className="font-sans font-semibold text-[var(--dark)] text-sm mb-2 uppercase tracking-wide">Activos Clave</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.ingredients.map((ing) => (
                        <span key={ing} className="bg-[var(--cream)] text-[var(--mid)] font-sans text-xs px-3 py-1 rounded-full">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedProduct.skinTypes.length > 0 && (
                  <div className="mb-8">
                    <h4 className="font-sans font-semibold text-[var(--dark)] text-sm mb-2 uppercase tracking-wide">Tipo de Piel</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.skinTypes.map((st) => (
                        <span key={st} className="bg-[var(--blush-light)] text-[var(--terracotta)] font-sans text-xs px-3 py-1 rounded-full capitalize">
                          {st}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <a
                  href={buildProductWhatsAppLink(selectedProduct)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-white font-sans font-semibold py-4 rounded-full hover:bg-[#20BD5C] transition-colors text-base"
                >
                  <WhatsAppIcon size={20} />
                  Comprar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Returns Policy Modal ─────────────────────────────────────────────────────
function ReturnsPolicyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div className="absolute inset-0 bg-black/50 modal-overlay" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[85vh] bg-white rounded-t-3xl md:rounded-3xl shadow-2xl flex flex-col overflow-hidden bottom-sheet open">
        <div className="flex items-center justify-between p-6 border-b border-[var(--cream-dark)]">
          <h2 className="font-serif text-2xl font-semibold text-[var(--dark)]">Política de Devoluciones</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-[var(--cream-dark)] flex items-center justify-center">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="2" y1="2" x2="14" y2="14" /><line x1="14" y1="2" x2="2" y2="14" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 font-sans text-[var(--mid)] space-y-6 text-sm leading-relaxed">
          <section>
            <h3 className="font-serif text-lg font-semibold text-[var(--dark)] mb-2">¿Cuándo puedo solicitar una devolución?</h3>
            <p>Aceptamos devoluciones dentro de los <strong>15 días calendario</strong> después de recibir tu pedido, en los siguientes casos:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>El producto llegó dañado o con el empaque roto.</li>
              <li>El producto recibido no corresponde al que pediste.</li>
              <li>El producto está vencido o en mal estado.</li>
            </ul>
          </section>
          <section>
            <h3 className="font-serif text-lg font-semibold text-[var(--dark)] mb-2">¿Cómo solicitar la devolución?</h3>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Escríbenos por WhatsApp al +57 304 446 9658.</li>
              <li>Envía fotos del producto con el problema visible.</li>
              <li>Indica tu número de pedido y la razón de la devolución.</li>
              <li>Nuestro equipo te guiará en el proceso en menos de 24 horas hábiles.</li>
            </ol>
          </section>
          <section>
            <h3 className="font-serif text-lg font-semibold text-[var(--dark)] mb-2">¿Qué pasa con el reembolso?</h3>
            <p>Una vez aprobada la devolución, tienes dos opciones:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Cambio de producto:</strong> Te enviamos el mismo u otro producto de igual valor.</li>
              <li><strong>Reembolso:</strong> Te devolvemos el dinero por el mismo medio de pago en 3-5 días hábiles.</li>
            </ul>
          </section>
          <section>
            <h3 className="font-serif text-lg font-semibold text-[var(--dark)] mb-2">Excepciones</h3>
            <p>No aplican devoluciones por:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Reacción alérgica (se recomienda siempre hacer prueba en área pequeña).</li>
              <li>Productos con el sello de seguridad roto sin justificación.</li>
              <li>Pedidos realizados hace más de 15 días.</li>
            </ul>
          </section>
          <div className="bg-[var(--cream)] rounded-xl p-4">
            <p className="font-medium text-[var(--dark)]">¿Tienes dudas sobre tu pedido?</p>
            <a
              href={buildWhatsAppLink('¡Hola! Tengo una pregunta sobre una devolución o cambio 🌿')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-3 bg-[#25D366] text-white font-medium text-sm px-4 py-2.5 rounded-full"
            >
              <WhatsAppIcon size={16} /> Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Full FAQ Modal ───────────────────────────────────────────────────────────
function FAQModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  const allFaqs = [
    { q: '¿Hacen envíos a todo Colombia?', a: 'Sí, hacemos envíos a todas las ciudades y municipios de Colombia. 2-5 días hábiles para ciudades principales, 5-8 días para municipios.' },
    { q: '¿Cómo hago mi pedido?', a: 'Por WhatsApp al +57 304 446 9658. Selecciona el producto en el catálogo y haz clic en "Comprar por WhatsApp". Te responderemos rápidamente.' },
    { q: '¿Cuánto cuesta el envío?', a: 'Envío GRATIS en compras mayores a $150.000. Para menos: $8.000-15.000 en ciudades principales, $15.000-22.000 en municipios.' },
    { q: '¿Sus productos son cruelty-free?', a: 'Todos nuestros productos son 100% cruelty-free, veganos, sin parabenos y sin sulfatos agresivos.' },
    { q: '¿Aceptan devoluciones?', a: '15 días para cambios o devoluciones por producto dañado, vencido o incorrecto. Ver Política de Devoluciones completa.' },
    { q: '¿Los productos son seguros para pieles sensibles?', a: 'Muchos de nuestros productos están formulados para pieles sensibles. Siempre recomendamos hacer prueba en área pequeña. Contáctanos si tienes alergias específicas.' },
    { q: '¿Con qué frecuencia debo usar el retinol?', a: 'Si eres principiante, comienza 2-3 noches por semana y aumenta gradualmente según tolerancia. Siempre usar protector solar al día siguiente.' },
    { q: '¿Puedo usar vitamina C y retinol juntos?', a: 'Sí, pero en momentos diferentes. Vitamina C en la mañana (protección antioxidante) y retinol en la noche (renovación celular). Nunca en el mismo paso.' },
    { q: '¿Tienen productos para acné?', a: 'Sí. Para acné recomendamos: Espuma Limpiadora Vitamina C, Sérum Niacinamida 10% y Gel Hidratante ligero. Escríbenos para una rutina personalizada.' },
    { q: '¿Sus productos tienen fecha de vencimiento?', a: 'Sí. Todos nuestros productos tienen fecha de vencimiento impresa en el empaque. Generalmente duran 12-24 meses sin abrir y 6-12 meses después de abiertos.' },
    { q: '¿Hacen envíos internacionales?', a: 'Actualmente solo hacemos envíos dentro de Colombia. Si estás en el exterior, escríbenos y evaluamos opciones de envío internacional.' },
    { q: '¿Tienen descuentos para pedidos al por mayor?', a: 'Sí, tenemos precios especiales para revendedoras y pedidos mayores a 10 unidades. Escríbenos al WhatsApp para cotización.' },
  ]
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div className="absolute inset-0 bg-black/50 modal-overlay" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[85vh] bg-white rounded-t-3xl md:rounded-3xl shadow-2xl flex flex-col overflow-hidden bottom-sheet open">
        <div className="flex items-center justify-between p-6 border-b border-[var(--cream-dark)]">
          <h2 className="font-serif text-2xl font-semibold text-[var(--dark)]">Preguntas Frecuentes</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-[var(--cream-dark)] flex items-center justify-center">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="2" y1="2" x2="14" y2="14" /><line x1="14" y1="2" x2="2" y2="14" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-2">
          {allFaqs.map((faq, i) => (
            <div key={i} className="bg-[var(--cream)] rounded-xl overflow-hidden">
              <button
                className="w-full flex items-center justify-between p-4 text-left"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
              >
                <span className="font-sans font-medium text-[var(--dark)] text-sm pr-4">{faq.q}</span>
                <svg
                  width="18" height="18" fill="none" stroke="var(--terracotta)" strokeWidth="2"
                  className={`flex-shrink-0 transition-transform duration-300 ${openIdx === i ? 'rotate-45' : ''}`}
                >
                  <line x1="9" y1="3" x2="9" y2="15" /><line x1="3" y1="9" x2="15" y2="9" />
                </svg>
              </button>
              <div className={`faq-answer ${openIdx === i ? 'open' : ''}`}>
                <p className="font-sans text-sm text-[var(--mid)] leading-relaxed px-4 pb-4">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Admin Panel ──────────────────────────────────────────────────────────────
function AdminPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [authenticated, setAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [importedData, setImportedData] = useState<any[] | null>(null)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [importing, setImporting] = useState(false)
  const [importSuccess, setImportSuccess] = useState(false)
  const [catalog, setCatalog] = useState<Product[]>(products)
  const fileRef = useRef<HTMLInputElement>(null)

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    if (password === 'lineasagrada2026') {
      setAuthenticated(true)
      setError('')
    } else {
      setError('Contraseña incorrecta. Intenta de nuevo.')
    }
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setImporting(true)
    try {
      // Dynamically load SheetJS from CDN
      if (!(window as any).XLSX) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement('script')
          script.src = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js'
          script.onload = () => resolve()
          script.onerror = () => reject(new Error('No se pudo cargar SheetJS'))
          document.head.appendChild(script)
        })
      }
      const XLSX = (window as any).XLSX
      const data = await file.arrayBuffer()
      const workbook = XLSX.read(data, { type: 'array' })
      const sheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[sheetName]
      const json = XLSX.utils.sheet_to_json(worksheet, { defval: '' })
      setImportedData(json)
      setPreviewOpen(true)
    } catch (err: any) {
      alert('Error leyendo el archivo: ' + err.message)
    } finally {
      setImporting(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  function applyImport() {
    if (!importedData) return
    // Map Excel rows to Product shape
    const mapped: Product[] = importedData.map((row: any, i: number) => ({
      id: String(row.id || row.ID || `imported-${i}`),
      name: String(row.nombre || row.name || row.Nombre || ''),
      category: String(row.categoria || row.category || row.Categoría || 'limpiadores').toLowerCase(),
      price: Number(row.precio || row.price || row.Precio || 0),
      shortDescription: String(row.descripcion_corta || row.shortDescription || row['Descripción Corta'] || ''),
      description: String(row.descripcion || row.description || row.Descripción || ''),
      ingredients: String(row.ingredientes || row.ingredients || row.Ingredientes || '').split(',').map((s: string) => s.trim()).filter(Boolean),
      skinTypes: String(row.tipo_piel || row.skinTypes || row['Tipo de Piel'] || 'todos').split(',').map((s: string) => s.trim()).filter(Boolean),
      images: [String(row.imagen || row.image || row.Imagen || 'https://placehold.co/600x600/F8F3EC/C4735A?text=Producto')],
      featured: Boolean(row.destacado || row.featured || row.Destacado),
      badge: String(row.badge || row.Badge || ''),
    }))
    setCatalog(mapped)
    setPreviewOpen(false)
    setImportedData(null)
    setImportSuccess(true)
    setTimeout(() => setImportSuccess(false), 4000)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 modal-overlay" onClick={onClose} />
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-[var(--dark)] flex-shrink-0">
          <div>
            <h2 className="font-serif text-xl font-semibold text-white">Panel Admin</h2>
            <p className="font-sans text-xs text-white/50 mt-0.5">LÍNEA SAGRADA SKIN</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20">
            <svg width="16" height="16" fill="none" stroke="white" strokeWidth="2">
              <line x1="2" y1="2" x2="14" y2="14" /><line x1="14" y1="2" x2="2" y2="14" />
            </svg>
          </button>
        </div>

        {!authenticated ? (
          /* Login */
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="w-full max-w-sm">
              <div className="text-center mb-8">
                <div className="text-4xl mb-3">🔐</div>
                <h3 className="font-serif text-2xl font-semibold text-[var(--dark)] mb-2">Acceso Administrativo</h3>
                <p className="font-sans text-sm text-[var(--mid)]">Ingresa la contraseña para acceder al panel.</p>
              </div>
              <form onSubmit={handleLogin} className="space-y-4">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Contraseña"
                  className="w-full border-2 border-[var(--cream-dark)] rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-[var(--terracotta)] transition-colors"
                  autoFocus
                />
                {error && <p className="font-sans text-xs text-red-500 text-center">{error}</p>}
                <button
                  type="submit"
                  className="w-full bg-[var(--terracotta)] text-white font-sans font-medium py-3 rounded-xl hover:bg-[var(--terracotta-dark)] transition-colors"
                >
                  Ingresar
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Dashboard */
          <div className="flex-1 overflow-y-auto p-6">
            {importSuccess && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 font-sans text-sm text-green-700 flex items-center gap-2">
                ✅ Catálogo actualizado exitosamente con {catalog.length} productos.
              </div>
            )}

            {/* Import section */}
            <div className="bg-[var(--cream)] rounded-2xl p-6 mb-6">
              <h3 className="font-serif text-xl font-semibold text-[var(--dark)] mb-2">Importar Catálogo desde Excel</h3>
              <p className="font-sans text-sm text-[var(--mid)] mb-4 leading-relaxed">
                Sube un archivo <strong>.xlsx</strong> con las columnas: <code className="bg-white px-1.5 py-0.5 rounded text-xs">id, nombre, categoria, precio, descripcion_corta, descripcion, ingredientes, tipo_piel, imagen, destacado, badge</code>
              </p>
              <div
                className="border-2 border-dashed border-[var(--blush)] rounded-xl p-8 text-center cursor-pointer hover:border-[var(--terracotta)] hover:bg-white transition-all"
                onClick={() => fileRef.current?.click()}
              >
                <div className="text-3xl mb-2">📊</div>
                <p className="font-sans text-sm text-[var(--mid)]">
                  {importing ? 'Procesando archivo...' : 'Haz clic o arrastra tu archivo .xlsx aquí'}
                </p>
                <p className="font-sans text-xs text-[var(--mid)]/60 mt-1">Soporta .xlsx · SheetJS</p>
              </div>
              <input
                ref={fileRef}
                type="file"
                accept=".xlsx,.xls"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>

            {/* Product table */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-xl font-semibold text-[var(--dark)]">
                  Catálogo Actual ({catalog.length} productos)
                </h3>
              </div>
              <div className="overflow-x-auto rounded-xl border border-[var(--cream-dark)]">
                <table className="w-full admin-table">
                  <thead>
                    <tr>
                      <th className="px-4 py-3 text-left">Nombre</th>
                      <th className="px-4 py-3 text-left">Categoría</th>
                      <th className="px-4 py-3 text-left">Precio</th>
                      <th className="px-4 py-3 text-left">Destacado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {catalog.map((p) => (
                      <tr key={p.id} className="border-t border-[var(--cream-dark)] hover:bg-[var(--cream)]">
                        <td className="px-4 py-3 font-sans text-sm text-[var(--dark)]">{p.name}</td>
                        <td className="px-4 py-3 font-sans text-xs text-[var(--mid)] capitalize">{p.category}</td>
                        <td className="px-4 py-3 font-sans text-sm text-[var(--dark)]">{formatPrice(p.price)}</td>
                        <td className="px-4 py-3">
                          {p.featured ? (
                            <span className="bg-[var(--terracotta)] text-white text-xs px-2 py-0.5 rounded-full">Sí</span>
                          ) : (
                            <span className="text-[var(--mid)] text-xs">No</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {previewOpen && importedData && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-5 border-b">
              <h3 className="font-serif text-xl font-semibold text-[var(--dark)]">Vista Previa de Importación</h3>
              <button onClick={() => setPreviewOpen(false)} className="text-[var(--mid)] hover:text-[var(--dark)]">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="2" y1="2" x2="18" y2="18" /><line x1="18" y1="2" x2="2" y2="18" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <p className="font-sans text-sm text-[var(--mid)] mb-4">
                Se importarán <strong>{importedData.length} filas</strong>. Revisa los datos antes de aplicar.
              </p>
              <div className="overflow-x-auto rounded-xl border border-[var(--cream-dark)] text-xs">
                <table className="w-full admin-table">
                  <thead>
                    <tr>
                      {Object.keys(importedData[0] || {}).slice(0, 6).map((key) => (
                        <th key={key} className="px-3 py-2 text-left">{key}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {importedData.slice(0, 10).map((row: any, i: number) => (
                      <tr key={i} className="border-t border-[var(--cream-dark)]">
                        {Object.values(row).slice(0, 6).map((val: any, j: number) => (
                          <td key={j} className="px-3 py-2 font-sans text-[var(--dark)] max-w-[120px] truncate">
                            {String(val)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {importedData.length > 10 && (
                  <p className="font-sans text-xs text-[var(--mid)] p-3">... y {importedData.length - 10} filas más</p>
                )}
              </div>
            </div>
            <div className="p-5 border-t flex gap-3 justify-end">
              <button
                onClick={() => setPreviewOpen(false)}
                className="font-sans text-sm text-[var(--mid)] px-5 py-2.5 rounded-xl border border-[var(--cream-dark)] hover:bg-[var(--cream)] transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={applyImport}
                className="font-sans font-medium text-sm bg-[var(--terracotta)] text-white px-5 py-2.5 rounded-xl hover:bg-[var(--terracotta-dark)] transition-colors"
              >
                Aplicar Importación
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── SVG Icons ────────────────────────────────────────────────────────────────
function WhatsAppIcon({ size = 20, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="white" stroke="none" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.91a8.28 8.28 0 004.84 1.55V7.01a4.85 4.85 0 01-1.07-.32z" />
    </svg>
  )
}

// ─── Main Landing Page ────────────────────────────────────────────────────────
function LandingPage() {
  const [catalogOpen, setCatalogOpen] = useState(false)
  const [catalogCategory, setCatalogCategory] = useState<string | undefined>()
  const [returnsOpen, setReturnsOpen] = useState(false)
  const [faqModalOpen, setFaqModalOpen] = useState(false)
  const [adminOpen, setAdminOpen] = useState(false)

  useScrollReveal()

  function openCatalog(cat?: string) {
    setCatalogCategory(cat)
    setCatalogOpen(true)
  }

  return (
    <div className="min-h-screen" style={{ fontFamily: 'var(--font-sans)' }}>
      <AnnouncementTicker />
      <Navigation onCatalogOpen={() => openCatalog()} onAdminOpen={() => setAdminOpen(true)} />
      <HeroSection onCatalogOpen={() => openCatalog()} />
      <PromoStrip />
      <StatsBar />
      <RoutineSection />
      <CategoryGrid onCatalogOpen={openCatalog} />
      <IngredientsSection />
      <SkinQuiz onCatalogOpen={openCatalog} />
      <FAQSection onFAQModalOpen={() => setFaqModalOpen(true)} />
      <WhatsAppCTASection />
      <Footer
        onReturnOpen={() => setReturnsOpen(true)}
        onFAQModalOpen={() => setFaqModalOpen(true)}
        onCatalogOpen={() => openCatalog()}
      />

      {/* Floating Elements */}
      <WhatsAppFAB />
      <MobileCTABar onCatalogOpen={() => openCatalog()} />

      {/* Modals */}
      <ProductCatalogModal
        open={catalogOpen}
        onClose={() => setCatalogOpen(false)}
        initialCategory={catalogCategory}
      />
      <ReturnsPolicyModal open={returnsOpen} onClose={() => setReturnsOpen(false)} />
      <FAQModal open={faqModalOpen} onClose={() => setFaqModalOpen(false)} />
      <AdminPanel open={adminOpen} onClose={() => setAdminOpen(false)} />
    </div>
  )
}
