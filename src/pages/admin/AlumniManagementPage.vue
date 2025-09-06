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
            <h1 class="text-2xl font-bold text-gray-900">Kelola Alumni</h1>
          </div>
          <div class="flex items-center space-x-4">
            <button @click="showAddModal = true" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center">
              <PlusIcon class="h-4 w-4 mr-2" />
              Tambah Alumni
            </button>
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
              placeholder="Cari alumni..."
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Jurusan</label>
            <select
              v-model="filters.major"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Semua Jurusan</option>
              <option value="Teknik Informatika">Teknik Informatika</option>
              <option value="Sistem Informasi">Sistem Informasi</option>
              <option value="Teknik Komputer">Teknik Komputer</option>
              <option value="Manajemen Informatika">Manajemen Informatika</option>
            </select>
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
              <option value="2020">2020</option>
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

      <!-- Alumni Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="alumni in filteredAlumni" :key="alumni.id" class="bg-white rounded-lg shadow hover:shadow-md transition-shadow">
          <div class="p-6">
            <div class="flex items-start justify-between">
              <div class="flex items-center">
                <img :src="alumni.photo" :alt="alumni.name" class="h-16 w-16 rounded-full object-cover" />
                <div class="ml-4">
                  <h3 class="text-lg font-medium text-gray-900">{{ alumni.name }}</h3>
                  <p class="text-sm text-gray-500">{{ alumni.major }}</p>
                  <p class="text-sm text-gray-500">Lulus {{ alumni.graduationYear }}</p>
                </div>
              </div>
              <div class="relative">
                <button @click="toggleDropdown(alumni.id)" class="text-gray-400 hover:text-gray-600">
                  <MoreVerticalIcon class="h-5 w-5" />
                </button>
                <div v-if="activeDropdown === alumni.id" class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border">
                  <div class="py-1">
                    <button @click="editAlumni(alumni)" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                      <EditIcon class="h-4 w-4 inline mr-2" />
                      Edit
                    </button>
                    <button @click="viewProfile(alumni)" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                      <UserIcon class="h-4 w-4 inline mr-2" />
                      Lihat Profil
                    </button>
                    <button @click="sendMessage(alumni)" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                      <MailIcon class="h-4 w-4 inline mr-2" />
                      Kirim Pesan
                    </button>
                    <button @click="deleteAlumni(alumni)" class="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left">
                      <TrashIcon class="h-4 w-4 inline mr-2" />
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="mt-4">
              <div class="flex items-center justify-between">
                <span :class="getWorkStatusClass(alumni.workStatus)" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                  {{ getWorkStatusText(alumni.workStatus) }}
                </span>
                <div class="flex items-center text-sm text-gray-500">
                  <MapPinIcon class="h-4 w-4 mr-1" />
                  {{ alumni.location }}
                </div>
              </div>
            </div>
            
            <div v-if="alumni.currentJob" class="mt-4">
              <div class="text-sm">
                <p class="font-medium text-gray-900">{{ alumni.currentJob.position }}</p>
                <p class="text-gray-500">{{ alumni.currentJob.company }}</p>
              </div>
            </div>
            
            <div class="mt-4 flex items-center justify-between">
              <div class="flex items-center text-sm text-gray-500">
                <CalendarIcon class="h-4 w-4 mr-1" />
                {{ formatDate(alumni.lastUpdate) }}
              </div>
              <div class="flex items-center space-x-2">
                <a v-if="alumni.linkedin" :href="alumni.linkedin" target="_blank" class="text-blue-600 hover:text-blue-500">
                  <LinkedinIcon class="h-4 w-4" />
                </a>
                <a v-if="alumni.email" :href="`mailto:${alumni.email}`" class="text-green-600 hover:text-green-500">
                  <MailIcon class="h-4 w-4" />
                </a>
                <a v-if="alumni.phone" :href="`tel:${alumni.phone}`" class="text-blue-600 hover:text-blue-500">
                  <PhoneIcon class="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredAlumni.length === 0" class="text-center py-12">
        <GraduationCapIcon class="mx-auto h-12 w-12 text-gray-400" />
        <h3 class="mt-2 text-sm font-medium text-gray-900">Tidak ada alumni</h3>
        <p class="mt-1 text-sm text-gray-500">Mulai dengan menambahkan data alumni baru.</p>
        <div class="mt-6">
          <button @click="showAddModal = true" class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
            <PlusIcon class="-ml-1 mr-2 h-5 w-5" />
            Tambah Alumni
          </button>
        </div>
      </div>
    </div>

    <!-- Add/Edit Alumni Modal -->
    <div v-if="showAddModal || editingAlumni" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">
            {{ editingAlumni ? 'Edit Alumni' : 'Tambah Alumni' }}
          </h3>
          <form @submit.prevent="saveAlumni">
            <div class="space-y-4 max-h-96 overflow-y-auto">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                <input
                  v-model="alumniForm.name"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">NIM</label>
                <input
                  v-model="alumniForm.nim"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Jurusan</label>
                <select
                  v-model="alumniForm.major"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Pilih Jurusan</option>
                  <option value="Teknik Informatika">Teknik Informatika</option>
                  <option value="Sistem Informasi">Sistem Informasi</option>
                  <option value="Teknik Komputer">Teknik Komputer</option>
                  <option value="Manajemen Informatika">Manajemen Informatika</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Tahun Lulus</label>
                <select
                  v-model="alumniForm.graduationYear"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Pilih Tahun</option>
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                  <option value="2022">2022</option>
                  <option value="2021">2021</option>
                  <option value="2020">2020</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Status Kerja</label>
                <select
                  v-model="alumniForm.workStatus"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Pilih Status</option>
                  <option value="employed">Bekerja</option>
                  <option value="entrepreneur">Wirausaha</option>
                  <option value="unemployed">Belum Bekerja</option>
                  <option value="continuing_study">Melanjutkan Studi</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  v-model="alumniForm.email"
                  type="email"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">No. Telepon</label>
                <input
                  v-model="alumniForm.phone"
                  type="tel"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
                <input
                  v-model="alumniForm.location"
                  type="text"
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
                {{ editingAlumni ? 'Update' : 'Simpan' }}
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
  UserIcon,
  MailIcon,
  MapPinIcon,
  CalendarIcon,
  PhoneIcon,
  GraduationCapIcon,
  LinkedinIcon,
  UsersIcon,
  TrendingUpIcon,
  BriefcaseIcon,
  AwardIcon
} from 'lucide-vue-next'

