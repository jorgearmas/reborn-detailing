<template>
  <section
    id="carlab"
    class="relative flex flex-col px-6 lg:px-10 pt-20 lg:h-screen lg:min-h-[680px] lg:max-h-[1100px]"
  >
    <!-- ══ Encabezado: título + tamaño ══ -->
    <header ref="text" class="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-5 border-b border-[#1f1f1f]">
      <div>
        <p class="text-[#cc2222] text-[11px] font-semibold tracking-[4px] uppercase mb-1">Arma tu servicio</p>
        <h2 class="text-3xl md:text-4xl font-bold text-white leading-none">Car Lab</h2>
      </div>

      <div class="flex items-center gap-4">
        <span class="hidden md:inline text-[#666] text-xs">Tamaño del vehículo</span>
        <div class="inline-flex bg-[#161616] p-1 rounded-md" role="radiogroup" aria-label="Tamaño del vehículo">
          <button
            v-for="s in SIZES"
            :key="s.id"
            type="button"
            role="radio"
            :aria-checked="size === s.id"
            @click="size = s.id"
            class="px-3 md:px-4 py-2 rounded text-xs font-semibold transition-all duration-300"
            :class="size === s.id ? 'bg-white text-[#0d0d0d]' : 'text-[#888] hover:text-white'"
          >
            {{ s.label }}
          </button>
        </div>
      </div>
    </header>

    <!-- ══ Escenario + catálogo ══ -->
    <div class="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6 lg:gap-10 py-6">

      <!-- Escenario: auto + selector de zonas -->
      <div class="flex flex-col min-h-0 gap-5">
        <div class="stage flex-1 min-h-[200px] flex items-center justify-center">
          <div class="car relative" @mouseleave="hoveredZone = null">
            <img
              src="/gallery/sports-car.png"
              alt="Vehículo — selecciona una zona"
              class="absolute inset-0 w-full h-full select-none"
              draggable="false"
            />

            <svg viewBox="0 0 600 336" class="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <!-- Zonas clicables (invisibles). Las de abajo tapan a la carrocería. -->
              <polygon
                points="44,186 70,168 121,151 210,144 298,109 443,121 538,144 550,163 545,214 489,231 186,231 47,224"
                v-bind="zoneHit('carroceria')"
              />
              <ellipse cx="318" cy="133" rx="48" ry="15" v-bind="zoneHit('interior')" />
              <circle cx="240" cy="138" r="20" v-bind="zoneHit('vidrios')" />
              <circle cx="141" cy="207" r="40" v-bind="zoneHit('aros')" />
              <circle cx="455" cy="207" r="40" v-bind="zoneHit('aros')" />

              <!-- Puntos de interés -->
              <g
                v-for="(spot, i) in spots"
                :key="i"
                class="spot pointer-events-none"
                :class="{
                  'is-active': activeZone === spot.zone,
                  'is-hover': hoveredZone === spot.zone,
                  'has-selection': zoneCount(spot.zone) > 0,
                }"
                :style="{ '--delay': `${i * 0.7}s` }"
              >
                <circle :cx="spot.x" :cy="spot.y" r="5" class="spot-halo"/>
                <circle :cx="spot.x" :cy="spot.y" r="5" class="spot-ring"/>
                <circle :cx="spot.x" :cy="spot.y" r="1.8" class="spot-core"/>
              </g>
            </svg>
          </div>
        </div>

        <!-- Zonas como miniaturas -->
        <div class="grid grid-cols-4 gap-3 flex-none">
          <button
            v-for="zone in ZONES"
            :key="zone.id"
            type="button"
            @click="activeZone = zone.id"
            class="zone-tile group text-left"
            :class="{ 'is-active': activeZone === zone.id }"
          >
            <span class="relative block aspect-[16/9] rounded overflow-hidden bg-[#141414]">
              <span class="absolute inset-0 transition-transform duration-500 group-hover:scale-105" :style="thumbStyle(zone.id)" />
              <span
                v-if="zoneCount(zone.id)"
                class="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#cc2222] text-white text-[10px] font-semibold flex items-center justify-center"
              >{{ zoneCount(zone.id) }}</span>
            </span>
            <span class="flex items-center justify-between mt-2">
              <span class="text-xs font-semibold transition-colors" :class="activeZone === zone.id ? 'text-white' : 'text-[#777] group-hover:text-[#bbb]'">
                {{ zone.label }}
              </span>
            </span>
          </button>
        </div>
      </div>

      <!-- Catálogo de la zona activa -->
      <div class="flex flex-col min-h-0 lg:border-l lg:border-[#1f1f1f] lg:pl-10">
        <div class="flex items-baseline justify-between pb-4 flex-none">
          <h3 class="text-white text-xl font-bold">{{ currentZone.label }}</h3>
          <span class="text-[#555] text-xs">{{ zoneCount(activeZone) }} seleccionado{{ zoneCount(activeZone) === 1 ? '' : 's' }}</span>
        </div>

        <Transition name="panel" mode="out-in">
          <div :key="activeZone" class="catalog flex-1 min-h-0 overflow-y-auto pr-2 -mr-2 flex flex-col gap-5">
            <div v-for="group in currentZone.groups" :key="group.id">
              <p class="text-[#666] text-[11px] font-semibold tracking-[2px] uppercase mb-1.5">
                {{ group.label }}
              </p>

              <div class="flex flex-col">
                <button
                  v-for="opt in group.options"
                  :key="opt.id"
                  type="button"
                  :aria-pressed="isSelected(group, opt)"
                  @click="toggle(group, opt)"
                  class="option flex items-center gap-3 w-full text-left px-3 py-2.5 -mx-3 rounded transition-colors duration-200"
                  :class="isSelected(group, opt) ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'"
                >
                  <span
                    class="flex-none w-[18px] h-[18px] flex items-center justify-center border transition-all duration-200"
                    :class="[
                      group.multiple ? 'rounded-[3px]' : 'rounded-full',
                      isSelected(group, opt) ? 'bg-[#cc2222] border-[#cc2222]' : 'border-[#444]'
                    ]"
                  >
                    <svg v-if="isSelected(group, opt)" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>
                  </span>
                  <span class="flex-1 min-w-0">
                    <span class="block text-sm leading-tight" :class="isSelected(group, opt) ? 'text-white' : 'text-[#ccc]'">{{ opt.label }}</span>
                    <span v-if="opt.detail" class="block text-[11px] text-[#666] mt-0.5">{{ opt.detail }}</span>
                  </span>
                  <span class="flex-none text-sm tabular-nums" :class="isSelected(group, opt) ? 'text-white font-semibold' : 'text-[#888]'">
                    {{ formatQ(priceOf(opt)) }}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </div>

    <!-- ══ Barra inferior: selección + total + CTA ══ -->
    <div class="sticky bottom-0 lg:relative -mx-6 lg:-mx-10 px-6 lg:px-10 bg-[#0d0d0d] border-t border-[#1f1f1f] z-10">

      <!-- Detalle desplegable -->
      <Transition name="detail">
        <div
          v-if="showDetail && items.length"
          class="absolute bottom-full left-0 right-0 lg:left-auto lg:right-10 lg:w-[420px] bg-[#141414] border border-[#1f1f1f] rounded-t-lg p-5 max-h-[50vh] overflow-y-auto"
        >
          <ul class="flex flex-col gap-2">
            <li v-for="item in items" :key="item.opt.id" class="flex items-center gap-3 text-sm">
              <span class="flex-1 text-[#ccc]">{{ item.name }}</span>
              <span class="text-[#888] tabular-nums">{{ formatQ(item.price) }}</span>
              <button
                type="button"
                @click="toggle(item.group, item.opt)"
                class="text-[#555] hover:text-[#cc2222] transition-colors"
                :aria-label="`Quitar ${item.name}`"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
              </button>
            </li>
          </ul>
          <button
            type="button"
            @click="selected = {}; showDetail = false"
            class="mt-4 text-[#555] text-xs hover:text-white transition-colors"
          >
            Reiniciar configuración
          </button>
        </div>
      </Transition>

      <div class="relative flex items-center gap-4 md:gap-8 py-4">
        <button
          type="button"
          class="flex-1 min-w-0 text-left"
          :disabled="!items.length"
          @click="showDetail = !showDetail"
        >
          <span class="block text-[11px] text-[#666]">
            {{ sizeLabel }}, {{ items.length }} servicio{{ items.length === 1 ? '' : 's' }}
            <span v-if="items.length" class="text-[#999] ml-1">{{ showDetail ? 'Ocultar detalle ▾' : 'Ver detalle ▴' }}</span>
          </span>
          <span class="block text-sm text-[#ccc] truncate mt-0.5">
            {{ items.length ? items.map(i => i.name).join(', ') : 'Selecciona servicios en cada zona del auto' }}
          </span>
        </button>

        <div class="text-right flex-none">
          <span class="block text-[11px] text-[#666]">Total estimado</span>
          <span class="block text-xl md:text-2xl font-bold text-white tabular-nums leading-tight">{{ formatQ(total) }}</span>
        </div>

        <a
          :href="items.length ? whatsappUrl : undefined"
          target="_blank"
          rel="noopener"
          :aria-disabled="!items.length"
          class="flex-none px-5 md:px-8 py-3 rounded text-sm font-semibold transition-colors duration-300"
          :class="items.length ? 'bg-[#cc2222] text-white hover:bg-[#e03030]' : 'bg-[#1f1f1f] text-[#555] pointer-events-none'"
        >
          Cotizar<span class="hidden md:inline"> por WhatsApp</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SIZES, ZONES } from '~/data/carlab'

