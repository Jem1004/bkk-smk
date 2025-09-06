<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50">
    <!-- Hero Section with Modern Green Design -->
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
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6"></path>
            </svg>
            Peluang Karir Terbaik
          </div>
          <h1 class="text-5xl lg:text-6xl font-bold mb-6">
            <span class="block">Temukan</span>
            <span class="block bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent">Karir Impianmu</span>
          </h1>
          <p class="text-xl text-emerald-100 max-w-3xl mx-auto leading-relaxed mb-8">
            Jelajahi ribuan peluang karir dari perusahaan-perusahaan terpercaya yang siap menyambut talenta terbaik seperti Anda.
          </p>
          
          <!-- Quick Stats -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div class="text-center">
              <div class="text-3xl font-bold text-white mb-2">500+</div>
              <div class="text-emerald-100">Lowongan Aktif</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-white mb-2">200+</div>
              <div class="text-emerald-100">Perusahaan Partner</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-white mb-2">95%</div>
              <div class="text-emerald-100">Tingkat Penempatan</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Advanced Filters Section -->
    <section class="section-padding -mt-10">
      <div class="container-max">
        <div class="relative">
          <!-- Card Glow Effect -->
          <div class="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl blur-lg opacity-20"></div>
          
          <!-- Filter Card -->
          <div class="relative bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-emerald-100">
            <div class="text-center mb-6">
              <h2 class="text-2xl font-bold text-gray-900 mb-2">Cari Peluang Karir</h2>
              <p class="text-gray-600">Gunakan filter di bawah untuk menemukan pekerjaan yang sesuai</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div class="space-y-2">
                <label class="block text-sm font-semibold text-gray-700">Kata Kunci</label>
                <div class="relative">
                  <input 
                    type="text" 
                    v-model="filters.keyword"
                    placeholder="Cari pekerjaan..."
                    class="w-full px-4 py-3 pl-10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300 bg-white/80"
                  >
                  <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
              </div>
              
              <div class="space-y-2">
                <label class="block text-sm font-semibold text-gray-700">Lokasi</label>
                <select 
                  v-model="filters.location"
                  class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300 bg-white/80"
                >
                  <option value="">Semua Lokasi</option>
                  <option value="Jakarta">Jakarta</option>
                  <option value="Bandung">Bandung</option>
                  <option value="Surabaya">Surabaya</option>
                </select>
              </div>
              
              <div class="space-y-2">
                <label class="block text-sm font-semibold text-gray-700">Tipe Pekerjaan</label>
                <select 
                  v-model="filters.type"
                  class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300 bg-white/80"
                >
                  <option value="">Semua Tipe</option>
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="internship">Magang</option>
                </select>
              </div>
              
              <div class="flex items-end">
                <button @click="applyFilters" class="group relative w-full px-6 py-3 text-white font-semibold bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl hover:from-emerald-600 hover:to-green-700 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <span class="relative z-10 flex items-center justify-center">
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                    Cari Sekarang
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Job Listings with Modern Design -->
        <div class="mt-12">
          <div class="text-center mb-8">
            <h2 class="text-3xl font-bold text-gray-900 mb-2">
              <span class="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">{{ filteredJobs.length }}</span> Lowongan Tersedia
            </h2>
            <p class="text-gray-600">Pilih peluang karir yang sesuai dengan minat dan keahlian Anda</p>
          </div>
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div v-for="job in filteredJobs" :key="job.id" class="group relative">
              <!-- Card Glow Effect -->
              <div class="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              
              <!-- Job Card -->
              <div class="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-100 h-full flex flex-col">
                <!-- Header -->
                <div class="flex items-start justify-between mb-4">
                  <div class="flex items-center space-x-4 flex-1">
                    <div class="relative">
                      <img :src="job.company.logo" :alt="job.company.name" class="w-16 h-16 rounded-xl object-cover shadow-md">
                      <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                        <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                        </svg>
                      </div>
                    </div>
                    <div class="flex-1">
                      <h3 class="text-xl font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors">{{ job.title }}</h3>
                      <p class="text-gray-700 font-medium">{{ job.company.name }}</p>
                    </div>
                  </div>
                  <span class="px-3 py-1 bg-emerald-100 text-emerald-800 text-sm font-medium rounded-full whitespace-nowrap ml-2">
                    {{ job.type === 'full-time' ? 'Full-time' : job.type === 'part-time' ? 'Part-time' : 'Magang' }}
                  </span>
                </div>
                
                <!-- Description -->
                <p class="text-gray-600 mb-4 line-clamp-2 flex-1">{{ job.description }}</p>
                
                <!-- Job Details -->
                <div class="space-y-3 mb-4">
                  <div class="flex items-center text-gray-500 text-sm">
                    <svg class="w-4 h-4 mr-3 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    {{ job.location }}
                  </div>
                  <div class="flex items-center text-emerald-600 text-sm font-semibold">
                    <svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                    </svg>
                    {{ job.salary }}
                  </div>
                  <div class="flex items-center text-gray-500 text-sm">
                    <svg class="w-4 h-4 mr-3 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    Deadline: {{ formatDate(job.deadline) }}
                  </div>
                </div>
                
                <!-- Skills -->
                <div class="flex flex-wrap gap-2 mb-6">
                  <span v-for="skill in job.requirements.slice(0, 3)" :key="skill" 
                        class="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg font-medium hover:bg-emerald-50 hover:text-emerald-700 transition-colors">
                    {{ skill }}
                  </span>
                  <span v-if="job.requirements.length > 3" class="px-3 py-1 bg-gray-100 text-gray-500 text-sm rounded-lg">
                    +{{ job.requirements.length - 3 }} lainnya
                  </span>
                </div>
                
                <!-- CTA Button -->
                <router-link :to="`/lowongan/${job.id}`" 
                           class="group/btn relative inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white transition-all duration-300 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl hover:from-emerald-600 hover:to-green-700 hover:scale-105 hover:shadow-lg w-full text-center">
                  <span class="relative z-10">Lihat Detail & Lamar</span>
                  <svg class="w-4 h-4 ml-2 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                  </svg>
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <!-- Enhanced Empty State -->
        <div v-if="filteredJobs.length === 0" class="text-center py-16">
          <div class="relative">
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="w-32 h-32 bg-gradient-to-r from-emerald-100 to-green-100 rounded-full opacity-50"></div>
            </div>
            <div class="relative">
              <svg class="w-20 h-20 text-emerald-400 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">Tidak ada lowongan ditemukan</h3>
              <p class="text-gray-600 mb-6 max-w-md mx-auto">Coba ubah filter pencarian Anda atau jelajahi kategori lainnya</p>
              <button @click="clearFilters" class="inline-flex items-center px-6 py-3 text-emerald-600 font-semibold border-2 border-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all duration-300">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                </svg>
                Reset Filter
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { Job } from '@/types'

