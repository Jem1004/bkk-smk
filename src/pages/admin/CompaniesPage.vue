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
            <h1 class="text-2xl font-bold text-gray-900">Kelola Perusahaan</h1>
          </div>
          <div class="flex items-center space-x-4">
            <button @click="showAddModal = true" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center">
              <PlusIcon class="h-4 w-4 mr-2" />
              Tambah Perusahaan
            </button>
          </div>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div v-for="stat in stats" :key="stat.name" class="bg-white overflow-hidden shadow rounded-lg">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <component :is="stat.icon" class="h-6 w-6 text-gray-400" />
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">{{ stat.name }}</dt>
                  <dd class="text-lg font-medium text-gray-900">{{ stat.value }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="bg-white p-6 rounded-lg shadow mb-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Cari</label>
            <input
              v-model="filters.search"
              type="text"
              placeholder="Cari perusahaan..."
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Industri</label>
            <select
              v-model="filters.industry"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Semua Industri</option>
              <option value="Technology">Teknologi</option>
              <option value="Finance">Keuangan</option>
              <option value="Healthcare">Kesehatan</option>
              <option value="Education">Pendidikan</option>
              <option value="Manufacturing">Manufaktur</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              v-model="filters.status"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Semua Status</option>
              <option value="active">Aktif</option>
              <option value="inactive">Tidak Aktif</option>
            </select>
          </div>
          <div class="flex items-end">
            <button
              @click="resetFilters"
              class="w-full px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Reset Filter
            </button>
          </div>
        </div>
      </div>

      <!-- Companies Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="company in filteredCompanies" :key="company.id" class="bg-white rounded-lg shadow hover:shadow-md transition-shadow">
          <div class="p-6">
            <div class="flex items-start justify-between">
              <div class="flex items-center">
                <img :src="company.logo" :alt="company.name" class="h-12 w-12 rounded-lg object-cover" />
                <div class="ml-4">
                  <h3 class="text-lg font-medium text-gray-900">{{ company.name }}</h3>
                  <p class="text-sm text-gray-500">{{ company.industry }}</p>
                </div>
              </div>
              <div class="flex items-center space-x-2">
                <span :class="getStatusClass(company.status)" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                  {{ getStatusText(company.status) }}
                </span>
                <div class="relative">
                  <button @click="toggleDropdown(company.id)" class="text-gray-400 hover:text-gray-600">
                    <MoreVerticalIcon class="h-5 w-5" />
                  </button>
                  <div v-if="activeDropdown === company.id" class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border">
                    <div class="py-1">
                      <button @click="editCompany(company)" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                        <EditIcon class="h-4 w-4 inline mr-2" />
                        Edit
                      </button>
                      <button @click="viewJobs(company)" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                        <BriefcaseIcon class="h-4 w-4 inline mr-2" />
                        Lihat Lowongan
                      </button>
                      <button @click="toggleStatus(company)" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                        <ToggleLeftIcon class="h-4 w-4 inline mr-2" />
                        {{ company.status === 'active' ? 'Nonaktifkan' : 'Aktifkan' }}
                      </button>
                      <button @click="deleteCompany(company)" class="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left">
                        <TrashIcon class="h-4 w-4 inline mr-2" />
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="mt-4">
              <p class="text-sm text-gray-600 line-clamp-2">{{ company.description }}</p>
            </div>
            
            <div class="mt-4 flex items-center justify-between text-sm text-gray-500">
              <div class="flex items-center">
                <MapPinIcon class="h-4 w-4 mr-1" />
                {{ company.location }}
              </div>
              <div class="flex items-center">
                <BriefcaseIcon class="h-4 w-4 mr-1" />
                {{ company.jobCount }} lowongan
              </div>
            </div>
            
            <div class="mt-4 flex items-center justify-between">
              <div class="flex items-center text-sm text-gray-500">
                <CalendarIcon class="h-4 w-4 mr-1" />
                Bergabung {{ formatDate(company.joinedDate) }}
              </div>
              <div class="flex items-center space-x-2">
                <a v-if="company.website" :href="company.website" target="_blank" class="text-blue-600 hover:text-blue-500">
                  <ExternalLinkIcon class="h-4 w-4" />
                </a>
                <a v-if="company.email" :href="`mailto:${company.email}`" class="text-green-600 hover:text-green-500">
                  <MailIcon class="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredCompanies.length === 0" class="text-center py-12">
        <BuildingIcon class="mx-auto h-12 w-12 text-gray-400" />
        <h3 class="mt-2 text-sm font-medium text-gray-900">Tidak ada perusahaan</h3>
        <p class="mt-1 text-sm text-gray-500">Mulai dengan menambahkan perusahaan mitra baru.</p>
        <div class="mt-6">
          <button @click="showAddModal = true" class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
            <PlusIcon class="-ml-1 mr-2 h-5 w-5" />
            Tambah Perusahaan
          </button>
        </div>
      </div>
    </div>

    <!-- Add/Edit Company Modal -->
    <div v-if="showAddModal || editingCompany" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">
            {{ editingCompany ? 'Edit Perusahaan' : 'Tambah Perusahaan' }}
          </h3>
          <form @submit.prevent="saveCompany">
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Nama Perusahaan</label>
                <input
                  v-model="companyForm.name"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Industri</label>
                <select
                  v-model="companyForm.industry"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Pilih Industri</option>
                  <option value="Technology">Teknologi</option>
                  <option value="Finance">Keuangan</option>
                  <option value="Healthcare">Kesehatan</option>
                  <option value="Education">Pendidikan</option>
                  <option value="Manufacturing">Manufaktur</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
                <input
                  v-model="companyForm.location"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
                <textarea
                  v-model="companyForm.description"
                  rows="3"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Website</label>
                <input
                  v-model="companyForm.website"
                  type="url"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  v-model="companyForm.email"
                  type="email"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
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
                {{ editingCompany ? 'Update' : 'Simpan' }}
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
  BriefcaseIcon,
  MapPinIcon,
  CalendarIcon,
  ExternalLinkIcon,
  MailIcon,
  BuildingIcon,
  ToggleLeftIcon,
  Building2Icon,
  UsersIcon,
  TrendingUpIcon,
  StarIcon
} from 'lucide-vue-next'

