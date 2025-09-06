<template>
  <div 
    v-if="isOpen" 
    class="fixed inset-0 z-50 flex items-center justify-center p-4"
    @click="closeModal"
  >
    <!-- Modern gradient background with flickering grid -->
    <div class="absolute inset-0 bg-gradient-to-br from-green-900/95 via-green-800/90 to-emerald-900/95 backdrop-blur-sm">
      <FlickeringGrid 
        class="absolute inset-0 opacity-30"
        :square-size="6"
        :grid-gap="8"
        color="#10b981"
        :max-opacity="0.4"
        :flicker-chance="0.2"
      />
      <!-- Overlay pattern -->
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1),transparent_50%)]" />
    </div>
    
    <div 
      class="relative max-w-5xl max-h-[95vh] bg-white/95 backdrop-blur-xl rounded-2xl overflow-hidden shadow-2xl border border-white/20"
      @click.stop
    >
      <!-- Glass morphism overlay -->
      <div class="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
      
      <!-- Close button -->
      <ShimmerButton
        @click="closeModal"
        class="absolute top-4 right-4 z-10 !w-10 !h-10 !p-0 !rounded-full !bg-red-500/80 hover:!bg-red-600/90 !text-white !border-0"
        shimmer-color="#ffffff"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </ShimmerButton>
      
      <!-- Image container with modern styling -->
      <div class="relative bg-gradient-to-br from-gray-50 to-gray-100">
        <img 
          :src="currentImage?.url" 
          :alt="currentImage?.title" 
          class="w-full h-auto max-h-[70vh] object-contain"
        >
        
        <!-- Image overlay gradient -->
        <div class="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
      </div>
      
      <!-- Image info with modern design -->
      <div class="p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-t border-green-100">
        <TextAnimate 
           :children="currentImage?.title || 'Galeri BKK SMK'"
           animation="slideUp"
           class="text-xl font-bold text-green-800 mb-2"
         />
        <p class="text-green-700 leading-relaxed">
          {{ currentImage?.description || 'Dokumentasi kegiatan dan prestasi siswa BKK SMK dalam berbagai program kerja dan kemitraan industri.' }}
        </p>
      </div>
      
      <!-- Navigation arrows with modern styling -->
      <ShimmerButton
        v-if="images.length > 1"
        @click="previousImage"
        class="absolute left-4 top-1/2 transform -translate-y-1/2 !w-12 !h-12 !p-0 !rounded-full !bg-green-600/80 hover:!bg-green-700/90 !text-white !border-0"
        shimmer-color="#ffffff"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
        </svg>
      </ShimmerButton>
      
      <ShimmerButton
        v-if="images.length > 1"
        @click="nextImage"
        class="absolute right-4 top-1/2 transform -translate-y-1/2 !w-12 !h-12 !p-0 !rounded-full !bg-green-600/80 hover:!bg-green-700/90 !text-white !border-0"
        shimmer-color="#ffffff"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
        </svg>
      </ShimmerButton>
      
      <!-- Image counter with modern design -->
      <div 
        v-if="images.length > 1"
        class="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-green-600/90 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium border border-white/20 shadow-lg"
      >
        {{ currentIndex + 1 }} / {{ images.length }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import FlickeringGrid from '@/components/ui/FlickeringGrid.vue'
import TextAnimate from '@/components/ui/TextAnimate.vue'
import ShimmerButton from '@/components/ui/ShimmerButton.vue'

interface GalleryImage {
  url: string
  title: string
  description?: string
}

interface Props {
  isOpen: boolean
  images: GalleryImage[]
  initialIndex: number
}

interface Emits {
  close: []
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const currentIndex = ref(0)

const currentImage = computed(() => {
  return props.images[currentIndex.value]
})

const closeModal = () => {
  emit('close')
}

const nextImage = () => {
  if (currentIndex.value < props.images.length - 1) {
    currentIndex.value++
  } else {
    currentIndex.value = 0
  }
}

const previousImage = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  } else {
    currentIndex.value = props.images.length - 1
  }
}

// Handle keyboard navigation
const handleKeydown = (event: KeyboardEvent) => {
  if (!props.isOpen) return
  
  switch (event.key) {
    case 'Escape':
      closeModal()
      break
    case 'ArrowLeft':
      previousImage()
      break
    case 'ArrowRight':
      nextImage()
      break
  }
}

// Watch for initial index changes
watch(() => props.initialIndex, (newIndex) => {
  currentIndex.value = newIndex
}, { immediate: true })

// Add/remove keyboard event listener
watch(() => props.isOpen, (isOpen) => {
  if (isOpen) {
    document.addEventListener('keydown', handleKeydown)
    document.body.style.overflow = 'hidden'
  } else {
    document.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = ''
  }
})
</script>