const activeDropdown = ref<string | null>(null)
const showAddModal = ref(false)
const editingAlumni = ref<any>(null)

const filters = ref({
  search: '',
  major: '',
  graduationYear: '',
  workStatus: ''
})

const alumniForm = ref({
  name: '',
  nim: '',
  major: '',
  graduationYear: '',
  workStatus: '',
  email: '',
  phone: '',
  location: ''
})

const stats = ref([
  {
    name: 'Total Alumni',
    value: '1,247',
    icon: UsersIcon
  },
  {
    name: 'Alumni Bekerja',
    value: '892',
    icon: BriefcaseIcon
  },
  {
    name: 'Tingkat Kelulusan',
    value: '94%',
    icon: TrendingUpIcon
  },
  {
    name: 'Alumni Berprestasi',
    value: '156',
    icon: AwardIcon
  }
])

const alumni = ref([
  {
    id: '1',
    name: 'Ahmad Rizki Pratama',
    nim: '2020110001',
    major: 'Teknik Informatika',
    graduationYear: '2024',
    workStatus: 'employed',
    email: 'ahmad.rizki@email.com',
    phone: '+62812345678',
    location: 'Jakarta',
    photo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20man%20graduate%20student%20friendly%20smile&image_size=square',
    currentJob: {
      position: 'Frontend Developer',
      company: 'Tech Innovate'
    },
    linkedin: 'https://linkedin.com/in/ahmad-rizki',
    lastUpdate: '2024-01-15'
  },
  {
    id: '2',
    name: 'Sari Dewi Lestari',
    nim: '2019110002',
    major: 'Sistem Informasi',
    graduationYear: '2023',
    workStatus: 'entrepreneur',
    email: 'sari.dewi@email.com',
    phone: '+62812345679',
    location: 'Bandung',
    photo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20woman%20graduate%20student%20confident%20smile&image_size=square',
    currentJob: {
      position: 'CEO',
      company: 'Creative Studio'
    },
    linkedin: 'https://linkedin.com/in/sari-dewi',
    lastUpdate: '2024-01-14'
  },
  {
    id: '3',
    name: 'Budi Santoso',
    nim: '2018110003',
    major: 'Teknik Komputer',
    graduationYear: '2022',
    workStatus: 'employed',
    email: 'budi.santoso@email.com',
    phone: '+62812345680',
    location: 'Surabaya',
    photo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20middle%20aged%20man%20graduate%20engineer%20confident&image_size=square',
    currentJob: {
      position: 'Senior Backend Developer',
      company: 'FinanceCorp Indonesia'
    },
    linkedin: 'https://linkedin.com/in/budi-santoso',
    lastUpdate: '2024-01-13'
  },
  {
    id: '4',
    name: 'Maya Putri',
    nim: '2020110004',
    major: 'Manajemen Informatika',
    graduationYear: '2024',
    workStatus: 'continuing_study',
    email: 'maya.putri@email.com',
    phone: '+62812345681',
    location: 'Yogyakarta',
    photo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20woman%20graduate%20student%20academic%20style&image_size=square',
    currentJob: null,
    linkedin: 'https://linkedin.com/in/maya-putri',
    lastUpdate: '2024-01-12'
  },
  {
    id: '5',
    name: 'Andi Wijaya',
    nim: '2019110005',
    major: 'Teknik Informatika',
    graduationYear: '2023',
    workStatus: 'unemployed',
    email: 'andi.wijaya@email.com',
    phone: '+62812345682',
    location: 'Medan',
    photo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20man%20graduate%20student%20casual%20smart&image_size=square',
    currentJob: null,
    linkedin: 'https://linkedin.com/in/andi-wijaya',
    lastUpdate: '2024-01-11'
  }
])

