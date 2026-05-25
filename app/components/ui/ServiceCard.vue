<template>
  <div
    ref="cardEl"
    class="relative h-96 rounded-lg overflow-hidden cursor-pointer"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
  >
    <!-- Video fondo -->
    <video ref="videoEl" muted loop playsinline class="absolute inset-0 w-full h-full object-cover" />

    <!-- Overlay oscuro -->
    <div
      class="absolute inset-0 bg-black transition-all duration-400"
      :class="hovered ? 'bg-opacity-70' : 'bg-opacity-50'"
    />

    <!-- Contenido -->
    <div class="relative z-10 h-full flex flex-col items-center justify-center p-8">
      <slot name="icon" />
      <h3 class="text-white font-bold text-xl text-center mt-4">{{ title }}</h3>

      <!-- Descripción + link — no ocupa espacio cuando está oculto -->
      <div
        class="flex flex-col items-center overflow-hidden w-full"
        :style="{
          maxHeight: hovered ? '200px' : '0px',
          opacity: hovered ? 1 : 0,
          marginTop: hovered ? '16px' : '0px',
          transition: 'max-height 0.4s ease, opacity 0.4s ease, margin-top 0.4s ease',
        }"
      >
        <p class="text-white text-sm text-center leading-relaxed whitespace-pre-line">{{ description }}</p>
        <a
          href="#contacto"
          class="mt-4 text-xs font-semibold tracking-widest uppercase text-[#cc2222] border-b border-[#cc2222] pb-0.5 hover:text-white hover:border-white transition-all duration-300"
        >
          Cotiza Ahora →
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  title: String,
  description: String,
  video: String,
})

const cardEl = ref(null)
const videoEl = ref(null)
const hovered = ref(false)

onMounted(() => {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      videoEl.value.src = props.video
      videoEl.value.play().catch(() => {})
      observer.disconnect()
    }
  }, { threshold: 0.1 })

  observer.observe(cardEl.value)
})
</script>
