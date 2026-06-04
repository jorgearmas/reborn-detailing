<template>
  <section id="servicios" class="min-h-screen flex flex-col justify-center py-24 px-6 bg-white">
    <div class="w-full max-w-6xl mx-auto">
      <div ref="header" class="text-center mb-16 opacity-0">
        <!-- <p class="text-[#cc2222] text-sm font-semibold tracking-[4px] uppercase mb-4">Lo que hacemos</p> -->
        <h2 class="text-4xl md:text-5xl font-bold text-[#0d0d0d]">Nuestros Servicios</h2>
        <p class="text-[#cc2222] mt-4 text-xl leading-relaxed">Soluciones completas para el cuidado de tu vehículo</p>
      </div>

      <!-- Fila 1 -->
      <div class="flex flex-col md:flex-row gap-6 mb-6">
        <div
          ref="card1"
          class="min-w-0 opacity-0 translate-y-8"
          @mouseenter="hoveredCard = 'card1'"
          @mouseleave="hoveredCard = null"
          :style="{ flex: hoveredCard === 'card1' ? '1.5' : hoveredCard ? '0.75' : '1', transition: 'flex 0.4s ease' }"
        >
          <ServiceCard
            title="Detailing y PPF"
            description="Corrección de Pintura
PPF Total
Capas de Protección"
            video="https://res.cloudinary.com/dpi6oudmk/video/upload/q_auto/f_auto/v1778304400/sc_detailing_cut_ownsrw.mp4"
          >
            <template #icon>
              <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12,8.5H7L4,11H3c-1.11,0-2,0.89-2,2v3h2.17C3.6,17.2,4.73,18,6,18s2.4-0.8,2.82-2h6.35c0.43,1.2,1.56,2,2.83,2s2.4-0.8,2.82-2H23v-1c0-1.11-1.03-1.47-2-2L12,8.5 M5.25,12l2.25-2h4l4,2H5.25 M6,13.5c0.83,0,1.5,0.67,1.5,1.5S6.83,16.5,6,16.5S4.5,15.83,4.5,15S5.17,13.5,6,13.5 M18,13.5c0.83,0,1.5,0.67,1.5,1.5s-0.67,1.5-1.5,1.5s-1.5-0.67-1.5-1.5S17.17,13.5,18,13.5z"/>
              </svg>
            </template>
          </ServiceCard>
        </div>

        <div
          ref="card2"
          class="min-w-0 opacity-0 translate-y-8"
          @mouseenter="hoveredCard = 'card2'"
          @mouseleave="hoveredCard = null"
          :style="{ flex: hoveredCard === 'card2' ? '1.5' : hoveredCard ? '0.75' : '1', transition: 'flex 0.4s ease' }"
        >
          <ServiceCard
            title="Full Interior"
            description="Detallado Interior Completo
Protección Para Cuero
Hidratación de Plásticos"
            video="https://res.cloudinary.com/dpi6oudmk/video/upload/q_auto/f_auto/v1778304783/sc_interior_cut_bxevih.mp4"
          >
            <template #icon>
              <svg fill="white" height="52" width="52" viewBox="0 0 240.235 240.235" xmlns="http://www.w3.org/2000/svg">
                <path d="M211.744,6.089C208.081,2.163,203.03,0,197.52,0h-15.143c-11.16,0-21.811,8.942-23.74,19.934l-0.955,5.436
                  c-0.96,5.47,0.332,10.651,3.639,14.589c3.307,3.938,8.186,6.106,13.74,6.106h19.561c2.714,0,5.339-0.542,7.778-1.504l-2.079,17.761
                  c-2.001-0.841-4.198-1.289-6.507-1.289h-22.318c-9.561,0-18.952,7.609-20.936,16.961l-19.732,93.027l-93.099-6.69
                  c-5.031-0.36-9.231,1.345-11.835,4.693c-2.439,3.136-3.152,7.343-2.009,11.847l10.824,42.618
                  c2.345,9.233,12.004,16.746,21.53,16.746h78.049h1.191h39.729c9.653,0,18.336-7.811,19.354-17.411l15.272-143.981
                  c0.087-0.823,0.097-1.634,0.069-2.437l5.227-44.648c0.738-1.923,1.207-3.967,1.354-6.087l0.346-4.97
                  C217.214,15.205,215.407,10.016,211.744,6.089z"/>
              </svg>
            </template>
          </ServiceCard>
        </div>
      </div>

      <!-- Fila 2 -->
      <div class="flex flex-col md:flex-row gap-6">
        <div
          ref="card3"
          class="min-w-0 opacity-0 translate-y-8"
          @mouseenter="hoveredCard = 'card3'"
          @mouseleave="hoveredCard = null"
          :style="{ flex: hoveredCard === 'card3' ? '1.5' : hoveredCard && ['card3','card4'].includes(hoveredCard) ? '0.75' : '1', transition: 'flex 0.4s ease' }"
        >
          <ServiceCard
            title="Tratamiento General"
            description="Rejuvenecimiento de Aros
