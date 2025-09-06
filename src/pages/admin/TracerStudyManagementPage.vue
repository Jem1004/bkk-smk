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
            <h1 class="text-2xl font-bold text-gray-900">Kelola Tracer Study</h1>
          </div>
          <div class="flex items-center space-x-4">
            <button @click="exportData" class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center">
              <DownloadIcon class="h-4 w-4 mr-2" />
              Export Data
            </button>
            <button @click="showSurveyModal = true" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center">
              <PlusIcon class="h-4 w-4 mr-2" />
              Buat Survey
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

      <!-- Tabs -->
      <div class="border-b border-gray-200 mb-8">
        <nav class="-mb-px flex space-x-8">
          <button
            v-for="tab in tabs"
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
          </button>
        </nav>
      </div>

      <!-- Survey Responses Tab -->
      <div v-if="activeTab === 'responses'" class="space-y-6">
        <!-- Filters -->
        <div class="bg-white p-6 rounded-lg shadow">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Cari</label>
              <input
                v-model="filters.search"
                type="text"
                placeholder="Cari alumni..."
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Tahun Lulus</label>
              <select
                v-model="filters.graduationYear"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Semua Tahun</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
                <option value="2021">2021</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Status Kerja</label>
              <select
                v-model="filters.workStatus"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Semua Status</option>
                <option value="employed">Bekerja</option>
                <option value="entrepreneur">Wirausaha</option>
                <option value="unemployed">Belum Bekerja</option>
                <option value="continuing_study">Melanjutkan Studi</option>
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

        <!-- Responses Table -->
        <div class="bg-white shadow rounded-lg overflow-hidden">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Alumni
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tahun Lulus
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status Kerja
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pekerjaan Saat Ini
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tanggal Survey
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="response in filteredResponses" :key="response.id">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <img :src="response.alumni.photo" :alt="response.alumni.name" class="h-10 w-10 rounded-full" />
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900">{{ response.alumni.name }}</div>
                      <div class="text-sm text-gray-500">{{ response.alumni.major }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ response.alumni.graduationYear }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span :class="getWorkStatusClass(response.workStatus)" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                    {{ getWorkStatusText(response.workStatus) }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div v-if="response.currentJob">
                    <div class="font-medium">{{ response.currentJob.position }}</div>
                    <div class="text-gray-500">{{ response.currentJob.company }}</div>
                  </div>
                  <span v-else class="text-gray-400">-</span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ formatDate(response.surveyDate) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button @click="viewResponse(response)" class="text-blue-600 hover:text-blue-900 mr-3">
                    Lihat Detail
                  </button>
                  <button @click="deleteResponse(response)" class="text-red-600 hover:text-red-900">
                    Hapus
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Analytics Tab -->
      <div v-if="activeTab === 'analytics'" class="space-y-6">
        <!-- Employment Status Chart -->
        <div class="bg-white p-6 rounded-lg shadow">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Status Pekerjaan Alumni</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div v-for="status in employmentStats" :key="status.label" class="text-center">
              <div class="text-2xl font-bold" :style="{ color: status.color }">{{ status.value }}%</div>
              <div class="text-sm text-gray-500">{{ status.label }}</div>
            </div>
          </div>
        </div>

        <!-- Salary Range Chart -->
        <div class="bg-white p-6 rounded-lg shadow">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Rentang Gaji Alumni</h3>
          <div class="space-y-3">
            <div v-for="range in salaryRanges" :key="range.label" class="flex items-center justify-between">
              <span class="text-sm text-gray-700">{{ range.label }}</span>
              <div class="flex items-center">
                <div class="w-32 bg-gray-200 rounded-full h-2 mr-3">
                  <div class="bg-blue-600 h-2 rounded-full" :style="{ width: range.percentage + '%' }"></div>
                </div>
                <span class="text-sm font-medium text-gray-900">{{ range.count }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Top Companies -->
        <div class="bg-white p-6 rounded-lg shadow">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Perusahaan Terpopuler</h3>
          <div class="space-y-3">
            <div v-for="company in topCompanies" :key="company.name" class="flex items-center justify-between">
              <div class="flex items-center">
                <img :src="company.logo" :alt="company.name" class="h-8 w-8 rounded" />
                <span class="ml-3 text-sm font-medium text-gray-900">{{ company.name }}</span>
              </div>
              <span class="text-sm text-gray-500">{{ company.alumni }} alumni</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Survey Management Tab -->
      <div v-if="activeTab === 'surveys'" class="space-y-6">
        <div class="bg-white shadow rounded-lg">
          <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-lg font-medium text-gray-900">Daftar Survey</h3>
          </div>
          <div class="p-6">
            <div class="space-y-4">
              <div v-for="survey in surveys" :key="survey.id" class="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h4 class="text-lg font-medium text-gray-900">{{ survey.title }}</h4>
                  <p class="text-sm text-gray-500 mt-1">{{ survey.description }}</p>
                  <div class="flex items-center mt-2 text-sm text-gray-500">
                    <CalendarIcon class="h-4 w-4 mr-1" />
                    {{ formatDate(survey.createdDate) }}
                    <span class="mx-2">•</span>
                    <UsersIcon class="h-4 w-4 mr-1" />
                    {{ survey.responses }} responses
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <span :class="getSurveyStatusClass(survey.status)" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                    {{ getSurveyStatusText(survey.status) }}
                  </span>
                  <div class="relative">
                    <button @click="toggleSurveyDropdown(survey.id)" class="text-gray-400 hover:text-gray-600">
                      <MoreVerticalIcon class="h-5 w-5" />
                    </button>
                    <div v-if="activeSurveyDropdown === survey.id" class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border">
                      <div class="py-1">
                        <button @click="editSurvey(survey)" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                          <EditIcon class="h-4 w-4 inline mr-2" />
                          Edit
                        </button>
                        <button @click="toggleSurveyStatus(survey)" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                          <ToggleLeftIcon class="h-4 w-4 inline mr-2" />
                          {{ survey.status === 'active' ? 'Nonaktifkan' : 'Aktifkan' }}
                        </button>
                        <button @click="deleteSurvey(survey)" class="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left">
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
    </div>

    <!-- Survey Modal -->
    <div v-if="showSurveyModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Buat Survey Baru</h3>
          <form @submit.prevent="saveSurvey">
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Judul Survey</label>
                <input
                  v-model="surveyForm.title"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
                <textarea
                  v-model="surveyForm.description"
                  rows="3"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Target Alumni</label>
                <select
                  v-model="surveyForm.target"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">Semua Alumni</option>
                  <option value="2024">Lulusan 2024</option>
                  <option value="2023">Lulusan 2023</option>
                  <option value="2022">Lulusan 2022</option>
                </select>
              </div>
            </div>
            <div class="flex justify-end space-x-3 mt-6">
              <button
                type="button"
                @click="closeSurveyModal"
                class="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                type="submit"
                class="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
              >
                Simpan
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
  DownloadIcon,
  MoreVerticalIcon,
  EditIcon,
  TrashIcon,
  CalendarIcon,
  UsersIcon,
  ToggleLeftIcon,
  ClipboardListIcon,
  BarChartIcon,
  FileTextIcon,
  TrendingUpIcon,
  BriefcaseIcon,
  GraduationCapIcon
} from 'lucide-vue-next'

const activeTab = ref('responses')
const activeSurveyDropdown = ref<string | null>(null)
const showSurveyModal = ref(false)

const filters = ref({
  search: '',
  graduationYear: '',
  workStatus: ''
})

const surveyForm = ref({
  title: '',
  description: '',
  target: 'all'
})

const tabs = ref([
  { id: 'responses', name: 'Respon Survey', icon: ClipboardListIcon },
  { id: 'analytics', name: 'Analitik', icon: BarChartIcon },
  { id: 'surveys', name: 'Kelola Survey', icon: FileTextIcon }
])

const stats = ref([
  {
    name: 'Total Respon',
    value: '342',
    icon: ClipboardListIcon
  },
  {
    name: 'Response Rate',
    value: '78%',
    icon: TrendingUpIcon
  },
  {
    name: 'Alumni Bekerja',
    value: '89%',
    icon: BriefcaseIcon
  },
  {
    name: 'Melanjutkan Studi',
    value: '8%',
    icon: GraduationCapIcon
  }
])

const responses = ref([
  {
    id: '1',
    alumni: {
      name: 'Ahmad Rizki Pratama',
      major: 'Teknik Informatika',
      graduationYear: '2024',
      photo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20man%20graduate%20student&image_size=square'
    },
    workStatus: 'employed',
    currentJob: {
      position: 'Frontend Developer',
      company: 'Tech Innovate',
      salary: '8000000'
    },
    surveyDate: '2024-01-15'
  },
  {
    id: '2',
    alumni: {
      name: 'Sari Dewi Lestari',
      major: 'Sistem Informasi',
      graduationYear: '2023',
      photo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20woman%20graduate%20student&image_size=square'
    },
    workStatus: 'entrepreneur',
    currentJob: {
      position: 'CEO',
      company: 'Creative Studio',
      salary: '12000000'
    },
    surveyDate: '2024-01-14'
  },
  {
    id: '3',
    alumni: {
      name: 'Maya Putri',
      major: 'Manajemen Informatika',
      graduationYear: '2024',
      photo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20woman%20graduate%20student&image_size=square'
    },
    workStatus: 'continuing_study',
    currentJob: null,
    surveyDate: '2024-01-12'
  }
])

const employmentStats = ref([
  { label: 'Bekerja', value: 72, color: '#10B981' },
  { label: 'Wirausaha', value: 15, color: '#8B5CF6' },
  { label: 'Melanjutkan Studi', value: 8, color: '#3B82F6' },
  { label: 'Belum Bekerja', value: 5, color: '#EF4444' }
])

const salaryRanges = ref([
  { label: '< 5 Juta', count: 45, percentage: 25 },
  { label: '5-8 Juta', count: 78, percentage: 43 },
  { label: '8-12 Juta', count: 42, percentage: 23 },
  { label: '12-20 Juta', count: 12, percentage: 7 },
  { label: '> 20 Juta', count: 4, percentage: 2 }
])

const topCompanies = ref([
  {
    name: 'PT. Teknologi Maju',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20tech%20company%20logo&image_size=square',
    alumni: 23
  },
  {
    name: 'CV. Digital Solusi',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=digital%20solutions%20company%20logo&image_size=square',
    alumni: 18
  },
  {
    name: 'Startup Inovasi',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=startup%20innovation%20company%20logo&image_size=square',
    alumni: 15
  }
])

const surveys = ref([
  {
    id: '1',
    title: 'Survey Alumni 2024',
    description: 'Survey tahunan untuk mengetahui kondisi alumni lulusan 2024',
    createdDate: '2024-01-01',
    responses: 156,
    status: 'active'
  },
  {
    id: '2',
    title: 'Survey Kepuasan Layanan BKK',
    description: 'Evaluasi kepuasan alumni terhadap layanan BKK',
    createdDate: '2023-12-15',
    responses: 89,
    status: 'completed'
  }
])

const filteredResponses = computed(() => {
  return responses.value.filter(response => {
    const matchesSearch = response.alumni.name.toLowerCase().includes(filters.value.search.toLowerCase())
    const matchesYear = !filters.value.graduationYear || response.alumni.graduationYear === filters.value.graduationYear
    const matchesStatus = !filters.value.workStatus || response.workStatus === filters.value.workStatus
    
    return matchesSearch && matchesYear && matchesStatus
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

const getWorkStatusClass = (status: string): string => {
  const classes = {
    employed: 'bg-green-100 text-green-800',
    entrepreneur: 'bg-purple-100 text-purple-800',
    unemployed: 'bg-red-100 text-red-800',
    continuing_study: 'bg-blue-100 text-blue-800'
  }
  return classes[status as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const getWorkStatusText = (status: string): string => {
  const texts = {
    employed: 'Bekerja',
    entrepreneur: 'Wirausaha',
    unemployed: 'Belum Bekerja',
    continuing_study: 'Melanjutkan Studi'
  }
  return texts[status as keyof typeof texts] || 'Unknown'
}

const getSurveyStatusClass = (status: string): string => {
  return status === 'active'
    ? 'bg-green-100 text-green-800'
    : 'bg-gray-100 text-gray-800'
}

const getSurveyStatusText = (status: string): string => {
  return status === 'active' ? 'Aktif' : 'Selesai'
}

const resetFilters = () => {
  filters.value = {
    search: '',
    graduationYear: '',
    workStatus: ''
  }
}

const toggleSurveyDropdown = (surveyId: string) => {
  activeSurveyDropdown.value = activeSurveyDropdown.value === surveyId ? null : surveyId
}

const viewResponse = (response: any) => {
  console.log('View response:', response)
}

const deleteResponse = (response: any) => {
  if (confirm(`Apakah Anda yakin ingin menghapus respon dari ${response.alumni.name}?`)) {
    const index = responses.value.findIndex(r => r.id === response.id)
    if (index > -1) {
      responses.value.splice(index, 1)
    }
  }
}

const editSurvey = (survey: any) => {
  console.log('Edit survey:', survey)
  activeSurveyDropdown.value = null
}

const toggleSurveyStatus = (survey: any) => {
  survey.status = survey.status === 'active' ? 'completed' : 'active'
  activeSurveyDropdown.value = null
}

const deleteSurvey = (survey: any) => {
  if (confirm(`Apakah Anda yakin ingin menghapus survey "${survey.title}"?`)) {
    const index = surveys.value.findIndex(s => s.id === survey.id)
    if (index > -1) {
      surveys.value.splice(index, 1)
    }
  }
  activeSurveyDropdown.value = null
}

const exportData = () => {
  console.log('Exporting tracer study data...')
}

const saveSurvey = () => {
  const newSurvey = {
    id: Date.now().toString(),
    ...surveyForm.value,
    createdDate: new Date().toISOString().split('T')[0],
    responses: 0,
    status: 'active'
  }
  surveys.value.push(newSurvey)
  closeSurveyModal()
}

const closeSurveyModal = () => {
  showSurveyModal.value = false
  surveyForm.value = {
    title: '',
    description: '',
    target: 'all'
  }
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (!(e.target as Element).closest('.relative')) {
    activeSurveyDropdown.value = null
  }
})
</script>