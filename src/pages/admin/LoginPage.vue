<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
    <!-- Background decorations -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-green-400/20 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-300/10 to-green-300/10 rounded-full blur-3xl"></div>
      
      <!-- Additional floating elements -->
      <div class="absolute top-20 left-20 w-4 h-4 bg-blue-400/30 rounded-full animate-bounce"></div>
      <div class="absolute top-40 right-32 w-3 h-3 bg-green-400/40 rounded-full animate-bounce" style="animation-delay: 0.5s"></div>
      <div class="absolute bottom-32 left-1/3 w-2 h-2 bg-blue-300/50 rounded-full animate-bounce" style="animation-delay: 1s"></div>
      <div class="absolute bottom-20 right-20 w-5 h-5 bg-green-300/30 rounded-full animate-bounce" style="animation-delay: 1.5s"></div>
      
      <!-- Grid pattern -->
      <div class="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
    </div>
    
    <div class="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
      <!-- Logo section with enhanced styling -->
      <div class="flex justify-center mb-8">
        <div class="relative group">
          <div class="absolute inset-0 bg-gradient-to-r from-blue-400 to-green-400 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
          <div class="relative bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-white/20">
            <img class="h-12 w-auto" src="https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20professional%20BKK%20logo%20with%20blue%20and%20green%20colors%20minimalist%20design&image_size=square" alt="BKK Logo" />
          </div>
        </div>
      </div>
      
      <!-- Title section with gradient text -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center px-4 py-2 bg-blue-100/80 backdrop-blur-sm rounded-full text-blue-700 text-sm font-medium mb-4 border border-blue-200/50">
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Admin Portal
        </div>
        <h2 class="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent mb-3">
          Admin Login
        </h2>
        <p class="text-lg text-gray-600 max-w-sm mx-auto leading-relaxed">
          Masuk ke dashboard admin BKK untuk mengelola sistem
        </p>
        <div class="w-24 h-1 bg-gradient-to-r from-blue-400 to-green-400 mx-auto rounded-full mt-4"></div>
      </div>
    </div>

    <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
      <div class="relative group">
        <!-- Card glow effect -->
        <div class="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-green-400/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div class="relative bg-white/90 backdrop-blur-xl py-10 px-8 shadow-2xl rounded-3xl border border-white/20 hover:border-blue-200/50 transition-all duration-300">
          <!-- Form header -->
          <div class="text-center mb-8">
            <div class="inline-flex items-center px-3 py-1 bg-gradient-to-r from-blue-100 to-green-100 rounded-full text-blue-700 text-xs font-medium mb-3">
              <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Secure Login
            </div>
            <h3 class="text-xl font-semibold text-gray-800">Masuk ke Dashboard</h3>
          </div>
          
          <form @submit.prevent="handleLogin" class="space-y-6">
            <!-- Email Field -->
            <div class="space-y-2">
              <label for="email" class="block text-sm font-semibold text-gray-700 flex items-center">
                <svg class="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
                Email Address
              </label>
              <div class="relative group">
                <div class="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-green-400/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <input
                  id="email"
                  v-model="form.email"
                  name="email"
                  type="email"
                  autocomplete="email"
                  required
                  class="relative w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300 hover:border-blue-300 text-gray-800"
                  placeholder="admin@bkk.sch.id"
                />
              </div>
            </div>

            <!-- Password Field -->
            <div class="space-y-2">
              <label for="password" class="block text-sm font-semibold text-gray-700 flex items-center">
                <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Password
              </label>
              <div class="relative group">
                <div class="absolute inset-0 bg-gradient-to-r from-green-400/20 to-blue-400/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <input
                  id="password"
                  v-model="form.password"
                  name="password"
                  :type="showPassword ? 'text' : 'password'"
                  autocomplete="current-password"
                  required
                  class="relative w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all duration-300 hover:border-green-300 text-gray-800 pr-12"
                  placeholder="Masukkan password"
                />
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
                >
                  <EyeIcon v-if="!showPassword" class="h-5 w-5" />
                  <EyeOff v-else class="h-5 w-5" />
                </button>
              </div>
            </div>

            <!-- Remember Me & Forgot Password -->
            <div class="flex items-center justify-between pt-2">
              <div class="flex items-center">
                <div class="relative">
                  <input
                    id="remember-me"
                    v-model="form.rememberMe"
                    name="remember-me"
                    type="checkbox"
                    class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded transition-colors duration-200"
                  />
                  <label for="remember-me" class="ml-3 block text-sm text-gray-700 font-medium">
                    Ingat saya
                  </label>
                </div>
              </div>

              <div class="text-sm">
                <a href="#" class="font-medium text-blue-600 hover:text-blue-500 transition-colors duration-200 flex items-center">
                  <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Lupa password?
                </a>
              </div>
            </div>

            <!-- Submit Button -->
             <div class="pt-2">
               <ShimmerButton
                 type="submit"
                 :disabled="isLoading"
                 :background="'linear-gradient(135deg, #3b82f6 0%, #10b981 100%)'"
                 :border-radius="'12px'"
                 :shimmer-color="'#ffffff'"
                 :shimmer-duration="'2s'"
                 class="w-full py-4 px-6 text-sm font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-shadow duration-300"
                 @click="handleLogin"
               >
                 <div class="flex items-center justify-center">
                   <Lock v-if="!isLoading" class="h-5 w-5 mr-3" aria-hidden="true" />
                   <svg v-else class="animate-spin h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24">
                     <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                     <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                   </svg>
                   <span>{{ isLoading ? 'Memproses...' : 'Masuk ke Dashboard' }}</span>
                   <svg v-if="!isLoading" class="w-4 h-4 ml-3 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                   </svg>
                 </div>
               </ShimmerButton>
             </div>
          </form>

        <!-- Error Message -->
        <div v-if="errorMessage" class="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <div class="flex">
            <TriangleAlert class="h-5 w-5 text-red-400" />
            <div class="ml-3">
              <p class="text-sm text-red-800">{{ errorMessage }}</p>
            </div>
          </div>
        </div>
        </div>
        
        <!-- Demo Credentials -->
        <div class="mt-8 p-6 bg-gradient-to-r from-blue-50/80 to-green-50/80 backdrop-blur-sm rounded-2xl border border-blue-100/50 relative overflow-hidden">
          <!-- Background decoration -->
          <div class="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-200/30 to-green-200/30 rounded-full blur-xl"></div>
          <div class="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-green-200/30 to-blue-200/30 rounded-full blur-lg"></div>
          
          <div class="relative">
            <div class="flex items-center mb-4">
              <div class="p-2 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg mr-3">
                <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 class="text-sm font-semibold text-gray-700">Demo Credentials</h4>
            </div>
            
            <div class="grid grid-cols-1 gap-3 text-sm">
              <div class="flex items-center justify-between p-3 bg-white/60 rounded-xl border border-blue-100/50">
                <span class="text-gray-600 font-medium">Email:</span>
                <code class="text-blue-600 font-mono bg-blue-50 px-2 py-1 rounded text-xs">admin@bkk.sch.id</code>
              </div>
              <div class="flex items-center justify-between p-3 bg-white/60 rounded-xl border border-green-100/50">
                <span class="text-gray-600 font-medium">Password:</span>
                <code class="text-green-600 font-mono bg-green-50 px-2 py-1 rounded text-xs">admin123</code>
              </div>
            </div>
            
            <div class="mt-4 flex items-center text-xs text-gray-500">
              <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Gunakan kredensial di atas untuk akses demo
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { EyeIcon, EyeOff, Lock, TriangleAlert } from 'lucide-vue-next'
import ShimmerButton from '@/components/ui/ShimmerButton.vue'

const router = useRouter()

const form = ref({
  email: '',
  password: '',
  rememberMe: false
})

const showPassword = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')

const handleLogin = async () => {
  isLoading.value = true
  errorMessage.value = ''

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Demo validation
    if (form.value.email === 'admin@bkk.sch.id' && form.value.password === 'admin123') {
      // Store auth token (demo)
      localStorage.setItem('admin_token', 'demo_token_123')
      localStorage.setItem('admin_user', JSON.stringify({
        id: '1',
        name: 'Admin BKK',
        email: form.value.email,
        role: 'admin'
      }))

      // Redirect to dashboard
      router.push('/admin/dashboard')
    } else {
      errorMessage.value = 'Email atau password tidak valid'
    }
  } catch {
     errorMessage.value = 'Terjadi kesalahan saat login. Silakan coba lagi.'
  } finally {
    isLoading.value = false
  }
}
</script>