Rejuvenecimiento de Faros
Rejuvenecimiento de Stops"
            video="https://res.cloudinary.com/dpi6oudmk/video/upload/q_auto/f_auto/v1778305324/sc_tratamiento_cut_fqgot8.mp4"
          >
            <template #icon>
              <svg height="52" width="52" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                <path fill="white" d="M256 21A235 235 0 0 0 21 256a235 235 0 0 0 235 235 235 235 0 0 0 235-235A235 235 0 0 0 256 21zm0 82c84.393 0 153 68.607 153 153s-68.607 153-153 153-153-68.607-153-153 68.607-153 153-153zm0 18c-20.417 0-39.757 4.52-57.09 12.602C210.457 166.482 230.218 208 256 208c25.823 0 44.926-41.65 56.752-74.555C295.505 125.462 276.284 121 256 121zm98.752 42.88c-27.714 21.143-61.142 52.79-53.17 77.327 7.981 24.564 53.508 29.858 88.459 30.936.628-5.294.959-10.678.959-16.143 0-35.642-13.755-68.012-36.248-92.12zm-197.729.243C134.663 188.204 121 220.477 121 256c0 5.55.34 11.018.988 16.39 34.833-.825 80.381-6.793 88.344-31.3 7.974-24.542-25.68-55.553-53.309-76.967zm70.188 43.643a9 9 0 0 0-5.035 1.714 9 9 0 0 0-1.99 12.57 9 9 0 0 0 12.57 1.993 9 9 0 0 0 1.992-12.572 9 9 0 0 0-7.537-3.705zm57.578 0a9 9 0 0 0-.637.004 9 9 0 0 0-6.9 3.7 9 9 0 0 0 1.992 12.573 9 9 0 0 0 12.57-1.992 9 9 0 0 0-1.99-12.57 9 9 0 0 0-5.035-1.715zM256 224a32 32 0 0 0-32 32 32 32 0 0 0 32 32 32 32 0 0 0 32-32 32 32 0 0 0-32-32zm-46.297 38.037a9 9 0 0 0-2.652.44 9 9 0 0 0-5.78 11.341 9 9 0 0 0 11.34 5.778 9 9 0 0 0 5.78-11.34 9 9 0 0 0-8.688-6.219zm92.856.008a9 9 0 0 0-8.95 6.21 9 9 0 0 0 5.78 11.34 9 9 0 0 0 11.34-5.777 9 9 0 0 0-5.78-11.341 9 9 0 0 0-2.39-.432zm-92.143 27.713c-21.59.104-50.24 16.832-72.424 31.928 19.029 34.168 52.46 59.164 92.143 66.837 9.99-33.39 18.42-78.618-2.446-93.777-4.854-3.527-10.737-5.02-17.273-4.988zm91.016.02c-6.58 0-12.492 1.516-17.346 5.042-20.895 15.181-11.863 60.106-2.088 93.678 39.687-7.715 73.108-32.76 92.1-66.973-22.006-15.224-50.935-31.747-72.666-31.748zM256 295.58a9 9 0 0 0-9 9 9 9 0 0 0 9 9 9 9 0 0 0 9-9 9 9 0 0 0-9-9z"/>
              </svg>
            </template>
          </ServiceCard>
        </div>

        <div
          ref="card4"
          class="min-w-0 opacity-0 translate-y-8"
          @mouseenter="hoveredCard = 'card4'"
          @mouseleave="hoveredCard = null"
          :style="{ flex: hoveredCard === 'card4' ? '1.5' : hoveredCard && ['card3','card4'].includes(hoveredCard) ? '0.75' : '1', transition: 'flex 0.4s ease' }"
        >
          <ServiceCard
            title="Detailing de Motor"
            description="Detallado de Motor
