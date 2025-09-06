<template>
  <div class="min-h-screen bg-gray-50">
    <div v-if="job" class="container-max section-padding py-8">
      <!-- Back Button -->
      <div class="mb-6">
        <router-link to="/lowongan" class="inline-flex items-center text-primary-600 hover:text-primary-700">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
          Kembali ke Daftar Lowongan
        </router-link>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Content -->
        <div class="lg:col-span-2">
          <!-- Job Header -->
          <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div class="flex items-start space-x-4 mb-6">
              <img :src="job.company.logo" :alt="job.company.name" class="w-20 h-20 rounded-lg object-cover">
              <div class="flex-1">
                <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ job.title }}</h1>
                <p class="text-xl text-gray-600 mb-2">{{ job.company.name }}</p>
                <div class="flex flex-wrap gap-4 text-sm text-gray-600">
                  <div class="flex items-center">
                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    </svg>
                    {{ job.location }}
                  </div>
                  <div class="flex items-center">
                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                    </svg>
                    {{ job.salary }}
                  </div>
                  <span class="px-3 py-1 bg-green-100 text-green-800 rounded-full">
                    {{ job.type }}
                  </span>
                </div>
              </div>
            </div>
            
            <div class="border-t pt-4">
              <div class="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span class="font-medium text-gray-700">Diposting:</span>
                  <span class="text-gray-600 ml-2">{{ formatDate(job.postedAt) }}</span>
                </div>
                <div>
                  <span class="font-medium text-gray-700">Deadline:</span>
                  <span class="text-gray-600 ml-2">{{ formatDate(job.deadline) }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Job Description -->
          <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-4">Deskripsi Pekerjaan</h2>
            <div class="prose max-w-none">
              <p class="text-gray-700 leading-relaxed mb-4">{{ job.description }}</p>
              
              <h3 class="text-lg font-semibold text-gray-900 mb-3">Tanggung Jawab:</h3>
              <ul class="list-disc list-inside space-y-2 text-gray-700 mb-6">
                <li>Mengembangkan dan memelihara aplikasi web menggunakan teknologi modern</li>
                <li>Berkolaborasi dengan tim desain dan backend developer</li>
                <li>Memastikan kualitas kode dan mengikuti best practices</li>
                <li>Melakukan testing dan debugging aplikasi</li>
                <li>Mengoptimalkan performa aplikasi untuk user experience terbaik</li>
              </ul>

              <h3 class="text-lg font-semibold text-gray-900 mb-3">Kualifikasi:</h3>
              <ul class="list-disc list-inside space-y-2 text-gray-700 mb-6">
                <li>Minimal lulusan SMK/D3/S1 jurusan terkait</li>
                <li>Pengalaman minimal 1-2 tahun di bidang yang sama</li>
                <li>Memiliki portofolio yang dapat dipertanggungjawabkan</li>
                <li>Kemampuan komunikasi yang baik</li>
                <li>Mampu bekerja dalam tim dan mandiri</li>
              </ul>

              <h3 class="text-lg font-semibold text-gray-900 mb-3">Benefit:</h3>
              <ul class="list-disc list-inside space-y-2 text-gray-700">
                <li>Gaji kompetitif sesuai pengalaman</li>
                <li>Asuransi kesehatan</li>
                <li>Tunjangan transport dan makan</li>
                <li>Pelatihan dan pengembangan karir</li>
                <li>Lingkungan kerja yang supportif</li>
              </ul>
            </div>
          </div>

          <!-- Requirements -->
          <div class="bg-white rounded-lg shadow-sm p-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-4">Keahlian yang Dibutuhkan</h2>
            <div class="flex flex-wrap gap-3">
              <span v-for="skill in job.requirements" :key="skill" class="px-4 py-2 bg-primary-100 text-primary-800 rounded-lg font-medium">
                {{ skill }}
              </span>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="lg:col-span-1">
          <!-- Apply Card -->
          <div class="bg-white rounded-lg shadow-sm p-6 mb-6 sticky top-6">
            <h3 class="text-xl font-bold text-gray-900 mb-4">Lamar Sekarang</h3>
            <div class="space-y-4 mb-6">
              <div class="text-sm text-gray-600">
                <span class="font-medium">Deadline:</span>
                <span class="block text-lg font-semibold text-red-600">{{ formatDate(job.deadline) }}</span>
              </div>
              <div class="text-sm text-gray-600">
                <span class="font-medium">Sisa waktu:</span>
                <span class="block text-lg font-semibold text-orange-600">{{ getRemainingDays(job.deadline) }} hari</span>
              </div>
            </div>
            
            <button @click="applyJob" class="btn-primary w-full mb-4">
              Lamar Pekerjaan Ini
            </button>
            
            <div class="text-center">
              <button @click="saveJob" class="text-gray-600 hover:text-gray-800 text-sm">
                <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
                </svg>
                Simpan Lowongan
              </button>
            </div>
          </div>

          <!-- Company Info -->
          <div class="bg-white rounded-lg shadow-sm p-6">
            <h3 class="text-xl font-bold text-gray-900 mb-4">Tentang Perusahaan</h3>
            <div class="text-center mb-4">
              <img :src="job.company.logo" :alt="job.company.name" class="w-16 h-16 rounded-lg object-cover mx-auto mb-3">
              <h4 class="font-semibold text-gray-900">{{ job.company.name }}</h4>
            </div>
            
            <p class="text-gray-700 text-sm mb-4">{{ job.company.description }}</p>
            
            <div class="space-y-3 text-sm">
              <div class="flex items-center text-gray-600">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                </svg>
                {{ job.company.address }}
              </div>
              <div class="flex items-center text-gray-600">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                {{ job.company.phone }}
              </div>
              <div class="flex items-center text-gray-600">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                {{ job.company.email }}
              </div>
              <div class="flex items-center text-gray-600">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9"></path>
                </svg>
                <a :href="job.company.website" target="_blank" class="text-primary-600 hover:text-primary-700">
                  Website Perusahaan
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-else class="container-max section-padding py-12 text-center">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
      <p class="text-gray-600">Memuat detail lowongan...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Job } from '@/types'