const activeDropdown = ref<string | null>(null)
const showAddModal = ref(false)
const editingCompany = ref<any>(null)

const filters = ref({
  search: '',
  industry: '',
  status: ''
})

const companyForm = ref({
  name: '',
  industry: '',
  location: '',
  description: '',
  website: '',
  email: ''
})

const stats = ref([
  {
    name: 'Total Perusahaan',
    value: '45',
    icon: Building2Icon
  },
  {
    name: 'Perusahaan Aktif',
    value: '38',
    icon: TrendingUpIcon
  },
  {
    name: 'Total Lowongan',
    value: '127',
    icon: BriefcaseIcon
  },
  {
    name: 'Rating Rata-rata',
    value: '4.2',
    icon: StarIcon
  }
])

const companies = ref([
  {
    id: '1',
    name: 'Tech Innovate',
    industry: 'Technology',
    location: 'Jakarta',
    description: 'Perusahaan teknologi yang fokus pada pengembangan aplikasi mobile dan web.',
    website: 'https://techinnovate.com',
    email: 'hr@techinnovate.com',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20tech%20company%20logo%20blue%20gradient%20minimalist&image_size=square',
    status: 'active',
    joinedDate: '2023-01-15',
    jobCount: 12
  },
  {
    id: '2',
    name: 'Creative Studio',
    industry: 'Technology',
    location: 'Bandung',
    description: 'Studio kreatif yang mengkhususkan diri dalam desain UI/UX dan branding.',
    website: 'https://creativestudio.com',
    email: 'contact@creativestudio.com',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=creative%20design%20studio%20logo%20colorful%20artistic&image_size=square',
    status: 'active',
    joinedDate: '2023-02-20',
    jobCount: 8
  },
  {
    id: '3',
    name: 'FinanceCorpIndonesia',
    industry: 'Finance',
    location: 'Surabaya',
    description: 'Perusahaan keuangan terkemuka yang menyediakan layanan perbankan digital.',
    website: 'https://financecorp.co.id',
    email: 'careers@financecorp.co.id',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20finance%20company%20logo%20gold%20blue%20corporate&image_size=square',
    status: 'active',
    joinedDate: '2023-03-10',
    jobCount: 15
  },
  {
    id: '4',
    name: 'HealthTech Solutions',
    industry: 'Healthcare',
    location: 'Yogyakarta',
    description: 'Startup kesehatan yang mengembangkan solusi teknologi untuk rumah sakit.',
    website: 'https://healthtech.id',
    email: 'jobs@healthtech.id',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=healthcare%20technology%20logo%20medical%20cross%20green%20modern&image_size=square',
    status: 'inactive',
    joinedDate: '2023-04-05',
    jobCount: 3
  },
  {
    id: '5',
    name: 'EduPlatform',
    industry: 'Education',
    location: 'Medan',
    description: 'Platform pendidikan online yang menyediakan kursus programming dan teknologi.',
    website: 'https://eduplatform.com',
    email: 'recruitment@eduplatform.com',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=education%20platform%20logo%20book%20graduation%20cap%20blue%20orange&image_size=square',
    status: 'active',
    joinedDate: '2023-05-12',
    jobCount: 7
  }
])

