<template>
  <div class="relative min-h-screen">

    <!-- Video fondo global -->
    <video
      autoplay muted loop playsinline
      class="fixed inset-0 w-full h-full object-cover -z-10"
      src="https://res.cloudinary.com/dpi6oudmk/video/upload/q_auto/f_auto/v1779740027/ferrari_polishing_cut_bffmtm.mp4"
    />
    <div class="fixed inset-0 bg-black bg-opacity-70 -z-10" />

    <AppNavbar />

    <main class="pt-32 pb-24 px-6">
      <div class="max-w-6xl mx-auto">

        <!-- Header -->
        <div class="text-center mb-16">
          <p class="text-[#cc2222] text-sm font-semibold tracking-[4px] uppercase mb-4">Lo que ofrecemos</p>
          <h1 class="text-4xl md:text-5xl font-bold text-white">Paquetes</h1>
        </div>

        <!-- Filas flex con hover expand -->
        <div class="flex flex-col gap-6">
          <div v-for="(row, rowIndex) in rows" :key="rowIndex" class="flex flex-col md:flex-row gap-6">
            <div
              v-for="pkg in row"
              :key="pkg.name"
              @mouseenter="hoveredPkg = pkg.name"
              @mouseleave="hoveredPkg = null"
              :style="{
                flex: hoveredPkg === pkg.name ? '1.5' : hoveredPkg && row.some(p => p.name === hoveredPkg) ? '0.75' : '1',
                transition: 'flex 0.4s ease'
              }"
              class="min-w-0 border border-[#2a2a2a] rounded-lg overflow-hidden flex flex-col"
            >
              <!-- Preview -->
              <div class="w-full flex flex-col items-center justify-center gap-6 bg-[#111] bg-opacity-50" style="height: 320px">
                <div class="flex items-center justify-center gap-4">
                  <span v-for="(icon, i) in pkg.icons" :key="i" v-html="icon" />
                </div>
                <p class="text-white font-bold text-lg tracking-widest uppercase text-center px-4">{{ pkg.name }}</p>
              </div>

              <!-- Footer de la card -->
              <div class="flex items-center justify-between px-5 py-4 bg-[#1a1a1a] border-t border-[#2a2a2a]">
                <span class="text-white font-semibold text-sm tracking-wide">{{ pkg.name }}</span>
                <a
                  :href="pkg.pdf"
                  target="_blank"
                  class="text-[#cc2222] text-xs font-semibold tracking-widest uppercase border-b border-[#cc2222] pb-0.5 hover:text-white hover:border-white transition-all duration-300"
                >
                  Ver PDF →
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import AppNavbar from '../components/ui/AppNavbar.vue'
import AppFooter from '../components/ui/AppFooter.vue'

const seat = `<svg fill="#cc2222" width="44" height="44" viewBox="0 0 240.235 240.235" xmlns="http://www.w3.org/2000/svg">
  <path d="M211.744,6.089C208.081,2.163,203.03,0,197.52,0h-15.143c-11.16,0-21.811,8.942-23.74,19.934l-0.955,5.436
    c-0.96,5.47,0.332,10.651,3.639,14.589c3.307,3.938,8.186,6.106,13.74,6.106h19.561c2.714,0,5.339-0.542,7.778-1.504l-2.079,17.761
    c-2.001-0.841-4.198-1.289-6.507-1.289h-22.318c-9.561,0-18.952,7.609-20.936,16.961l-19.732,93.027l-93.099-6.69
    c-5.031-0.36-9.231,1.345-11.835,4.693c-2.439,3.136-3.152,7.343-2.009,11.847l10.824,42.618
    c2.345,9.233,12.004,16.746,21.53,16.746h78.049h1.191h39.729c9.653,0,18.336-7.811,19.354-17.411l15.272-143.981
    c0.087-0.823,0.097-1.634,0.069-2.437l5.227-44.648c0.738-1.923,1.207-3.967,1.354-6.087l0.346-4.97
    C217.214,15.205,215.407,10.016,211.744,6.089z"/>
</svg>`

