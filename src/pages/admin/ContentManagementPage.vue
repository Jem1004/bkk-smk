<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div class="flex items-center">
            <router-link to="/admin/dashboard" class="mr-4">
              <ArrowLeftIcon class="h-6 w-6 text-gray-400 hover:text-gray-600" />
            </router-link>
            <h1 class="text-2xl font-bold text-gray-900">Kelola Konten</h1>
          </div>
          <div class="flex items-center space-x-4">
            <button @click="showAddModal = true" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center">
              <PlusIcon class="h-4 w-4 mr-2" />
              Tambah Konten
            </button>
          </div>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Content Type Tabs -->
      <div class="border-b border-gray-200 mb-8">
        <nav class="-mb-px flex space-x-8">
          <button
            v-for="tab in contentTabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
              'whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center'
            ]"
          >
            <component :is="tab.icon" class="h-5 w-5 mr-2" />
            {{ tab.name }}
            <span class="ml-2 bg-gray-100 text-gray-900 py-0.5 px-2.5 rounded-full text-xs font-medium">
              {{ getContentCount(tab.id) }}
            </span>
          </button>
        </nav>
      </div>

      <!-- News Content -->
      <div v-if="activeTab === 'news'" class="space-y-6">
        <div class="bg-white shadow rounded-lg">
          <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-lg font-medium text-gray-900">Berita & Pengumuman</h3>
          </div>
          <div class="p-6">
            <div class="space-y-4">
              <div v-for="news in newsContent" :key="news.id" class="flex items-start justify-between p-4 border border-gray-200 rounded-lg">
                <div class="flex items-start space-x-4">
                  <img :src="news.image" :alt="news.title" class="h-16 w-16 rounded-lg object-cover" />
                  <div class="flex-1">
                    <h4 class="text-lg font-medium text-gray-900">{{ news.title }}</h4>
                    <p class="text-sm text-gray-500 mt-1">{{ news.excerpt }}</p>
                    <div class="flex items-center mt-2 text-sm text-gray-500">
                      <CalendarIcon class="h-4 w-4 mr-1" />
                      {{ formatDate(news.publishDate) }}
                      <span class="mx-2">•</span>
                      <EyeIcon class="h-4 w-4 mr-1" />
                      {{ news.views }} views
                    </div>
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <span :class="getStatusClass(news.status)" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                    {{ getStatusText(news.status) }}
                  </span>
                  <div class="relative">
                    <button @click="toggleDropdown('news', news.id)" class="text-gray-400 hover:text-gray-600">
                      <MoreVerticalIcon class="h-5 w-5" />
                    </button>
                    <div v-if="activeDropdown === `news-${news.id}`" class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border">
                      <div class="py-1">
                        <button @click="editContent('news', news)" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                          <EditIcon class="h-4 w-4 inline mr-2" />
                          Edit
                        </button>
                        <button @click="toggleStatus('news', news)" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                          <ToggleLeftIcon class="h-4 w-4 inline mr-2" />
                          {{ news.status === 'published' ? 'Draft' : 'Publish' }}
                        </button>
                        <button @click="deleteContent('news', news)" class="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left">
                          <TrashIcon class="h-4 w-4 inline mr-2" />
                          Hapus
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Gallery Content -->
      <div v-if="activeTab === 'gallery'" class="space-y-6">
        <div class="bg-white shadow rounded-lg">
          <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-lg font-medium text-gray-900">Galeri Foto</h3>
          </div>
          <div class="p-6">
            <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <div v-for="photo in galleryContent" :key="photo.id" class="relative group">
                <img :src="photo.image" :alt="photo.title" class="h-48 w-full rounded-lg object-cover" />
                <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity rounded-lg flex items-center justify-center">
                  <div class="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
                    <button @click="editContent('gallery', photo)" class="p-2 bg-white rounded-full text-gray-600 hover:text-blue-600">
                      <EditIcon class="h-4 w-4" />
                    </button>
                    <button @click="deleteContent('gallery', photo)" class="p-2 bg-white rounded-full text-gray-600 hover:text-red-600">
                      <TrashIcon class="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div class="mt-2">
                  <p class="text-sm font-medium text-gray-900">{{ photo.title }}</p>
                  <p class="text-xs text-gray-500">{{ formatDate(photo.uploadDate) }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Testimonials Content -->
      <div v-if="activeTab === 'testimonials'" class="space-y-6">
        <div class="bg-white shadow rounded-lg">
          <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-lg font-medium text-gray-900">Testimoni Alumni</h3>
          </div>
          <div class="p-6">
            <div class="space-y-4">
              <div v-for="testimonial in testimonialsContent" :key="testimonial.id" class="flex items-start justify-between p-4 border border-gray-200 rounded-lg">
                <div class="flex items-start space-x-4">
                  <img :src="testimonial.photo" :alt="testimonial.name" class="h-12 w-12 rounded-full object-cover" />
                  <div class="flex-1">
                    <h4 class="text-lg font-medium text-gray-900">{{ testimonial.name }}</h4>
                    <p class="text-sm text-gray-500">{{ testimonial.position }} - {{ testimonial.company }}</p>
                    <p class="text-sm text-gray-700 mt-2">{{ testimonial.message }}</p>
                    <div class="flex items-center mt-2">
                      <div class="flex items-center">
                        <StarIcon v-for="i in 5" :key="i" :class="i <= testimonial.rating ? 'text-yellow-400' : 'text-gray-300'" class="h-4 w-4" />
                      </div>
                      <span class="ml-2 text-sm text-gray-500">{{ formatDate(testimonial.date) }}</span>
                    </div>
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <span :class="getStatusClass(testimonial.status)" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                    {{ getStatusText(testimonial.status) }}
                  </span>
                  <div class="relative">
                    <button @click="toggleDropdown('testimonials', testimonial.id)" class="text-gray-400 hover:text-gray-600">
                      <MoreVerticalIcon class="h-5 w-5" />
                    </button>
                    <div v-if="activeDropdown === `testimonials-${testimonial.id}`" class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border">
                      <div class="py-1">
                        <button @click="editContent('testimonials', testimonial)" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                          <EditIcon class="h-4 w-4 inline mr-2" />
                          Edit
                        </button>
                        <button @click="toggleStatus('testimonials', testimonial)" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                          <ToggleLeftIcon class="h-4 w-4 inline mr-2" />
                          {{ testimonial.status === 'published' ? 'Draft' : 'Publish' }}
                        </button>
                        <button @click="deleteContent('testimonials', testimonial)" class="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left">
                          <TrashIcon class="h-4 w-4 inline mr-2" />
                          Hapus
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Partners Content -->
      <div v-if="activeTab === 'partners'" class="space-y-6">
        <div class="bg-white shadow rounded-lg">
          <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-lg font-medium text-gray-900">Mitra Kerja</h3>
          </div>
          <div class="p-6">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div v-for="partner in partnersContent" :key="partner.id" class="border border-gray-200 rounded-lg p-4">
                <div class="flex items-center justify-between mb-4">
                  <img :src="partner.logo" :alt="partner.name" class="h-12 w-auto" />
                  <div class="relative">
                    <button @click="toggleDropdown('partners', partner.id)" class="text-gray-400 hover:text-gray-600">
                      <MoreVerticalIcon class="h-5 w-5" />
                    </button>
                    <div v-if="activeDropdown === `partners-${partner.id}`" class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border">
                      <div class="py-1">
                        <button @click="editContent('partners', partner)" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                          <EditIcon class="h-4 w-4 inline mr-2" />
                          Edit
                        </button>
                        <button @click="deleteContent('partners', partner)" class="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left">
                          <TrashIcon class="h-4 w-4 inline mr-2" />
                          Hapus
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <h4 class="text-lg font-medium text-gray-900">{{ partner.name }}</h4>
                <p class="text-sm text-gray-500 mt-1">{{ partner.category }}</p>
                <p class="text-sm text-gray-700 mt-2">{{ partner.description }}</p>
                <div class="mt-4 flex items-center justify-between">
                  <span class="text-sm text-gray-500">{{ formatDate(partner.addedDate) }}</span>
                  <a v-if="partner.website" :href="partner.website" target="_blank" class="text-blue-600 hover:text-blue-500 text-sm">
                    Kunjungi Website
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add/Edit Content Modal -->
    <div v-if="showAddModal || editingContent" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">
            {{ editingContent ? 'Edit Konten' : 'Tambah Konten' }}
          </h3>
          <form @submit.prevent="saveContent">
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Tipe Konten</label>
                <select
                  v-model="contentForm.type"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Pilih Tipe</option>
                  <option value="news">Berita</option>
                  <option value="gallery">Galeri</option>
                  <option value="testimonials">Testimoni</option>
                  <option value="partners">Mitra</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Judul</label>
                <input
                  v-model="contentForm.title"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div v-if="contentForm.type === 'news'">
                <label class="block text-sm font-medium text-gray-700 mb-1">Ringkasan</label>
                <textarea
                  v-model="contentForm.excerpt"
                  rows="3"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>
              <div v-if="contentForm.type === 'testimonials'">
                <label class="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
                <textarea
                  v-model="contentForm.message"
                  rows="3"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>
              <div v-if="contentForm.type === 'partners'">
                <label class="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
                <textarea
                  v-model="contentForm.description"
                  rows="3"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>
            </div>
            <div class="flex justify-end space-x-3 mt-6">
              <button
                type="button"
                @click="closeModal"
                class="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                type="submit"
                class="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
              >
                {{ editingContent ? 'Update' : 'Simpan' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  ArrowLeftIcon,
  PlusIcon,
  MoreVerticalIcon,
  EditIcon,
  TrashIcon,
  CalendarIcon,
  EyeIcon,
  ToggleLeftIcon,
  StarIcon,
  NewspaperIcon,
  CameraIcon,
  MessageSquareIcon,
  BuildingIcon
} from 'lucide-vue-next'

const activeTab = ref('news')
const activeDropdown = ref<string | null>(null)
const showAddModal = ref(false)
const editingContent = ref<any>(null)

const contentTabs = ref([
  { id: 'news', name: 'Berita', icon: NewspaperIcon },
  { id: 'gallery', name: 'Galeri', icon: CameraIcon },
  { id: 'testimonials', name: 'Testimoni', icon: MessageSquareIcon },
  { id: 'partners', name: 'Mitra', icon: BuildingIcon }
])

const contentForm = ref({
  type: '',
  title: '',
  excerpt: '',
  message: '',
  description: ''
})

const newsContent = ref([
  {
    id: '1',
    title: 'Pembukaan Pendaftaran Magang 2024',
    excerpt: 'Kesempatan magang di berbagai perusahaan teknologi terkemuka untuk mahasiswa semester 6.',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20office%20internship%20program%20announcement&image_size=landscape_4_3',
    publishDate: '2024-01-15',
    views: 1250,
    status: 'published'
  },
  {
    id: '2',
    title: 'Job Fair BKK 2024',
    excerpt: 'Acara job fair tahunan dengan 50+ perusahaan yang siap merekrut lulusan terbaik.',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=job%20fair%20career%20event%20university&image_size=landscape_4_3',
    publishDate: '2024-01-10',
    views: 2100,
    status: 'published'
  }
])

const galleryContent = ref([
  {
    id: '1',
    title: 'Job Fair 2024',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=university%20job%20fair%20event%20students%20booths&image_size=square',
    uploadDate: '2024-01-15'
  },
  {
    id: '2',
    title: 'Workshop CV Writing',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=workshop%20training%20students%20learning%20classroom&image_size=square',
    uploadDate: '2024-01-12'
  },
  {
    id: '3',
    title: 'Alumni Gathering',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=alumni%20gathering%20university%20reunion%20professional&image_size=square',
    uploadDate: '2024-01-08'
  }
])

const testimonialsContent = ref([
  {
    id: '1',
    name: 'Ahmad Rizki',
    position: 'Software Engineer',
    company: 'Google Indonesia',
    message: 'BKK sangat membantu saya dalam menemukan pekerjaan impian. Pelayanan yang profesional dan bimbingan karir yang sangat bermanfaat.',
    photo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20man%20software%20engineer%20confident&image_size=square',
    rating: 5,
    date: '2024-01-10',
    status: 'published'
  },
  {
    id: '2',
    name: 'Sari Dewi',
    position: 'Product Manager',
    company: 'Tokopedia',
    message: 'Program persiapan karir di BKK benar-benar mempersiapkan saya untuk dunia kerja. Terima kasih atas semua dukungannya!',
    photo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20woman%20product%20manager%20confident&image_size=square',
    rating: 5,
    date: '2024-01-08',
    status: 'published'
  }
])

const partnersContent = ref([
  {
    id: '1',
    name: 'PT. Teknologi Maju',
    category: 'Teknologi Informasi',
    description: 'Perusahaan teknologi yang fokus pada pengembangan aplikasi mobile dan web.',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20tech%20company%20logo%20blue%20minimalist&image_size=square',
    website: 'https://teknologimaju.com',
    addedDate: '2024-01-01'
  },
  {
    id: '2',
    name: 'CV. Digital Solusi',
    category: 'Software Development',
    description: 'Penyedia solusi digital untuk berbagai industri dengan teknologi terdepan.',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=digital%20solutions%20company%20logo%20green%20modern&image_size=square',
    website: 'https://digitalsolusi.com',
    addedDate: '2023-12-15'
  }
])

const getContentCount = (type: string): number => {
  switch (type) {
    case 'news': return newsContent.value.length
    case 'gallery': return galleryContent.value.length
    case 'testimonials': return testimonialsContent.value.length
    case 'partners': return partnersContent.value.length
    default: return 0
  }
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const getStatusClass = (status: string): string => {
  return status === 'published'
    ? 'bg-green-100 text-green-800'
    : 'bg-yellow-100 text-yellow-800'
}

const getStatusText = (status: string): string => {
  return status === 'published' ? 'Published' : 'Draft'
}

const toggleDropdown = (type: string, id: string) => {
  const dropdownId = `${type}-${id}`
  activeDropdown.value = activeDropdown.value === dropdownId ? null : dropdownId
}

const editContent = (type: string, content: any) => {
  editingContent.value = { type, ...content }
  contentForm.value = {
    type,
    title: content.title || content.name,
    excerpt: content.excerpt || '',
    message: content.message || '',
    description: content.description || ''
  }
  activeDropdown.value = null
}

const toggleStatus = (type: string, content: any) => {
  content.status = content.status === 'published' ? 'draft' : 'published'
  activeDropdown.value = null
}

const deleteContent = (type: string, content: any) => {
  if (confirm(`Apakah Anda yakin ingin menghapus ${content.title || content.name}?`)) {
    switch (type) {
      case 'news':
        const newsIndex = newsContent.value.findIndex(item => item.id === content.id)
        if (newsIndex > -1) newsContent.value.splice(newsIndex, 1)
        break
      case 'gallery':
        const galleryIndex = galleryContent.value.findIndex(item => item.id === content.id)
        if (galleryIndex > -1) galleryContent.value.splice(galleryIndex, 1)
        break
      case 'testimonials':
        const testimonialIndex = testimonialsContent.value.findIndex(item => item.id === content.id)
        if (testimonialIndex > -1) testimonialsContent.value.splice(testimonialIndex, 1)
        break
      case 'partners':
        const partnerIndex = partnersContent.value.findIndex(item => item.id === content.id)
        if (partnerIndex > -1) partnersContent.value.splice(partnerIndex, 1)
        break
    }
  }
  activeDropdown.value = null
}

const saveContent = () => {
  // Implementation for saving content
  console.log('Saving content:', contentForm.value)
  closeModal()
}

const closeModal = () => {
  showAddModal.value = false
  editingContent.value = null
  contentForm.value = {
    type: '',
    title: '',
    excerpt: '',
    message: '',
    description: ''
  }
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (!(e.target as Element).closest('.relative')) {
    activeDropdown.value = null
  }
})
</script>