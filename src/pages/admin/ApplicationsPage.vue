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
            <h1 class="text-2xl font-bold text-gray-900">Kelola Lamaran</h1>
          </div>
          <div class="flex items-center space-x-4">
            <button class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center">
              <DownloadIcon class="h-4 w-4 mr-2" />
              Export Data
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
        <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Cari</label>
            <input
              v-model="filters.search"
              type="text"
              placeholder="Cari pelamar..."
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              v-model="filters.status"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Semua Status</option>
              <option value="pending">Menunggu</option>
              <option value="reviewed">Ditinjau</option>
              <option value="accepted">Diterima</option>
              <option value="rejected">Ditolak</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Posisi</label>
            <select
              v-model="filters.position"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Semua Posisi</option>
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="Backend Developer">Backend Developer</option>
              <option value="UI/UX Designer">UI/UX Designer</option>
              <option value="Digital Marketing">Digital Marketing</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Tanggal</label>
            <select
              v-model="filters.dateRange"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Semua Tanggal</option>
              <option value="today">Hari Ini</option>
              <option value="week">Minggu Ini</option>
              <option value="month">Bulan Ini</option>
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

      <!-- Applications Table -->
      <div class="bg-white shadow rounded-lg overflow-hidden">
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input type="checkbox" v-model="selectAll" @change="toggleSelectAll" class="rounded" />
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pelamar</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Posisi</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal Lamar</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CV</th>
                <th class="relative px-6 py-3"><span class="sr-only">Aksi</span></th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="application in filteredApplications" :key="application.id" class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">
                  <input type="checkbox" v-model="selectedApplications" :value="application.id" class="rounded" />
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <img class="h-10 w-10 rounded-full" :src="application.avatar" :alt="application.name" />
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900">{{ application.name }}</div>
                      <div class="text-sm text-gray-500">{{ application.email }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm font-medium text-gray-900">{{ application.position }}</div>
                  <div class="text-sm text-gray-500">{{ application.company }}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <select
                    v-model="application.status"
                    @change="updateApplicationStatus(application)"
                    :class="getStatusSelectClass(application.status)"
                    class="text-xs font-medium rounded-full px-2 py-1 border-0 focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="pending">Menunggu</option>
                    <option value="reviewed">Ditinjau</option>
                    <option value="accepted">Diterima</option>
                    <option value="rejected">Ditolak</option>
                  </select>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ formatDate(application.appliedDate) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <button
                    v-if="application.resume"
                    @click="viewResume(application)"
                    class="text-blue-600 hover:text-blue-900 text-sm font-medium"
                  >
                    <FileTextIcon class="h-4 w-4 inline mr-1" />
                    Lihat CV
                  </button>
                  <span v-else class="text-gray-400 text-sm">Tidak ada</span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div class="flex items-center space-x-2">
                    <button @click="viewApplication(application)" class="text-blue-600 hover:text-blue-900">
                      <EyeIcon class="h-4 w-4" />
                    </button>
                    <button @click="sendEmail(application)" class="text-green-600 hover:text-green-900">
                      <MailIcon class="h-4 w-4" />
                    </button>
                    <button @click="deleteApplication(application)" class="text-red-600 hover:text-red-900">
                      <TrashIcon class="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
          <div class="flex-1 flex justify-between sm:hidden">
            <button class="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
              Previous
            </button>
            <button class="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
              Next
            </button>
          </div>
          <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p class="text-sm text-gray-700">
                Menampilkan <span class="font-medium">1</span> sampai <span class="font-medium">10</span> dari
                <span class="font-medium">{{ applications.length }}</span> hasil
              </p>
            </div>
            <div>
              <nav class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                <button class="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                  <ChevronLeftIcon class="h-5 w-5" />
                </button>
                <button class="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  1
                </button>
                <button class="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                  <ChevronRightIcon class="h-5 w-5" />
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bulk Actions -->
    <div v-if="selectedApplications.length > 0" class="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white shadow-lg rounded-lg p-4 border">
      <div class="flex items-center space-x-4">
        <span class="text-sm text-gray-700">{{ selectedApplications.length }} item dipilih</span>
        <button @click="bulkUpdateStatus('reviewed')" class="text-sm text-blue-600 hover:text-blue-500">Tandai Ditinjau</button>
        <button @click="bulkUpdateStatus('accepted')" class="text-sm text-green-600 hover:text-green-500">Terima</button>
        <button @click="bulkUpdateStatus('rejected')" class="text-sm text-red-600 hover:text-red-500">Tolak</button>
        <button @click="bulkDelete" class="text-sm text-red-600 hover:text-red-500">Hapus</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  ArrowLeftIcon,
  DownloadIcon,
  EyeIcon,
  MailIcon,
  TrashIcon,
  FileTextIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DocumentTextIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon
} from 'lucide-vue-next'