const car = `<svg fill="#cc2222" width="96" height="72" viewBox="0 0 491.73 491.729" xmlns="http://www.w3.org/2000/svg">
  <g><g>
    <path d="M491.124,237.877c-0.292-8.502-7.898-20.468-10.395-24.165c1.747-2.747,2.561-4.837,1.679-6.508
        c-0.945-1.775-3.122-1.775-3.835-1.775c-1.311,0-2.981,0.238-4.921,0.511c-4.484,0.644-11.108,1.311-16.522,0.307
        c-11.101-2.04-26.301-3.212-41.71-3.212c-3.979,0-7.722,0.088-11.064,0.236c-12.579,0.525-35.133-5.526-64.106-13.369
        l-10.856-2.929c-14.419-3.875-25.543-5.839-33.057-5.839c-3.972,0-6.2,0.557-7.435,1.146c-0.846-0.252-1.658-0.378-2.424-0.378
        c-4.08,0-5.947,3.392-6.652,6.313c-2.172-0.158-3.651,1.08-4.572,2.268c-3.463-0.244-4.998,2.048-5.134,2.3l-0.269,0.457v19.791
        c-7.018,1.748-44.819,3.985-73.51,5.32c0.847-0.823,1.545-1.747,2.07-2.779c1.641-3.169,1.264-6.458,0.755-8.459l31.643-13.908
        l0.23-0.946c0.046-0.207,1.162-5.033-1.743-8.716c-2.01-2.548-5.314-3.845-9.822-3.845c-1.294,0-2.741,0.106-4.366,0.345
        c-16.336,2.404-81.908,32.959-88.009,35.814C49.543,218.918,1.176,259.074,0.689,259.479L0,260.072v22.185l0.411,0.521
        c9.49,12.351,45.104,17.816,77.937,19.091c-0.517-0.677-1.05-1.334-1.531-2.048c-0.441-0.645-0.816-1.326-1.218-1.991
        c-4.04-6.696-6.412-14.491-6.412-22.862c0-24.481,19.917-44.4,44.402-44.4c24.483,0,44.4,19.919,44.4,44.4
        c0,6.645-1.507,12.916-4.128,18.582c-0.314,0.674-0.629,1.358-0.974,2.008c-0.361,0.689-0.764,1.351-1.162,2.016
        c33.552-1.578,99.989-1.839,160.359-2.067c21.696-0.093,42.899-0.169,62.087-0.309c-0.345-0.634-0.625-1.303-0.942-1.952
        c-0.312-0.652-0.656-1.29-0.941-1.955c-2.444-5.69-3.811-11.962-3.811-18.522c0-25.974,21.135-47.107,47.104-47.107
        c25.972,0,47.103,21.133,47.103,47.107c0,5.021-0.806,9.858-2.272,14.395c-0.26,0.813-0.572,1.611-0.881,2.408
        c-0.297,0.766-0.598,1.535-0.926,2.284c10.086-2.376,18.001-6.684,23.52-12.991c11.16-12.76,9.834-29.95,9.201-38.228
        C491.224,239.564,491.156,238.612,491.124,237.877z"/>
    <path d="M113.57,311.544c11.331,0,21.324-5.258,28.028-13.35c0.579-0.697,1.2-1.354,1.726-2.092
        c0.471-0.657,0.874-1.351,1.294-2.039c3.425-5.566,5.506-12.066,5.506-19.072c0-20.193-16.368-36.551-36.554-36.551
        c-20.189,0-36.55,16.371-36.55,36.551c0,8.861,3.28,16.872,8.524,23.195c0.541,0.661,1.036,1.367,1.627,1.972
        c0.681,0.714,1.437,1.358,2.172,2.016C95.807,307.933,104.235,311.544,113.57,311.544z"/>
    <path d="M382.186,293.197c0.396,0.653,0.75,1.327,1.179,1.956c7.085,10.179,18.843,16.879,32.199,16.879
        c14.058,0,26.289-7.441,33.218-18.542c0.437-0.697,0.789-1.451,1.174-2.181c0.405-0.733,0.842-1.431,1.194-2.199
        c2.3-4.981,3.667-10.488,3.667-16.327c0-21.68-17.589-39.256-39.253-39.256c-21.681,0-39.253,17.577-39.253,39.256
        c0,6.709,1.84,12.933,4.809,18.459C381.481,291.903,381.801,292.568,382.186,293.197z"/>
  </g></g>
</svg>`

const star = `<svg width="42" height="42" viewBox="0 0 24 24" fill="#cc2222" stroke="#cc2222" stroke-width="0.5">
  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
</svg>`

const diamond = `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#cc2222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 3 L18 3 L22 9 L12 22 L2 9 Z"/>
  <path d="M2 9 L22 9"/>
  <path d="M6 3 L9.5 9 L12 22"/>
  <path d="M18 3 L14.5 9 L12 22"/>
</svg>`

const sparkle = `<svg width="46" height="46" viewBox="0 0 24 24" fill="#cc2222">
  <polygon points="12,1 14.5,9.5 23,12 14.5,14.5 12,23 9.5,14.5 1,12 9.5,9.5"/>
</svg>`

const droplet = `<svg width="44" height="44" viewBox="0 0 24 24" fill="#cc2222">
  <path d="M12 2 C12 2 5 10.5 5 15 a7 7 0 0 0 14 0 C19 10.5 12 2 12 2 Z"/>
</svg>`

const packages = ref([
  { name: 'Interior Restore',       pdf: '/paquetes/INTERIOR%20RESTORE.pdf',     icons: [seat] },
  { name: 'Signature Shine',        pdf: '/paquetes/SIGNATURE%20SHINE.pdf',      icons: [sparkle] },
  { name: 'Ceramic Style',          pdf: '/paquetes/CERAMIC%20ELITE.pdf',        icons: [droplet] },
  { name: 'Plata Shield',           pdf: '/paquetes/Reborn_Detail_Plata.pdf',    icons: [star] },
  { name: 'Gold Reserve',           pdf: '/paquetes/Reborn_Detail_Oro.pdf',      icons: [star, star] },
  { name: 'Diamond Edition',        pdf: '/paquetes/Reborn_Detail_Diamante.pdf', icons: [diamond] },
])

const hoveredPkg = ref(null)

const rows = computed(() => [
  packages.value.slice(0, 3),
  packages.value.slice(3, 6),
])
</script>