gsap.registerPlugin(ScrollTrigger)

const WHATSAPP_NUMBER = '50259487589'
const CAR_IMG = '/gallery/sports-car.png'
const CAR_RATIO = 6679 / 3743

const text = ref(null)
const size = ref('sedan')
const activeZone = ref('carroceria')
const hoveredZone = ref(null)
const showDetail = ref(false)
// groupId → [optionId, ...]
const selected = ref({})

// Puntos sobre el auto (coordenadas del viewBox 600×336)
const spots = [
  { zone: 'carroceria', x: 291, y: 182 },
  { zone: 'vidrios',    x: 240, y: 138 },
  { zone: 'interior',   x: 318, y: 133 },
  { zone: 'aros',       x: 141, y: 207 },
  { zone: 'aros',       x: 455, y: 207 },
]

// Recorte del auto para cada miniatura: centro (cx, cy) y ancho visible (w), en fracción de la imagen
const thumbCrops = {
  carroceria: { cx: 0.72, cy: 0.50, w: 0.34 },
  vidrios:    { cx: 0.50, cy: 0.40, w: 0.30 },
  aros:       { cx: 0.235, cy: 0.615, w: 0.17 },
  interior:   { cx: 0.56, cy: 0.40, w: 0.13 },
}

// Miniatura 16:9: escala la imagen para que el ancho visible llene la miniatura y la centra en (cx, cy)
const thumbStyle = (zoneId) => {
  const { cx, cy, w } = thumbCrops[zoneId]
  const scale = 1 / w                      // ancho de la imagen respecto a la miniatura
  const imgH = scale / CAR_RATIO * (16 / 9) // alto de la imagen respecto al alto de la miniatura
  const left = 0.5 - cx * scale
  const top = 0.5 - cy * imgH
  return {
    backgroundImage: `url(${CAR_IMG})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: `${scale * 100}% ${imgH * 100}%`,
    backgroundPosition: `${(left / (1 - scale)) * 100}% ${(top / (1 - imgH)) * 100}%`,
  }
}

// Atributos comunes de cada zona clicable del SVG
const zoneHit = (zone) => ({
  fill: 'transparent',
  class: 'cursor-pointer',
  onClick: () => { activeZone.value = zone },
  onMouseenter: () => { hoveredZone.value = zone },
})

const currentZone = computed(() => ZONES.find(z => z.id === activeZone.value))
const sizeLabel = computed(() => SIZES.find(s => s.id === size.value).label)

const priceOf = (opt) => typeof opt.price === 'number' ? opt.price : opt.price[size.value]

const isSelected = (group, opt) => (selected.value[group.id] || []).includes(opt.id)

const toggle = (group, opt) => {
  const current = selected.value[group.id] || []
  const next = current.includes(opt.id)
    ? current.filter(id => id !== opt.id)
    : group.multiple ? [...current, opt.id] : [opt.id]
  selected.value = { ...selected.value, [group.id]: next }
}

const items = computed(() =>
  ZONES.flatMap(zone =>
    zone.groups.flatMap(group =>
      group.options
        .filter(opt => isSelected(group, opt))
        .map(opt => ({
          zone: zone.id,
          group,
          opt,
          name: opt.name || (opt.detail ? `${opt.label} (${opt.detail})` : opt.label),
          price: priceOf(opt),
        }))
    )
  )
)

watch(() => items.value.length, (n) => { if (!n) showDetail.value = false })

const zoneCount = (zoneId) => items.value.filter(i => i.zone === zoneId).length

const total = computed(() => items.value.reduce((sum, i) => sum + i.price, 0))

const formatQ = (n) => `Q. ${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

const whatsappUrl = computed(() => {
  const lines = [
    `Hola, quiero cotizar este servicio para mi vehículo (${sizeLabel.value}):`,
    '',
    ...items.value.map(i => `• ${i.name} — ${formatQ(i.price)}`),
    '',
    `Total estimado: ${formatQ(total.value)}`,
  ]
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
})

onMounted(() => {
  gsap.from(text.value, {
    opacity: 0, y: 20, duration: 0.8,
    scrollTrigger: { trigger: text.value, start: 'top 85%' }
  })
})
</script>

<style scoped>
/* El auto ocupa el mayor tamaño posible dentro del escenario sin deformarse */
.stage { container-type: size; }
.car {
  aspect-ratio: 6679 / 3743;
  width: min(100cqw, 100cqh * 6679 / 3743);
}

/* Miniaturas de zona: borde inferior rojo en la activa */
.zone-tile > span:first-child {
  outline: 1px solid transparent;
  outline-offset: 2px;
  transition: outline-color 0.3s ease;
}
.zone-tile.is-active > span:first-child { outline-color: #cc2222; }

/* Scroll interno discreto (solo si la zona no cabe) */
.catalog { scrollbar-width: thin; scrollbar-color: #2a2a2a transparent; }

/* Transiciones */
.panel-enter-active, .panel-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.panel-enter-from { opacity: 0; transform: translateY(6px); }
.panel-leave-to   { opacity: 0; }

.detail-enter-active, .detail-leave-active { transition: opacity 0.2s ease, transform 0.25s ease; }
.detail-enter-from, .detail-leave-to { opacity: 0; transform: translateY(8px); }

/* Puntos de interés: discretos, con un "respiro" lento y desfasado entre sí */
.spot circle {
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), fill 0.4s ease, stroke 0.4s ease, opacity 0.4s ease;
}
.spot-ring {
  fill: rgba(13, 13, 13, 0.35);
  stroke: rgba(255, 255, 255, 0.7);
  stroke-width: 0.6;
}
.spot-core { fill: #ffffff; }
.spot-halo {
  fill: none;
  stroke: rgba(255, 255, 255, 0.6);
  stroke-width: 0.5;
  opacity: 0;
  animation: breathe 3.6s ease-out infinite;
  animation-delay: var(--delay);
}
@keyframes breathe {
  0%   { transform: scale(1);   opacity: 0.5; }
  70%  { transform: scale(2.2); opacity: 0; }
  100% { transform: scale(2.2); opacity: 0; }
}
.spot.is-hover .spot-ring { transform: scale(1.2); stroke: #ffffff; }
.spot.has-selection .spot-halo { animation: none; opacity: 0; }
.spot.has-selection .spot-core { fill: #cc2222; }
.spot.is-active .spot-ring { transform: scale(1.35); stroke: #cc2222; fill: rgba(204, 34, 34, 0.12); }
.spot.is-active .spot-core { fill: #cc2222; transform: scale(1.2); }

@media (prefers-reduced-motion: reduce) {
  .spot-halo { animation: none; }
}
</style>