const filteredAlumni = computed(() => {
  return alumni.value.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(filters.value.search.toLowerCase()) ||
                         person.nim.includes(filters.value.search)
    const matchesMajor = !filters.value.major || person.major === filters.value.major
    const matchesYear = !filters.value.graduationYear || person.graduationYear === filters.value.graduationYear
    const matchesStatus = !filters.value.workStatus || person.workStatus === filters.value.workStatus
    
    return matchesSearch && matchesMajor && matchesYear && matchesStatus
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

const resetFilters = () => {
  filters.value = {
    search: '',
    major: '',
    graduationYear: '',
    workStatus: ''
  }
}

const toggleDropdown = (alumniId: string) => {
  activeDropdown.value = activeDropdown.value === alumniId ? null : alumniId
}

const editAlumni = (person: any) => {
  editingAlumni.value = person
  alumniForm.value = { ...person }
  activeDropdown.value = null
}

const viewProfile = (person: any) => {
  console.log('View profile:', person.name)
  activeDropdown.value = null
}

const sendMessage = (person: any) => {
  console.log('Send message to:', person.email)
  activeDropdown.value = null
}

const deleteAlumni = (person: any) => {
  if (confirm(`Apakah Anda yakin ingin menghapus data ${person.name}?`)) {
    const index = alumni.value.findIndex(a => a.id === person.id)
    if (index > -1) {
      alumni.value.splice(index, 1)
    }
  }
  activeDropdown.value = null
}

const saveAlumni = () => {
  if (editingAlumni.value) {
    // Update existing alumni
    const index = alumni.value.findIndex(a => a.id === editingAlumni.value.id)
    if (index > -1) {
      alumni.value[index] = { ...alumni.value[index], ...alumniForm.value }
    }
  } else {
    // Add new alumni
    const newAlumni = {
      id: Date.now().toString(),
      ...alumniForm.value,
      photo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20graduate%20student%20portrait&image_size=square',
      currentJob: null,
      linkedin: '',
      lastUpdate: new Date().toISOString().split('T')[0]
    }
    alumni.value.push(newAlumni)
  }
  closeModal()
}

const closeModal = () => {
  showAddModal.value = false
  editingAlumni.value = null
  alumniForm.value = {
    name: '',
    nim: '',
    major: '',
    graduationYear: '',
    workStatus: '',
    email: '',
    phone: '',
    location: ''
  }
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (!(e.target as Element).closest('.relative')) {
    activeDropdown.value = null
  }
})
</script>