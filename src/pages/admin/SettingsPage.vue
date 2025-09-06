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
            <h1 class="text-2xl font-bold text-gray-900">Pengaturan</h1>
          </div>
          <button @click="saveSettings" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium">
            Simpan Perubahan
          </button>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- Sidebar Navigation -->
        <div class="lg:col-span-1">
          <nav class="space-y-1">
            <button
              v-for="section in sections"
              :key="section.id"
              @click="activeSection = section.id"
              :class="[
                activeSection === section.id
                  ? 'bg-blue-50 border-blue-500 text-blue-700'
                  : 'border-transparent text-gray-900 hover:bg-gray-50 hover:text-gray-900',
                'group border-l-4 px-3 py-2 flex items-center text-sm font-medium w-full text-left'
              ]"
            >
              <component :is="section.icon" class="h-5 w-5 mr-3" />
              {{ section.name }}
            </button>
          </nav>
        </div>

        <!-- Main Content -->
        <div class="lg:col-span-3">
          <!-- General Settings -->
          <div v-if="activeSection === 'general'" class="space-y-6">
            <div class="bg-white shadow rounded-lg">
              <div class="px-6 py-4 border-b border-gray-200">
                <h3 class="text-lg font-medium text-gray-900">Informasi Umum</h3>
              </div>
              <div class="p-6 space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Nama Sekolah</label>
                    <input
                      v-model="settings.general.schoolName"
                      type="text"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Alamat</label>
                    <input
                      v-model="settings.general.address"
                      type="text"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Nomor Telepon</label>
                    <input
                      v-model="settings.general.phone"
                      type="tel"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      v-model="settings.general.email"
                      type="email"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Deskripsi BKK</label>
                  <textarea
                    v-model="settings.general.description"
                    rows="4"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </div>
              </div>
            </div>
          </div>

          <!-- Email Settings -->
          <div v-if="activeSection === 'email'" class="space-y-6">
            <div class="bg-white shadow rounded-lg">
              <div class="px-6 py-4 border-b border-gray-200">
                <h3 class="text-lg font-medium text-gray-900">Konfigurasi Email</h3>
              </div>
              <div class="p-6 space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">SMTP Host</label>
                    <input
                      v-model="settings.email.smtpHost"
                      type="text"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">SMTP Port</label>
                    <input
                      v-model="settings.email.smtpPort"
                      type="number"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Username</label>
                    <input
                      v-model="settings.email.username"
                      type="text"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
                    <input
                      v-model="settings.email.password"
                      type="password"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div class="flex items-center">
                  <input
                    v-model="settings.email.enableSSL"
                    type="checkbox"
                    class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label class="ml-2 block text-sm text-gray-900">Enable SSL</label>
                </div>
              </div>
            </div>
          </div>

          <!-- Notification Settings -->
          <div v-if="activeSection === 'notifications'" class="space-y-6">
            <div class="bg-white shadow rounded-lg">
              <div class="px-6 py-4 border-b border-gray-200">
                <h3 class="text-lg font-medium text-gray-900">Pengaturan Notifikasi</h3>
              </div>
              <div class="p-6 space-y-6">
                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <div>
                      <h4 class="text-sm font-medium text-gray-900">Notifikasi Lamaran Baru</h4>
                      <p class="text-sm text-gray-500">Terima notifikasi ketika ada lamaran kerja baru</p>
                    </div>
                    <input
                      v-model="settings.notifications.newApplications"
                      type="checkbox"
                      class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                  <div class="flex items-center justify-between">
                    <div>
                      <h4 class="text-sm font-medium text-gray-900">Notifikasi Lowongan Baru</h4>
                      <p class="text-sm text-gray-500">Terima notifikasi ketika ada lowongan kerja baru</p>
                    </div>
                    <input
                      v-model="settings.notifications.newJobs"
                      type="checkbox"
                      class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                  <div class="flex items-center justify-between">
                    <div>
                      <h4 class="text-sm font-medium text-gray-900">Notifikasi Perusahaan Baru</h4>
                      <p class="text-sm text-gray-500">Terima notifikasi ketika ada perusahaan baru mendaftar</p>
                    </div>
                    <input
                      v-model="settings.notifications.newCompanies"
                      type="checkbox"
                      class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                  <div class="flex items-center justify-between">
                    <div>
                      <h4 class="text-sm font-medium text-gray-900">Laporan Mingguan</h4>
                      <p class="text-sm text-gray-500">Terima laporan aktivitas mingguan</p>
                    </div>
                    <input
                      v-model="settings.notifications.weeklyReport"
                      type="checkbox"
                      class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Security Settings -->
          <div v-if="activeSection === 'security'" class="space-y-6">
            <div class="bg-white shadow rounded-lg">
              <div class="px-6 py-4 border-b border-gray-200">
                <h3 class="text-lg font-medium text-gray-900">Keamanan</h3>
              </div>
              <div class="p-6 space-y-6">
                <div>
                  <h4 class="text-sm font-medium text-gray-900 mb-4">Ubah Password</h4>
                  <div class="space-y-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">Password Saat Ini</label>
                      <input
                        v-model="passwordForm.currentPassword"
                        type="password"
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">Password Baru</label>
                      <input
                        v-model="passwordForm.newPassword"
                        type="password"
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">Konfirmasi Password Baru</label>
                      <input
                        v-model="passwordForm.confirmPassword"
                        type="password"
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <button
                      @click="changePassword"
                      class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                    >
                      Ubah Password
                    </button>
                  </div>
                </div>
                <div class="border-t pt-6">
                  <div class="flex items-center justify-between">
                    <div>
                      <h4 class="text-sm font-medium text-gray-900">Two-Factor Authentication</h4>
                      <p class="text-sm text-gray-500">Tambahkan lapisan keamanan ekstra untuk akun Anda</p>
                    </div>
                    <input
                      v-model="settings.security.twoFactorAuth"
                      type="checkbox"
                      class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- System Settings -->
          <div v-if="activeSection === 'system'" class="space-y-6">
            <div class="bg-white shadow rounded-lg">
              <div class="px-6 py-4 border-b border-gray-200">
                <h3 class="text-lg font-medium text-gray-900">Pengaturan Sistem</h3>
              </div>
              <div class="p-6 space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Zona Waktu</label>
                    <select
                      v-model="settings.system.timezone"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Asia/Jakarta">WIB (UTC+7)</option>
                      <option value="Asia/Makassar">WITA (UTC+8)</option>
                      <option value="Asia/Jayapura">WIT (UTC+9)</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Bahasa</label>
                    <select
                      v-model="settings.system.language"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="id">Bahasa Indonesia</option>
                      <option value="en">English</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Format Tanggal</label>
                    <select
                      v-model="settings.system.dateFormat"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Items per Halaman</label>
                    <select
                      v-model="settings.system.itemsPerPage"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="10">10</option>
                      <option value="25">25</option>
                      <option value="50">50</option>
                      <option value="100">100</option>
                    </select>
                  </div>
                </div>
                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <div>
                      <h4 class="text-sm font-medium text-gray-900">Mode Maintenance</h4>
                      <p class="text-sm text-gray-500">Aktifkan mode maintenance untuk sistem</p>
                    </div>
                    <input
                      v-model="settings.system.maintenanceMode"
                      type="checkbox"
                      class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                  <div class="flex items-center justify-between">
                    <div>
                      <h4 class="text-sm font-medium text-gray-900">Auto Backup</h4>
                      <p class="text-sm text-gray-500">Backup otomatis database setiap hari</p>
                    </div>
                    <input
                      v-model="settings.system.autoBackup"
                      type="checkbox"
                      class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  ArrowLeftIcon,
  SettingsIcon,
  MailIcon,
  BellIcon,
  ShieldIcon,
  ServerIcon
} from 'lucide-vue-next'