const filteredCompanies = computed(() => {
  return companies.value.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(filters.value.search.toLowerCase()) ||
                         company.location.toLowerCase().includes(filters.value.search.toLowerCase())
    const matchesIndustry = !filters.value.industry || company.industry === filters.value.industry
    const matchesStatus = !filters.value.status || company.status === filters.value.status
    
    return matchesSearch && matchesIndustry && matchesStatus
  })
})

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'short'
  })
}

const getStatusClass = (status: string): string => {
  return status === 'active' 
    ? 'bg-green-100 text-green-800'
    : 'bg-red-100 text-red-800'
}

const getStatusText = (status: string): string => {
  return status === 'active' ? 'Aktif' : 'Tidak Aktif'
}

const resetFilters = () => {
  filters.value = {
    search: '',
    industry: '',
    status: ''
  }
}

const toggleDropdown = (companyId: string) => {
  activeDropdown.value = activeDropdown.value === companyId ? null : companyId
}

const editCompany = (company: any) => {
  editingCompany.value = company
  companyForm.value = { ...company }
  activeDropdown.value = null
}

const viewJobs = (company: any) => {
  console.log('View jobs for:', company.name)
  activeDropdown.value = null
}

const toggleStatus = (company: any) => {
  company.status = company.status === 'active' ? 'inactive' : 'active'
  activeDropdown.value = null
}

const deleteCompany = (company: any) => {
  if (confirm(`Apakah Anda yakin ingin menghapus ${company.name}?`)) {
    const index = companies.value.findIndex(c => c.id === company.id)
    if (index > -1) {
      companies.value.splice(index, 1)
    }
  }
  activeDropdown.value = null
}

const saveCompany = () => {
  if (editingCompany.value) {
    // Update existing company
    const index = companies.value.findIndex(c => c.id === editingCompany.value.id)
    if (index > -1) {
      companies.value[index] = { ...companies.value[index], ...companyForm.value }
    }
  } else {
    // Add new company
    const newCompany = {
      id: Date.now().toString(),
      ...companyForm.value,
      logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=company%20logo%20professional%20modern%20business&image_size=square',
      status: 'active',
      joinedDate: new Date().toISOString().split('T')[0],
      jobCount: 0
    }
    companies.value.push(newCompany)
  }
  closeModal()
}

const closeModal = () => {
  showAddModal.value = false
  editingCompany.value = null
  companyForm.value = {
    name: '',
    industry: '',
    location: '',
    description: '',
    website: '',
    email: ''
  }
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (!(e.target as Element).closest('.relative')) {
    activeDropdown.value = null
  }
})
</script>