<template>
  <div class="w-full h-full flex items-center justify-center bg-[#1a1a1a]">
    <canvas v-show="ready" ref="canvasEl" class="w-full block" />
    <div v-if="!ready" class="flex flex-col items-center gap-3 text-[#555]">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
        <polyline points="14,2 14,8 20,8"/>
      </svg>
      <span class="text-xs tracking-widest uppercase">Cargando...</span>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ src: String })
const canvasEl = ref(null)
const ready = ref(false)

onMounted(async () => {
  const pdfjsLib = await import('pdfjs-dist')
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`

  const pdf = await pdfjsLib.getDocument(props.src).promise
  const page = await pdf.getPage(1)

  const containerWidth = canvasEl.value.parentElement.clientWidth
  const base = page.getViewport({ scale: 1 })
  const scale = containerWidth / base.width
  const viewport = page.getViewport({ scale })

  canvasEl.value.width = viewport.width
  canvasEl.value.height = viewport.height

  await page.render({ canvasContext: canvasEl.value.getContext('2d'), viewport }).promise
  ready.value = true
})
</script>