// Filters
const filters = ref({
  keyword: '',
  location: '',
  type: ''
})

// Jobs data
const jobs = ref<Job[]>([
  {
    id: '1',
    title: 'Frontend Developer',
    company: {
      id: '1',
      name: 'Tech Innovate',
      logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20tech%20company%20logo%20blue%20minimalist&image_size=square',
      description: 'Leading technology company',
      website: 'https://techinnovate.com',
      address: 'Jakarta',
      phone: '021-1234567',
      email: 'hr@techinnovate.com'
    },
    description: 'Mencari frontend developer untuk mengembangkan aplikasi web modern menggunakan Vue.js dan teknologi terkini.',
    requirements: ['HTML/CSS', 'JavaScript', 'Vue.js', 'Tailwind CSS', 'Git'],
    location: 'Jakarta',
    salary: 'Rp 8.000.000 - 12.000.000',
    type: 'full-time',
    postedAt: new Date(),
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    isActive: true
  },
  {
    id: '2',
    title: 'Digital Marketing Specialist',
    company: {
      id: '2',
      name: 'Creative Agency',
      logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=creative%20agency%20logo%20orange%20modern&image_size=square',
      description: 'Creative digital agency',
      website: 'https://creativeagency.com',
      address: 'Bandung',
      phone: '022-1234567',
      email: 'hr@creativeagency.com'
    },
    description: 'Mengelola strategi pemasaran digital untuk berbagai klien, termasuk social media management dan campaign optimization.',
    requirements: ['Social Media Marketing', 'Google Ads', 'Content Creation', 'Analytics', 'Canva'],
    location: 'Bandung',
    salary: 'Rp 6.000.000 - 9.000.000',
    type: 'full-time',
    postedAt: new Date(),
    deadline: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
    isActive: true
  },
  {
    id: '3',
    title: 'Graphic Designer',
    company: {
      id: '3',
      name: 'Design Studio',
      logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=design%20studio%20logo%20purple%20creative&image_size=square',
      description: 'Professional design studio',
      website: 'https://designstudio.com',
      address: 'Surabaya',
      phone: '031-1234567',
      email: 'hr@designstudio.com'
    },
    description: 'Membuat desain visual untuk berbagai media promosi, branding, dan komunikasi visual klien.',
    requirements: ['Adobe Photoshop', 'Illustrator', 'InDesign', 'Figma', 'Typography'],
    location: 'Surabaya',
    salary: 'Rp 5.000.000 - 8.000.000',
    type: 'full-time',
    postedAt: new Date(),
    deadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
    isActive: true
  },
  {
    id: '4',
    title: 'Backend Developer Intern',
    company: {
      id: '4',
      name: 'StartupTech',
      logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=startup%20tech%20logo%20green%20modern&image_size=square',
      description: 'Fast-growing startup',
      website: 'https://startuptech.com',
      address: 'Jakarta',
      phone: '021-9876543',
      email: 'hr@startuptech.com'
    },
    description: 'Program magang untuk backend developer dengan mentoring intensif dan proyek nyata.',
    requirements: ['Node.js', 'Express.js', 'MongoDB', 'REST API', 'Git'],
    location: 'Jakarta',
    salary: 'Rp 3.000.000 - 4.000.000',
    type: 'internship',
    postedAt: new Date(),
    deadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
    isActive: true
  }
])

// Computed filtered jobs
const filteredJobs = computed(() => {
  return jobs.value.filter(job => {
    const matchesKeyword = !filters.value.keyword || 
      job.title.toLowerCase().includes(filters.value.keyword.toLowerCase()) ||
      job.company.name.toLowerCase().includes(filters.value.keyword.toLowerCase())
    
    const matchesLocation = !filters.value.location || job.location === filters.value.location
    const matchesType = !filters.value.type || job.type === filters.value.type
    
    return matchesKeyword && matchesLocation && matchesType && job.isActive
  })
})

// Methods
const applyFilters = () => {
  // Filters are applied automatically through computed property
  console.log('Filters applied:', filters.value)
}

const clearFilters = () => {
  filters.value = {
    keyword: '',
    location: '',
    type: ''
  }
}

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}

onMounted(() => {
  console.log('Jobs page loaded')
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>