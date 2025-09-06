<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-emerald-600 via-green-600 to-emerald-700 overflow-hidden">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-20">
        <div class="absolute top-20 left-1/4 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-1000"></div>
        <div class="absolute bottom-20 right-1/4 w-80 h-80 bg-emerald-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
      </div>
      
      <div class="relative container-max section-padding py-20">
        <div class="text-center text-white">
          <div class="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-medium mb-6">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            Galeri Kegiatan
          </div>
          <h1 class="text-5xl lg:text-6xl font-bold mb-6">
            <span class="block">Dokumentasi</span>
            <span class="block bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent">Kegiatan Kami</span>
          </h1>
          <p class="text-xl text-emerald-100 max-w-3xl mx-auto leading-relaxed mb-8">
            Jelajahi momen-momen berharga dari berbagai kegiatan, pelatihan, dan pencapaian yang telah kami lakukan bersama.
          </p>
          
          <!-- Quick Stats -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div class="text-center">
              <div class="text-3xl font-bold text-white mb-2">{{ galleryItems.length }}+</div>
              <div class="text-emerald-100">Foto Kegiatan</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-white mb-2">50+</div>
              <div class="text-emerald-100">Event Terdokumentasi</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-white mb-2">1000+</div>
              <div class="text-emerald-100">Peserta Terlibat</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Filter Section -->
    <section class="section-padding -mt-10">
      <div class="container-max">
        <div class="relative">
          <!-- Card Glow Effect -->
          <div class="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl blur-lg opacity-20"></div>
          
          <!-- Filter Card -->
          <div class="relative bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-emerald-100">
            <div class="text-center mb-6">
              <h2 class="text-2xl font-bold text-gray-900 mb-2">Filter Galeri</h2>
              <p class="text-gray-600">Pilih kategori untuk melihat foto-foto kegiatan tertentu</p>
            </div>
            
            <div class="flex flex-wrap justify-center gap-4">
              <button 
                v-for="category in categories" 
                :key="category"
                @click="selectedCategory = category"
                :class="[
                  'px-6 py-3 rounded-xl font-semibold transition-all duration-300',
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-emerald-300 hover:text-emerald-600'
                ]"
              >
                {{ category }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Gallery Grid -->
    <section class="section-padding">
      <div class="container-max">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">
            <span class="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">{{ filteredGallery.length }}</span> Foto Tersedia
          </h2>
          <p class="text-gray-600">Klik pada foto untuk melihat detail dan deskripsi lengkap</p>
        </div>
        
        <!-- Masonry Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <div 
            v-for="(item, index) in filteredGallery" 
            :key="item.id"
            class="group relative cursor-pointer"
            @click="openModal(item)"
          >
            <!-- Card Glow Effect -->
            <div class="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            
            <!-- Image Card -->
            <div class="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-100">
              <div class="relative overflow-hidden">
                <img 
                  :src="item.image" 
                  :alt="item.title"
                  class="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                >
                <!-- Overlay -->
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div class="absolute bottom-4 left-4 right-4">
                    <h3 class="text-white font-bold text-lg mb-1">{{ item.title }}</h3>
                    <p class="text-emerald-100 text-sm">{{ item.category }}</p>
                  </div>
                  
                  <!-- View Icon -->
                  <div class="absolute top-4 right-4">
                    <div class="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- Card Content -->
              <div class="p-4">
                <h3 class="font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">{{ item.title }}</h3>
                <p class="text-gray-600 text-sm mb-3 line-clamp-2">{{ item.description }}</p>
                <div class="flex items-center justify-between">
                  <span class="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-medium rounded-full">
                    {{ item.category }}
                  </span>
                  <span class="text-gray-500 text-xs">{{ formatDate(item.date) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Empty State -->
        <div v-if="filteredGallery.length === 0" class="text-center py-16">
          <div class="relative">
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="w-32 h-32 bg-gradient-to-r from-emerald-100 to-green-100 rounded-full opacity-50"></div>
            </div>
            <div class="relative">
              <svg class="w-20 h-20 text-emerald-400 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">Tidak ada foto ditemukan</h3>
              <p class="text-gray-600 mb-6 max-w-md mx-auto">Coba pilih kategori lain atau kembali ke semua kategori</p>
              <button @click="selectedCategory = 'Semua'" class="inline-flex items-center px-6 py-3 text-emerald-600 font-semibold border-2 border-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all duration-300">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                </svg>
                Lihat Semua
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Modal -->
    <div v-if="selectedImage" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" @click="closeModal">
      <div class="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl" @click.stop>
        <!-- Close Button -->
        <button 
          @click="closeModal"
          class="absolute top-4 right-4 z-10 w-10 h-10 bg-black/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-black/40 transition-colors"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
        
        <!-- Modal Content -->
        <div class="grid grid-cols-1 lg:grid-cols-2">
          <!-- Image -->
          <div class="relative">
            <img 
              :src="selectedImage.image" 
              :alt="selectedImage.title"
              class="w-full h-96 lg:h-full object-cover"
            >
          </div>
          
          <!-- Content -->
          <div class="p-8">
            <div class="mb-4">
              <span class="px-3 py-1 bg-emerald-100 text-emerald-800 text-sm font-medium rounded-full">
                {{ selectedImage.category }}
              </span>
            </div>
            
            <h2 class="text-3xl font-bold text-gray-900 mb-4">{{ selectedImage.title }}</h2>
            <p class="text-gray-600 mb-6 leading-relaxed">{{ selectedImage.description }}</p>
            
            <div class="space-y-3">
              <div class="flex items-center text-gray-500">
                <svg class="w-5 h-5 mr-3 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0h6m-6 0l-1 12a2 2 0 002 2h6a2 2 0 002-2L16 7m-6 0V3"></path>
                </svg>
                {{ formatDate(selectedImage.date) }}
              </div>
              
              <div class="flex items-center text-gray-500">
                <svg class="w-5 h-5 mr-3 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                {{ selectedImage.location || 'BKK SMK' }}
              </div>
            </div>
            
            <!-- Action Buttons -->
            <div class="flex gap-4 mt-8">
              <button class="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-green-700 transition-all duration-300">
                <svg class="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                </svg>
                Download
              </button>
              <button class="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-emerald-300 hover:text-emerald-600 transition-all duration-300">
                <svg class="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"></path>
                </svg>
                Bagikan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { GalleryItem } from '@/types'

// Reactive data
const selectedCategory = ref('Semua')
const selectedImage = ref<GalleryItem | null>(null)

// Categories
const categories = ['Semua', 'Pelatihan', 'Workshop', 'Job Fair', 'Kunjungan Industri', 'Sertifikasi', 'Kegiatan Sekolah']

// Gallery data
const galleryItems = ref<GalleryItem[]>([
  {
    id: 1,
    title: 'Workshop Digital Marketing',
    description: 'Pelatihan digital marketing untuk siswa kelas XII jurusan Bisnis Daring dan Pemasaran. Materi mencakup SEO, social media marketing, dan content creation.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
    category: 'Workshop',
    date: new Date('2024-01-15'),
    location: 'Lab Komputer 1'
  },
  {
    id: 2,
    title: 'Job Fair 2024',
    description: 'Bursa kerja tahunan yang menghadirkan 50+ perusahaan partner untuk memberikan kesempatan kerja bagi lulusan SMK.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop',
    category: 'Job Fair',
    date: new Date('2024-02-20'),
    location: 'Aula Utama'
  },
  {
    id: 3,
    title: 'Pelatihan Barista',
    description: 'Program pelatihan barista profesional bekerjasama dengan asosiasi kopi Indonesia untuk siswa jurusan Tata Boga.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop',
    category: 'Pelatihan',
    date: new Date('2024-01-10'),
    location: 'Lab Tata Boga'
  },
  {
    id: 4,
    title: 'Kunjungan ke PT. Teknologi Maju',
    description: 'Kunjungan industri ke perusahaan teknologi terkemuka untuk memberikan gambaran dunia kerja kepada siswa jurusan RPL.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
    category: 'Kunjungan Industri',
    date: new Date('2024-03-05'),
    location: 'PT. Teknologi Maju'
  },
  {
    id: 5,
    title: 'Sertifikasi BNSP',
    description: 'Program sertifikasi kompetensi BNSP untuk siswa kelas XII sebagai bekal memasuki dunia kerja.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop',
    category: 'Sertifikasi',
    date: new Date('2024-02-15'),
    location: 'Ruang Ujian'
  },
  {
    id: 6,
    title: 'Seminar Kewirausahaan',
    description: 'Seminar motivasi kewirausahaan dengan menghadirkan pengusaha muda sukses sebagai pembicara.',
    image: 'https://images.unsplash.com/photo-1559223607-b4d0555ae227?w=800&h=600&fit=crop',
    category: 'Kegiatan Sekolah',
    date: new Date('2024-01-25'),
    location: 'Aula Utama'
  },
  {
    id: 7,
    title: 'Workshop Desain Grafis',
    description: 'Pelatihan desain grafis menggunakan software Adobe Creative Suite untuk siswa jurusan Multimedia.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
    category: 'Workshop',
    date: new Date('2024-03-10'),
    location: 'Lab Multimedia'
  },
  {
    id: 8,
    title: 'Pelatihan Public Speaking',
    description: 'Program pelatihan public speaking dan presentasi untuk meningkatkan soft skill siswa.',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&h=600&fit=crop',
    category: 'Pelatihan',
    date: new Date('2024-02-28'),
    location: 'Ruang Serbaguna'
  }
])

// Computed properties
const filteredGallery = computed(() => {
  if (selectedCategory.value === 'Semua') {
    return galleryItems.value
  }
  return galleryItems.value.filter(item => item.category === selectedCategory.value)
})

// Methods
const openModal = (item: GalleryItem) => {
  selectedImage.value = item
}

const closeModal = () => {
  selectedImage.value = null
}

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.animation-delay-1000 {
  animation-delay: 1s;
}

.animation-delay-2000 {
  animation-delay: 2s;
}
</style>