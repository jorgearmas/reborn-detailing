<template>
  <div class="min-h-screen bg-[#0d0d0d]">
    <AppNavbar :minimal="true" />

    <main class="pt-32 pb-24 px-6">
      <div class="max-w-6xl mx-auto">

        <!-- Header -->
        <div class="text-center mb-16">
          <p class="text-[#cc2222] text-sm font-semibold tracking-[4px] uppercase mb-4">Lo que ofrecemos</p>
          <h1 class="text-4xl md:text-5xl font-bold text-white">Paquetes</h1>
        </div>

        <!-- Grid 3x2 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="(pkg, index) in packages"
            :key="index"
            class="border border-[#2a2a2a] rounded-lg overflow-hidden flex flex-col"
          >
            <!-- Preview -->
            <div class="w-full flex flex-col items-center justify-center gap-4 bg-[#111]" style="height: 320px">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#cc2222" stroke-width="1.5">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
                <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10,9 9,9 8,9"/>
              </svg>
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
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import AppNavbar from '../components/ui/AppNavbar.vue'
import AppFooter from '../components/ui/AppFooter.vue'

const activeIndex = ref(null)

const packages = ref([
  { name: 'Full Interior',          pdf: '/paquetes/Full_Interior.pdf' },
  { name: 'Full Power',             pdf: '/paquetes/Full_Power.pdf' },
  { name: 'Premier Style',          pdf: '/paquetes/Premier_Style.pdf' },
  { name: 'Reborn Detail Plata',    pdf: '/paquetes/Reborn_Detail_Plata.pdf' },
  { name: 'Reborn Detail Oro',      pdf: '/paquetes/Reborn_Detail_Oro.pdf' },
  { name: 'Reborn Detail Diamante', pdf: '/paquetes/Reborn_Detail_Diamante.pdf' },
])

const toggle = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index
}
</script>
