<template>
  <div class="bg-[#0d0d0d]">
    <AppNavbar />

    <main>
      <!-- ══ Hero ══ -->
      <section class="relative min-h-screen flex items-end overflow-hidden px-6 md:px-10 pb-20 pt-32">
        <video
          autoplay muted loop playsinline
          class="absolute inset-0 w-full h-full object-cover"
          src="https://res.cloudinary.com/dpi6oudmk/video/upload/q_auto/f_auto/v1779740027/ferrari_polishing_cut_bffmtm.mp4"
        />
        <div class="absolute inset-0 bg-black/60" />
        <div class="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/40 to-transparent" />

        <div ref="hero" class="relative z-10 max-w-6xl mx-auto w-full">
          <p class="text-[#cc2222] text-xs md:text-sm font-semibold tracking-[5px] uppercase mb-6">Reborn Detailing Academy</p>
          <h1 class="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight max-w-4xl">
            Domina el detailing.<br />
            <span class="text-[#888]">De forma profesional.</span>
          </h1>
          <p class="text-[#bbb] text-base md:text-lg leading-relaxed max-w-xl mt-8">
            Un programa práctico de dos días para aprender la metodología con la que trabajamos en Reborn:
            entender cada superficie, elegir cada producto con criterio y saber cuándo no intervenir.
          </p>
          <div class="flex flex-wrap items-center gap-6 mt-10">
            <a
              :href="whatsappUrl"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center gap-3 bg-[#cc2222] text-white text-sm font-semibold px-7 py-4 rounded hover:bg-[#e03030] transition-colors duration-300"
            >
              <WhatsAppIcon />
              Pedir información
            </a>
            <a href="#programa" class="text-white text-sm font-semibold tracking-widest uppercase border-b border-white pb-1 hover:text-[#cc2222] hover:border-[#cc2222] transition-all duration-300">
              Ver el programa →
            </a>
          </div>
        </div>
      </section>

      <!-- ══ Filosofía ══ -->
      <section class="px-6 md:px-10 py-28 md:py-36">
        <div ref="philosophy" class="max-w-6xl mx-auto">
          <p class="text-[#cc2222] text-xs font-semibold tracking-[4px] uppercase mb-8">La filosofía Reborn</p>
          <p class="text-white text-3xl md:text-5xl font-bold leading-tight tracking-tight max-w-5xl">
            Detailing no es “limpiar profundamente”.
            <span class="text-[#666]">Es un proceso estructurado para mejorar y conservar cada superficie, minimizando el daño.</span>
          </p>

          <!-- Proceso -->
          <ol class="grid grid-cols-2 md:grid-cols-6 gap-px bg-[#1f1f1f] mt-20 border border-[#1f1f1f]">
            <li v-for="(step, i) in process" :key="step" class="bg-[#0d0d0d] p-6">
              <span class="block text-[#cc2222] text-xs font-semibold tabular-nums mb-6">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="block text-white text-sm font-semibold">{{ step }}</span>
            </li>
          </ol>
        </div>
      </section>

      <!-- ══ Programa ══ -->
      <section id="programa" class="px-6 md:px-10 py-28 md:py-36 bg-white">
        <div class="max-w-6xl mx-auto">
          <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <p class="text-[#cc2222] text-xs font-semibold tracking-[4px] uppercase mb-4">El programa</p>
              <h2 class="text-4xl md:text-5xl font-bold text-[#0d0d0d] tracking-tight">Dos días. Del diagnóstico<br class="hidden md:block" /> a la protección.</h2>
            </div>
            <p class="text-[#666] max-w-sm leading-relaxed">
              Teoría aplicada y prácticas guiadas por un instructor, con la misma secuencia de trabajo que usamos en el taller.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article v-for="day in days" :key="day.label" class="bg-[#0d0d0d] rounded-lg p-8 md:p-10 flex flex-col">
              <div class="flex items-baseline justify-between mb-10">
                <span class="text-[#cc2222] text-xs font-semibold tracking-[4px] uppercase">{{ day.label }}</span>
                <span class="text-[#555] text-xs">{{ day.topics.length }} módulos</span>
              </div>
              <h3 class="text-white text-2xl md:text-3xl font-bold tracking-tight mb-8">{{ day.title }}</h3>
              <ul class="flex flex-col mt-auto">
                <li v-for="topic in day.topics" :key="topic" class="flex items-center gap-4 py-3 border-t border-[#1f1f1f] text-[#bbb] text-sm">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#cc2222] flex-none" />
                  {{ topic }}
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <!-- ══ Cómo se aprende ══ -->
      <section class="px-6 md:px-10 py-28 md:py-36">
        <div class="max-w-6xl mx-auto">
          <p class="text-[#cc2222] text-xs font-semibold tracking-[4px] uppercase mb-4">Cómo se aprende</p>
          <h2 class="text-4xl md:text-5xl font-bold text-white tracking-tight mb-16 max-w-3xl">
            No memorizas productos.<br /><span class="text-[#666]">Aprendes a elegirlos.</span>
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            <div v-for="pillar in pillars" :key="pillar.title" class="border-t border-[#2a2a2a] pt-8">
              <h3 class="text-white text-lg font-semibold mb-3">{{ pillar.title }}</h3>
              <p class="text-[#888] text-sm leading-relaxed">{{ pillar.text }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ══ CTA final ══ -->
      <section class="px-6 md:px-10 pb-28 md:pb-36">
        <div class="max-w-6xl mx-auto rounded-lg bg-[#cc2222] px-8 py-12 md:py-16">
          <div class="flex justify-center">
            <a
              :href="whatsappUrl"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center justify-center gap-3 bg-white text-[#0d0d0d] text-sm font-semibold px-8 py-4 rounded hover:bg-[#0d0d0d] hover:text-white transition-colors duration-300 flex-none"
            >
              <WhatsAppIcon />
              Información por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import { h } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AppNavbar from '../components/ui/AppNavbar.vue'
import AppFooter from '../components/ui/AppFooter.vue'

gsap.registerPlugin(ScrollTrigger)

useSeoMeta({
  title: 'Reborn Detailing Academy — Curso de detailing profesional en Guatemala',
  description: 'Programa práctico de dos días para aprender detailing profesional con la metodología Reborn: inspección, química, lavado, interiores, corrección de pintura y protección cerámica. Fraijanes, Guatemala.',
  ogTitle: 'Reborn Detailing Academy',
  ogDescription: 'Domina el detailing de forma profesional. Programa práctico de dos días en Fraijanes, Guatemala.',
  ogUrl: 'https://reborndt.com/academy',
})

const whatsappUrl = `https://wa.me/50259487589?text=${encodeURIComponent('Hola, quiero información sobre Reborn Detailing Academy.')}`

// Ícono de WhatsApp reutilizable dentro de la página
const WhatsAppIcon = () => h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true' }, [
  h('path', { d: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z' }),
])

const process = ['Inspección', 'Limpieza', 'Descontaminación', 'Corrección', 'Protección', 'Control de calidad']

const days = [
  {
    label: 'Día 1',
    title: 'Fundamentos y limpieza profesional',
    topics: [
      'Inspección y documentación del vehículo',
      'Química: diagnosticar antes de elegir',
      'Herramientas, equipamiento y microfibras',
      'Lavado profesional y descontaminación',
      'Interiores por tipo de material',
      'Protección por superficie',
    ],
  },
  {
    label: 'Día 2',
    title: 'Corrección de pintura y cerámico',
    topics: [
      'Defectos de pintura: qué se corrige y qué no',
      'Máquinas, pads y abrasivos',
      'Test spot y estrategias de corrección',
      'Técnica de pulido',
      'Preparación y aplicación de ceramic coating',
      'Control de calidad',
    ],
  },
]

const pillars = [
  {
    title: 'Prácticas guiadas',
    text: 'Cada módulo termina con una práctica sobre el vehículo. El instructor revisa tu trabajo y lo compara con el suyo.',
  },
  {
    title: 'Criterio antes que receta',
    text: 'Superficie, contaminante y química: aprendes a decidir el método menos agresivo que logra el resultado.',
  },
  {
    title: 'Metodología Reborn',
    text: 'Los procesos, estándares y reglas que aplicamos todos los días en el taller, documentados en un manual propio.',
  },
]

const hero = ref(null)
const philosophy = ref(null)

onMounted(() => {
  gsap.from(hero.value, { opacity: 0, y: 24, duration: 1.1, ease: 'power2.out', delay: 0.2 })
  gsap.from(philosophy.value, {
    opacity: 0, y: 30, duration: 0.9,
    scrollTrigger: { trigger: philosophy.value, start: 'top 80%' },
  })
})
</script>