Eliminación de Sarro"
            video="https://res.cloudinary.com/dpi6oudmk/video/upload/q_auto/f_auto/v1778305691/sc_motor_cut_gooxu7.mp4"
          >
            <template #icon>
              <svg fill="#ffffff" height="52" width="52" viewBox="0 0 383.114 383.114" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff">
                <path d="M144.114,316.654c4.864,1.025,7.976,5.8,6.95,10.663c-0.894,4.237-4.633,7.146-8.798,7.146 c-0.615,0-1.239-0.063-1.865-0.195c-52.492-11.066-93.56-52.135-104.624-104.627c-1.025-4.864,2.087-9.638,6.951-10.663 c4.86-1.024,9.637,2.087,10.663,6.95C62.984,271.446,98.596,307.058,144.114,316.654z M177.525,201.533c0-4.971-4.029-9-9-9h-0.031 c-4.971,0-8.984,4.029-8.984,9s4.044,9,9.015,9S177.525,206.503,177.525,201.533z M383.114,22.071v109.6c0,4.971-4.029,9-9,9 s-9-4.029-9-9v-10.949H225.56l-30.513,52.852c5.318,5.05,9.203,11.599,10.969,18.96h43.302v-42.865c0-4.971,4.029-9,9-9s9,4.029,9,9 v51.598c0.002,0.089,0.004,0.178,0.004,0.268c0,29.557-13.044,56.124-33.679,74.247c-0.21,0.222-0.434,0.436-0.67,0.64 c-8.145,7.018-17.32,12.601-27.13,16.603c-11.401,4.669-23.861,7.267-36.911,7.321c-0.02,0.003-0.038,0-0.056,0 c-0.024,0-0.044,0-0.067,0.001c-0.025,0.001-0.048,0.001-0.071,0c-0.025-0.001-0.051-0.001-0.074,0c-0.025,0-0.052,0-0.076,0 c-0.028,0-0.079-0.007-0.078,0c0,0,0,0,0,0c-17.77,0-34.465-4.718-48.89-12.964c-0.172-0.086-0.344-0.178-0.513-0.275 c-0.179-0.103-0.353-0.212-0.522-0.325c-29.227-17.183-48.887-48.963-48.887-85.247s19.661-68.064,48.888-85.247 c0.169-0.113,0.343-0.223,0.522-0.325c0.169-0.098,0.34-0.189,0.513-0.275c14.427-8.248,31.117-12.964,48.893-12.964 c0.719,0,1.419,0.084,2.089,0.244c0.671-0.16,1.37-0.244,2.089-0.244h47.517c0.109-0.003,0.22-0.003,0.329,0h144.578V51.022H172.69 c-0.717,0-1.415-0.084-2.083-0.242c-0.668,0.158-1.366,0.242-2.083,0.242C85.519,51.022,18,118.541,18,201.533 s67.519,150.511,150.512,150.511c57.937,0,111.379-33.87,136.151-86.288c0.416-0.878,0.954-1.658,1.586-2.329 c8.479-18.72,13.235-39.469,13.32-61.301c-0.002-0.075-0.003-0.149-0.003-0.225v-52.233c0-4.971,4.029-9,9-9s9,4.029,9,9v51.598 c0.002,0.089,0.004,0.178,0.004,0.268c0,92.917-75.594,168.511-168.512,168.511c-0.182,0-0.363,0-0.546,0 C75.594,370.043,0,294.45,0,201.533S75.594,33.022,168.512,33.022c0.719,0,1.419,0.084,2.089,0.244 c0.671-0.16,1.37-0.244,2.089-0.244h192.424V22.071c0-4.971,4.029-9,9-9S383.114,17.1,383.114,22.071z M88.195,192.533h42.81 c1.767-7.362,5.651-13.91,10.971-18.961l-21.397-37.063C102.922,149.559,90.745,169.614,88.195,192.533z M120.577,266.557 l21.398-37.063c-5.319-5.051-9.204-11.599-10.971-18.961h-42.81C90.745,233.455,102.92,253.508,120.577,266.557z M200.871,275.581 l-21.4-37.068c-3.475,1.032-7.153,1.586-10.958,1.586c-3.806,0-7.483-0.554-10.959-1.586l-21.401,37.069 c9.913,4.348,20.86,6.763,32.36,6.763c0.02,0,0.041,0,0.063,0h0.002c0.026,0,0.047,0,0.071,0c0.021,0,0.048,0,0.066,0 c0.023,0,0.044-0.001,0.068,0c0.019-0.002,0.043-0.001,0.063-0.001c0.008,0,0.01,0,0.019,0c10.25-0.045,20.315-2.037,29.685-5.788 C199.331,276.242,200.102,275.917,200.871,275.581z M168.512,222.098c11.339,0,20.564-9.226,20.564-20.565 s-9.225-20.565-20.564-20.565c-11.341,0-20.567,9.226-20.567,20.565S157.171,222.098,168.512,222.098z M195.047,229.493 l21.398,37.063c17.654-13.049,29.83-33.104,32.379-56.022h-42.808C204.25,217.894,200.365,224.443,195.047,229.493z M204.775,120.721H172.69c-0.717,0-1.415-0.084-2.083-0.242c-0.668,0.158-1.366,0.242-2.083,0.242 c-11.505,0-22.456,2.415-32.372,6.765l21.4,37.067c3.476-1.032,7.153-1.586,10.959-1.586c3.805,0,7.483,0.554,10.958,1.586 L204.775,120.721z"/>
              </svg>
            </template>
          </ServiceCard>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ServiceCard from '../ui/ServiceCard.vue'

gsap.registerPlugin(ScrollTrigger)

const header = ref(null)
const card1 = ref(null)
const card2 = ref(null)
const card3 = ref(null)
const card4 = ref(null)
const hoveredCard = ref(null)

onMounted(() => {
  gsap.set(header.value, { y: 30 })
  gsap.set([card1.value, card2.value, card3.value, card4.value], { y: 30 })

  gsap.to(header.value, {
    opacity: 1, y: 0, duration: 0.8,
    scrollTrigger: { trigger: header.value, start: 'top 80%' }
  })

  ;[card1, card2, card3, card4].forEach((card, i) => {
    gsap.to(card.value, {
      opacity: 1, y: 0, duration: 0.6,
      delay: i * 0.15,
      scrollTrigger: { trigger: card.value, start: 'top 85%' }
    })
  })
})
</script>