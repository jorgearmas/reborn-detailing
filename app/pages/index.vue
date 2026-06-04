<template>
  <div>
    <!-- Capa de fondo fija que hace crossfade entre secciones -->
    <div ref="bgLayer" class="fixed inset-0 -z-10"></div>
    <AppNavbar />
    <main>
      <HeroSection />
      <ServicesSection />
      <GallerySection />
      <AboutSection />
      <CarLabSection />
      <ContactSection />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import AppNavbar from '../components/ui/AppNavbar.vue'
import AppFooter from '../components/ui/AppFooter.vue'
import HeroSection from '../components/sections/HeroSection.vue'
import ServicesSection from '../components/sections/ServicesSection.vue'
import GallerySection from '../components/sections/GallerySection.vue'
import AboutSection from '../components/sections/AboutSection.vue'
import CarLabSection from '../components/sections/CarLabSection.vue'
import ContactSection from '../components/sections/ContactSection.vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const bgLayer = ref(null)

onMounted(() => {
  // Color de fondo de cada sección, en orden. El Hero (video) arranca en oscuro.
  const heroColor = '#0d0d0d'
  const sections = [
    { id: '#servicios', color: '#ffffff' },
    { id: '#galeria',   color: '#0d0d0d' },
    { id: '#nosotros',  color: '#ffffff' },
    { id: '#carlab',    color: '#0d0d0d' },
    { id: '#contacto',  color: '#f5f5f5' },
  ]

  // Estado inicial de la capa
  bgLayer.value.style.backgroundColor = heroColor

  // Crossfade: al entrar cada sección, interpola el color desde el de la sección anterior
  let prev = heroColor
  sections.forEach(({ id, color }) => {
    gsap.fromTo(bgLayer.value,
      { backgroundColor: prev },
      {
        backgroundColor: color,
        ease: 'none',
        immediateRender: false,
        scrollTrigger: { trigger: id, start: 'top 85%', end: 'top 35%', scrub: true },
      }
    )
    prev = color
  })
})
</script>