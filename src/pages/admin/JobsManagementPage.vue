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
            <h1 class="text-2xl font-bold text-gray-900">Kelola Lowongan</h1>
          </div>
          <button
            @click="showCreateModal = true"
            class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center"
          >
            <PlusIcon class="h-4 w-4 mr-2" />
            Tambah Lowongan
          </button>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Filters -->
      <div class="bg-white p-6 rounded-lg shadow mb-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Cari</label>
            <input
              v-model="filters.search"
              type="text"
              placeholder="Cari lowongan..."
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
              <option value="active">Aktif</option>
              <option value="inactive">Nonaktif</option>
              <option value="expired">Kadaluarsa</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
            <select
              v-model="filters.category"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Semua Kategori</option>
              <option value="teknologi">Teknologi</option>
              <option value="marketing">Marketing</option>
              <option value="keuangan">Keuangan</option>
              <option value="desain">Desain</option>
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

      <!-- Jobs Table -->
      <div class="bg-white shadow rounded-lg overflow-hidden">
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input type="checkbox" v-model="selectAll" @change="toggleSelectAll" class="rounded" />
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Posisi</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Perusahaan</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aplikasi</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deadline</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dibuat</th>
                <th class="relative px-6 py-3"><span class="sr-only">Aksi</span></th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="job in filteredJobs" :key="job.id" class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">
                  <input type="checkbox" v-model="selectedJobs" :value="job.id" class="rounded" />
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm font-medium text-gray-900">{{ job.title }}</div>
                  <div class="text-sm text-gray-500">{{ job.type }} • {{ job.location }}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <img class="h-8 w-8 rounded-full" :src="job.companyLogo" :alt="job.company" />
                    <div class="ml-3">
                      <div class="text-sm font-medium text-gray-900">{{ job.company }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span :class="getStatusClass(job.status)" class="px-2 py-1 text-xs font-medium rounded-full">
                    {{ getStatusText(job.status) }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ job.applications }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ formatDate(job.deadline) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ formatDate(job.createdAt) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div class="flex items-center space-x-2">
                    <button @click="viewJob(job)" class="text-blue-600 hover:text-blue-900">
                      <EyeIcon class="h-4 w-4" />
                    </button>
                    <button @click="editJob(job)" class="text-green-600 hover:text-green-900">
                      <PencilIcon class="h-4 w-4" />
                    </button>
                    <button @click="toggleJobStatus(job)" class="text-yellow-600 hover:text-yellow-900">
                      <PowerIcon class="h-4 w-4" />
                    </button>
                    <button @click="deleteJob(job)" class="text-red-600 hover:text-red-900">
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
                <span class="font-medium">{{ jobs.length }}</span> hasil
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
    <div v-if="selectedJobs.length > 0" class="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white shadow-lg rounded-lg p-4 border">
      <div class="flex items-center space-x-4">
        <span class="text-sm text-gray-700">{{ selectedJobs.length }} item dipilih</span>
        <button class="text-sm text-blue-600 hover:text-blue-500">Aktifkan</button>
        <button class="text-sm text-yellow-600 hover:text-yellow-500">Nonaktifkan</button>
        <button class="text-sm text-red-600 hover:text-red-500">Hapus</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  ArrowLeftIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  PowerIcon,
  TrashIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from 'lucide-vue-next'

const showCreateModal = ref(false)
const selectAll = ref(false)
const selectedJobs = ref<string[]>([])

const filters = ref({
  search: '',
  status: '',
  category: ''
})

const jobs = ref([
  {
    id: '1',
    title: 'Frontend Developer',
    company: 'Tech Startup',
    companyLogo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20tech%20company%20logo%20minimalist%20blue%20circle&image_size=square',
    type: 'Full-time',
    location: 'Jakarta',
    status: 'active',
    category: 'teknologi',
    applications: 12,
    deadline: '2024-02-15',
    createdAt: '2024-01-01'
  },
  {
    id: '2',
    title: 'Digital Marketing Specialist',
    company: 'Creative Agency',
    companyLogo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=creative%20agency%20logo%20colorful%20modern%20design&image_size=square',
    type: 'Part-time',
    location: 'Bandung',
    status: 'active',
    category: 'marketing',
    applications: 8,
    deadline: '2024-02-20',
    createdAt: '2024-01-05'
  },
  {
    id: '3',
    title: 'Data Analyst',
    company: 'Finance Corp',
    companyLogo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=finance%20corporation%20logo%20professional%20gold%20blue&image_size=square',
    type: 'Contract',
    location: 'Surabaya',
    status: 'expired',
    category: 'keuangan',
    applications: 15,
    deadline: '2024-01-30',
    createdAt: '2023-12-15'
  },
  {
    id: '4',
    title: 'UI/UX Designer',
    company: 'Design Studio',
    companyLogo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=design%20studio%20logo%20creative%20colorful%20modern&image_size=square',
    type: 'Full-time',
    location: 'Yogyakarta',
    status: 'inactive',
    category: 'desain',
    applications: 6,
    deadline: '2024-03-01',
    createdAt: '2024-01-10'
  }
])

const filteredJobs = computed(() => {
  return jobs.value.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(filters.value.search.toLowerCase()) ||
                         job.company.toLowerCase().includes(filters.value.search.toLowerCase())
    const matchesStatus = !filters.value.status || job.status === filters.value.status
    const matchesCategory = !filters.value.category || job.category === filters.value.category
    
    return matchesSearch && matchesStatus && matchesCategory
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

const getStatusClass = (status: string): string => {
  const classes = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-yellow-100 text-yellow-800',
    expired: 'bg-red-100 text-red-800'
  }
  return classes[status as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const getStatusText = (status: string): string => {
  const texts = {
    active: 'Aktif',
    inactive: 'Nonaktif',
    expired: 'Kadaluarsa'
  }
  return texts[status as keyof typeof texts] || 'Unknown'
}

const resetFilters = () => {
  filters.value = {
    search: '',
    status: '',
    category: ''
  }
}

const toggleSelectAll = () => {
  if (selectAll.value) {
    selectedJobs.value = filteredJobs.value.map(job => job.id)
  } else {
    selectedJobs.value = []
  }
}

const viewJob = (job: any) => {
  console.log('View job:', job)
}

const editJob = (job: any) => {
  console.log('Edit job:', job)
}

const toggleJobStatus = (job: any) => {
  const newStatus = job.status === 'active' ? 'inactive' : 'active'
  job.status = newStatus
  console.log('Toggle job status:', job)
}

const deleteJob = (job: any) => {
  if (confirm('Apakah Anda yakin ingin menghapus lowongan ini?')) {
    const index = jobs.value.findIndex(j => j.id === job.id)
    if (index > -1) {
      jobs.value.splice(index, 1)
    }
  }
}
</script>