const activeSection = ref('general')

const sections = ref([
  { id: 'general', name: 'Umum', icon: SettingsIcon },
  { id: 'email', name: 'Email', icon: MailIcon },
  { id: 'notifications', name: 'Notifikasi', icon: BellIcon },
  { id: 'security', name: 'Keamanan', icon: ShieldIcon },
  { id: 'system', name: 'Sistem', icon: ServerIcon }
])

const settings = ref({
  general: {
    schoolName: 'SMK Teknologi Maju',
    address: 'Jl. Pendidikan No. 123, Jakarta',
    phone: '021-12345678',
    email: 'bkk@smkteknologimaju.sch.id',
    description: 'Bursa Kerja Khusus (BKK) SMK Teknologi Maju adalah unit pelaksana yang menyediakan informasi lowongan kerja, pelaksanaan pemasaran, penyaluran dan penempatan tenaga kerja.'
  },
  email: {
    smtpHost: 'smtp.gmail.com',
    smtpPort: 587,
    username: 'bkk@smkteknologimaju.sch.id',
    password: '',
    enableSSL: true
  },
  notifications: {
    newApplications: true,
    newJobs: true,
    newCompanies: true,
    weeklyReport: false
  },
  security: {
    twoFactorAuth: false
  },
  system: {
    timezone: 'Asia/Jakarta',
    language: 'id',
    dateFormat: 'DD/MM/YYYY',
    itemsPerPage: '25',
    maintenanceMode: false,
    autoBackup: true
  }
})

const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const saveSettings = () => {
  console.log('Saving settings:', settings.value)
  // Simulate API call
  alert('Pengaturan berhasil disimpan!')
}

const changePassword = () => {
  if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
    alert('Password baru dan konfirmasi password tidak cocok!')
    return
  }
  
  if (passwordForm.value.newPassword.length < 8) {
    alert('Password baru harus minimal 8 karakter!')
    return
  }
  
  console.log('Changing password...')
  // Simulate API call
  alert('Password berhasil diubah!')
  
  // Reset form
  passwordForm.value = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  }
}
</script>