const selectAll = ref(false)
const selectedApplications = ref<string[]>([])

const filters = ref({
  search: '',
  status: '',
  position: '',
  dateRange: ''
})

const stats = ref([
  {
    name: 'Total Lamaran',
    value: '156',
    icon: DocumentTextIcon
  },
  {
    name: 'Menunggu Review',
    value: '42',
    icon: ClockIcon
  },
  {
    name: 'Diterima',
    value: '28',
    icon: CheckCircleIcon
  },
  {
    name: 'Ditolak',
    value: '15',
    icon: XCircleIcon
  }
])

const applications = ref([
  {
    id: '1',
    name: 'Ahmad Rizki Pratama',
    email: 'ahmad.rizki@email.com',
    position: 'Frontend Developer',
    company: 'Tech Startup',
    status: 'pending',
    appliedDate: '2024-01-15',
    resume: 'cv-ahmad-rizki.pdf',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20man%20avatar%20business%20casual%20friendly%20smile&image_size=square'
  },
  {
    id: '2',
    name: 'Sari Dewi Lestari',
    email: 'sari.dewi@email.com',
    position: 'UI/UX Designer',
    company: 'Design Studio',
    status: 'reviewed',
    appliedDate: '2024-01-14',
    resume: 'cv-sari-dewi.pdf',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20woman%20avatar%20business%20casual%20friendly%20smile&image_size=square'
  },
  {
    id: '3',
    name: 'Budi Santoso',
    email: 'budi.santoso@email.com',
    position: 'Backend Developer',
    company: 'Tech Corp',
    status: 'accepted',
    appliedDate: '2024-01-13',
    resume: 'cv-budi-santoso.pdf',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20middle%20aged%20man%20avatar%20business%20suit%20confident%20smile&image_size=square'
  },
  {
    id: '4',
    name: 'Maya Putri',
    email: 'maya.putri@email.com',
    position: 'Digital Marketing',
    company: 'Creative Agency',
    status: 'rejected',
    appliedDate: '2024-01-12',
    resume: null,
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20woman%20avatar%20creative%20industry%20modern%20style&image_size=square'
  },
  {
    id: '5',
    name: 'Andi Wijaya',
    email: 'andi.wijaya@email.com',
    position: 'Frontend Developer',
    company: 'Startup Inc',
    status: 'pending',
    appliedDate: '2024-01-11',
    resume: 'cv-andi-wijaya.pdf',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20man%20avatar%20tech%20industry%20casual%20smart&image_size=square'
  }
])

const filteredApplications = computed(() => {
  return applications.value.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(filters.value.search.toLowerCase()) ||
                         app.email.toLowerCase().includes(filters.value.search.toLowerCase())
    const matchesStatus = !filters.value.status || app.status === filters.value.status
    const matchesPosition = !filters.value.position || app.position === filters.value.position
    
    return matchesSearch && matchesStatus && matchesPosition
  })
})

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const getStatusSelectClass = (status: string): string => {
  const classes = {
    pending: 'bg-yellow-100 text-yellow-800',
    reviewed: 'bg-blue-100 text-blue-800',
    accepted: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800'
  }
  return classes[status as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const resetFilters = () => {
  filters.value = {
    search: '',
    status: '',
    position: '',
    dateRange: ''
  }
}

const toggleSelectAll = () => {
  if (selectAll.value) {
    selectedApplications.value = filteredApplications.value.map(app => app.id)
  } else {
    selectedApplications.value = []
  }
}

const updateApplicationStatus = (application: any) => {
  console.log('Update status:', application)
  // Here you would typically make an API call to update the status
}

const viewApplication = (application: any) => {
  console.log('View application:', application)
}

const viewResume = (application: any) => {
  console.log('View resume:', application.resume)
  // Here you would typically open the resume file
}

const sendEmail = (application: any) => {
  console.log('Send email to:', application.email)
}

const deleteApplication = (application: any) => {
  if (confirm('Apakah Anda yakin ingin menghapus lamaran ini?')) {
    const index = applications.value.findIndex(app => app.id === application.id)
    if (index > -1) {
      applications.value.splice(index, 1)
    }
  }
}

const bulkUpdateStatus = (status: string) => {
  selectedApplications.value.forEach(id => {
    const application = applications.value.find(app => app.id === id)
    if (application) {
      application.status = status
    }
  })
  selectedApplications.value = []
  selectAll.value = false
}

const bulkDelete = () => {
  if (confirm(`Apakah Anda yakin ingin menghapus ${selectedApplications.value.length} lamaran?`)) {
    applications.value = applications.value.filter(app => !selectedApplications.value.includes(app.id))
    selectedApplications.value = []
    selectAll.value = false
  }
}
</script>