const route = useRoute()
const router = useRouter()

const job = ref<Job | null>(null)

// Mock job data - in real app, this would come from API
const mockJob: Job = {
  id: '1',
  title: 'Frontend Developer',
  company: {
    id: '1',
    name: 'Tech Innovate',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20tech%20company%20logo%20blue%20minimalist&image_size=square',
    description: 'Tech Innovate adalah perusahaan teknologi terdepan yang fokus pada pengembangan solusi digital inovatif untuk berbagai industri. Kami berkomitmen untuk menciptakan teknologi yang dapat meningkatkan efisiensi dan produktivitas bisnis.',
    website: 'https://techinnovate.com',
    address: 'Jl. Sudirman No. 123, Jakarta Pusat',
    phone: '021-1234567',
    email: 'hr@techinnovate.com'
  },
  description: 'Kami mencari Frontend Developer yang berpengalaman untuk bergabung dengan tim pengembangan kami. Kandidat ideal memiliki passion dalam menciptakan user interface yang menarik dan user experience yang optimal menggunakan teknologi web modern.',
  requirements: ['HTML/CSS', 'JavaScript', 'Vue.js', 'Tailwind CSS', 'Git', 'Responsive Design', 'REST API', 'TypeScript'],
  location: 'Jakarta',
  salary: 'Rp 8.000.000 - 12.000.000',
  type: 'Full-time',
  postedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
  deadline: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000), // 25 days from now
  isActive: true
}

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}

const getRemainingDays = (deadline: Date) => {
  const now = new Date()
  const diffTime = deadline.getTime() - now.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return Math.max(0, diffDays)
}

const applyJob = () => {
  // In real app, this would open application form or redirect to application page
  alert('Fitur lamaran akan segera tersedia!')
}

const saveJob = () => {
  // In real app, this would save job to user's saved jobs
  alert('Lowongan berhasil disimpan!')
}

const loadJob = async () => {
  const jobId = route.params.id as string
  
  // Simulate API call
  setTimeout(() => {
    if (jobId === '1') {
      job.value = mockJob
    } else {
      // Job not found, redirect to jobs page
      router.push('/lowongan')
    }
  }, 1000)
}

onMounted(() => {
  loadJob()
})
</script>

<style scoped>
.prose {
  max-width: none;
}

.prose h3 {
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
}

.prose ul {
  margin-bottom: 1.5rem;
}

.prose li {
  margin-bottom: 0.5rem;
}
</style>