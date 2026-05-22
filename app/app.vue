<template>
  <div>
    <NuxtPage />
  </div>
</template>

<script setup>
useSeoMeta({
  title: 'Reborn Detailing Studio — Detailing en Fraijanes, CAES, Guatemala',
  description: 'Detailing profesional en Fraijanes sobre la Carretera a El Salvador (CAES), Guatemala. Corrección de pintura, protección vehicular, detailing interior y exterior. El mejor car detailing en Guatemala.',
  ogTitle: 'Reborn Detailing Studio — Detailing Guatemala',
  ogDescription: 'Detailing profesional en Fraijanes, CAES, Guatemala. Corrección de pintura, protección vehicular y detailing interior y exterior.',
  ogImage: 'https://reborndt.com/rebornlogo.png',
  ogUrl: 'https://reborndt.com',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Reborn Detailing Studio',
  twitterDescription: 'Studio de detailing profesional en Fraijanes, Guatemala.',
  twitterImage: 'https://reborndt.com/rebornlogo.png',
})

useHead({
  htmlAttrs: { lang: 'es' },
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'AutomotiveBusiness',
        name: 'Reborn Detailing Studio',
        description: 'Studio de detailing profesional en Fraijanes, Guatemala. Corrección de pintura, protección vehicular, detailing interior y exterior.',
        url: 'https://reborndt.com',
        telephone: '+50259487589',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Fraijanes',
          addressRegion: 'Guatemala',
          addressCountry: 'GT',
          streetAddress: 'Carretera a El Salvador (CAES)',
        },
        areaServed: [
          { '@type': 'City', name: 'Fraijanes' },
          { '@type': 'City', name: 'Guatemala' },
          { '@type': 'State', name: 'Carretera a El Salvador' },
        ],
        keywords: 'detailing guatemala, detailing fraijanes, detailing CAES, detailing carretera el salvador, car detailing guatemala, corrección de pintura guatemala, protección vehicular guatemala',
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '08:00',
            closes: '17:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Saturday',
            opens: '08:00',
            closes: '12:00',
          },
        ],
        sameAs: ['https://wa.me/50259487589'],
      }),
    },
  ],
})
</script>

<style>
@import '~/assets/css/main.css';
</style>