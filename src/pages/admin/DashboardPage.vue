<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div class="flex items-center">
            <img class="h-8 w-auto mr-3" src="https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20professional%20BKK%20logo%20with%20blue%20and%20green%20colors%20minimalist%20design&image_size=square" alt="BKK Logo" />
            <h1 class="text-2xl font-bold text-gray-900">Dashboard Admin</h1>
          </div>
          <div class="flex items-center space-x-4">
            <div class="relative">
              <button @click="showNotifications = !showNotifications" class="p-2 text-gray-400 hover:text-gray-500">
                <BellIcon class="h-6 w-6" />
                <span class="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400 ring-2 ring-white"></span>
              </button>
            </div>
            <div class="flex items-center space-x-3">
              <img class="h-8 w-8 rounded-full" src="https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20admin%20avatar%20person%20business%20suit%20friendly%20smile&image_size=square" alt="Admin" />
              <span class="text-sm font-medium text-gray-700">Admin BKK</span>
              <button @click="logout" class="text-sm text-red-600 hover:text-red-500">
                <LogOutIcon class="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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
          <div class="bg-gray-50 px-5 py-3">
            <div class="text-sm">
              <span :class="stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'" class="font-medium">
                {{ stat.change }}
              </span>
              <span class="text-gray-500"> dari bulan lalu</span>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Recent Applications -->
        <div class="bg-white shadow rounded-lg">
          <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-lg font-medium text-gray-900">Lamaran Terbaru</h3>
          </div>
          <div class="divide-y divide-gray-200">
            <div v-for="application in recentApplications" :key="application.id" class="px-6 py-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center">
                  <img class="h-10 w-10 rounded-full" :src="application.avatar" :alt="application.name" />
                  <div class="ml-4">
                    <p class="text-sm font-medium text-gray-900">{{ application.name }}</p>
                    <p class="text-sm text-gray-500">{{ application.position }}</p>
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <span :class="getStatusClass(application.status)" class="px-2 py-1 text-xs font-medium rounded-full">
                    {{ getStatusText(application.status) }}
                  </span>
                  <span class="text-xs text-gray-500">{{ formatDate(application.appliedDate) }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="px-6 py-3 bg-gray-50">
            <router-link to="/admin/applications" class="text-sm font-medium text-blue-600 hover:text-blue-500">
              Lihat semua lamaran →
            </router-link>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="bg-white shadow rounded-lg">
          <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-lg font-medium text-gray-900">Aksi Cepat</h3>
          </div>
          <div class="p-6">
            <div class="grid grid-cols-2 gap-4">
              <button
                v-for="action in quickActions"
                :key="action.name"
                @click="action.action"
                class="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <component :is="action.icon" class="h-8 w-8 text-blue-600 mb-2" />
                <span class="text-sm font-medium text-gray-900">{{ action.name }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Jobs -->
      <div class="mt-8 bg-white shadow rounded-lg">
        <div class="px-6 py-4 border-b border-gray-200">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-medium text-gray-900">Lowongan Terbaru</h3>
            <router-link to="/admin/jobs" class="text-sm font-medium text-blue-600 hover:text-blue-500">
              Kelola semua lowongan
            </router-link>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Posisi</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Perusahaan</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aplikasi</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deadline</th>
                <th class="relative px-6 py-3"><span class="sr-only">Aksi</span></th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="job in recentJobs" :key="job.id">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm font-medium text-gray-900">{{ job.title }}</div>
                  <div class="text-sm text-gray-500">{{ job.type }}</div>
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
                  <span :class="job.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'" class="px-2 py-1 text-xs font-medium rounded-full">
                    {{ job.isActive ? 'Aktif' : 'Nonaktif' }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ job.applications }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ formatDate(job.deadline) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button class="text-blue-600 hover:text-blue-900">Edit</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  BellIcon,
  LogOutIcon,
  BriefcaseIcon,
  UsersIcon,
  DocumentTextIcon,
  ChartBarIcon,
  PlusIcon,
  CogIcon,
  FileTextIcon,
  UserGroupIcon
} from 'lucide-vue-next'

const router = useRouter()
const showNotifications = ref(false)

const stats = ref([
  {
    name: 'Total Lowongan',
    value: '24',
    change: '+12%',
    changeType: 'increase',
    icon: BriefcaseIcon
  },
  {
    name: 'Lamaran Aktif',
    value: '156',
    change: '+8%',
    changeType: 'increase',
    icon: DocumentTextIcon
  },
  {
    name: 'Pengguna Terdaftar',
    value: '342',
    change: '+15%',
    changeType: 'increase',
    icon: UsersIcon
  },
  {
    name: 'Tingkat Penempatan',
    value: '78%',
    change: '+3%',
    changeType: 'increase',
    icon: ChartBarIcon
  }
])

const recentApplications = ref([
  {
    id: '1',
    name: 'Ahmad Rizki',
    position: 'Frontend Developer',
    status: 'pending',
    appliedDate: '2024-01-15',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20man%20avatar%20business%20casual%20friendly%20smile&image_size=square'
  },
  {
    id: '2',
    name: 'Sari Dewi',
    position: 'UI/UX Designer',
    status: 'reviewed',
    appliedDate: '2024-01-14',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20woman%20avatar%20business%20casual%20friendly%20smile&image_size=square'
  },
  {
    id: '3',
    name: 'Budi Santoso',
    position: 'Backend Developer',
    status: 'accepted',
    appliedDate: '2024-01-13',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20middle%20aged%20man%20avatar%20business%20suit%20confident%20smile&image_size=square'
  }
])

const quickActions = ref([
  {
    name: 'Tambah Lowongan',
    icon: PlusIcon,
    action: () => router.push('/admin/jobs/create')
  },
  {
    name: 'Kelola Pengguna',
    icon: UserGroupIcon,
    action: () => router.push('/admin/users')
  },
  {
    name: 'Laporan',
    icon: FileTextIcon,
    action: () => router.push('/admin/reports')
  },
  {
    name: 'Pengaturan',
    icon: CogIcon,
    action: () => router.push('/admin/settings')
  }
])

const recentJobs = ref([
  {
    id: '1',
    title: 'Frontend Developer',
    company: 'Tech Startup',
    type: 'Full-time',
    isActive: true,
    applications: 12,
    deadline: '2024-02-15',
    companyLogo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20tech%20company%20logo%20minimalist%20blue%20circle&image_size=square'
  },
  {
    id: '2',
    title: 'Digital Marketing',
    company: 'Creative Agency',
    type: 'Part-time',
    isActive: true,
    applications: 8,
    deadline: '2024-02-20',
    companyLogo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=creative%20agency%20logo%20colorful%20modern%20design&image_size=square'
  },
  {
    id: '3',
    title: 'Data Analyst',
    company: 'Finance Corp',
    type: 'Contract',
    isActive: false,
    applications: 15,
    deadline: '2024-01-30',
    companyLogo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=finance%20corporation%20logo%20professional%20gold%20blue&image_size=square'
  }
])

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
    pending: 'bg-yellow-100 text-yellow-800',
    reviewed: 'bg-blue-100 text-blue-800',
    accepted: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800'
  }
  return classes[status as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const getStatusText = (status: string): string => {
  const texts = {
    pending: 'Menunggu',
    reviewed: 'Ditinjau',
    accepted: 'Diterima',
    rejected: 'Ditolak'
  }
  return texts[status as keyof typeof texts] || 'Unknown'
}

const logout = () => {
  localStorage.removeItem('admin_token')
  localStorage.removeItem('admin_user')
  router.push('/admin/login')
}

onMounted(() => {
  // Check if user is authenticated
  const token = localStorage.getItem('admin_token')
  if (!token) {
    router.push('/admin/login')
  }
})
</script>