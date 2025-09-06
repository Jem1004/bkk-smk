<template>
  <header class="bg-gradient-to-r from-green-50 via-white to-green-50 shadow-lg sticky top-0 z-50 backdrop-blur-md border-b border-green-100">
    <!-- Background Pattern -->
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,197,94,0.1)_0%,transparent_50%)] pointer-events-none"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(34,197,94,0.05)_0%,transparent_50%)] pointer-events-none"></div>
    
    <nav class="container-max relative">
      <div class="flex items-center justify-between h-16 px-4">
        <!-- Logo and Brand -->
        <div class="flex items-center space-x-4">
          <router-link to="/" class="flex items-center space-x-3 group">
            <div class="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-green-200 transition-all duration-300 group-hover:scale-105">
              <span class="text-white font-bold text-lg">BKK</span>
            </div>
            <div class="hidden sm:block">
              <TextAnimate
                :children="'BKK SMK'"
                as="h1"
                by="character"
                animation="slideRight"
                :delay="100"
                class="text-xl font-bold bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent"
              />
              <p class="text-xs text-green-600 font-medium">Bursa Kerja Khusus</p>
            </div>
          </router-link>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-2">
          <router-link
            to="/"
            class="text-gray-700 hover:text-green-600 hover:bg-green-50 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 relative group"
            active-class="text-green-600 bg-green-50 shadow-sm"
          >
            <span class="relative z-10">Beranda</span>
            <div class="absolute inset-0 bg-gradient-to-r from-green-500/10 to-green-600/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </router-link>
          <router-link
            to="/lowongan"
            class="text-gray-700 hover:text-green-600 hover:bg-green-50 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 relative group"
            active-class="text-green-600 bg-green-50 shadow-sm"
          >
            <span class="relative z-10">Lowongan Kerja</span>
            <div class="absolute inset-0 bg-gradient-to-r from-green-500/10 to-green-600/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </router-link>
          <router-link
            to="/galeri"
            class="text-gray-700 hover:text-green-600 hover:bg-green-50 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 relative group"
            active-class="text-green-600 bg-green-50 shadow-sm"
          >
            <span class="relative z-10">Galeri</span>
            <div class="absolute inset-0 bg-gradient-to-r from-green-500/10 to-green-600/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </router-link>
          <router-link
            to="/tentang"
            class="text-gray-700 hover:text-green-600 hover:bg-green-50 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 relative group"
            active-class="text-green-600 bg-green-50 shadow-sm"
          >
            <span class="relative z-10">Tentang</span>
            <div class="absolute inset-0 bg-gradient-to-r from-green-500/10 to-green-600/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </router-link>
          <router-link
            to="/kontak"
            class="text-gray-700 hover:text-green-600 hover:bg-green-50 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 relative group"
            active-class="text-green-600 bg-green-50 shadow-sm"
          >
            <span class="relative z-10">Kontak</span>
            <div class="absolute inset-0 bg-gradient-to-r from-green-500/10 to-green-600/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </router-link>
          <router-link
            to="/tracer-study"
            class="text-gray-700 hover:text-green-600 hover:bg-green-50 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 relative group"
            active-class="text-green-600 bg-green-50 shadow-sm"
          >
            <span class="relative z-10">Tracer Study</span>
            <div class="absolute inset-0 bg-gradient-to-r from-green-500/10 to-green-600/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </router-link>
        </div>

        <!-- CTA Button -->
        <div class="hidden md:flex items-center space-x-4">
          <ShimmerButton
            :shimmer-color="'#22c55e'"
            :background="'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'"
            :border-radius="'12px'"
            class="text-white font-medium text-sm px-6 py-2.5 shadow-lg hover:shadow-green-200 transition-all duration-300"
            @click="$router.push('/admin/login')"
          >
            <span class="flex items-center space-x-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>Login Admin</span>
            </span>
          </ShimmerButton>
        </div>

        <!-- Mobile Menu Button -->
        <div class="md:hidden">
          <button
            @click="toggleMobileMenu"
            class="text-gray-700 hover:text-green-600 focus:outline-none focus:text-green-600 p-2 rounded-lg hover:bg-green-50 transition-all duration-300"
          >
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                v-if="!isMobileMenuOpen"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
              <path
                v-else
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div v-if="isMobileMenuOpen" class="md:hidden border-t border-green-100 bg-gradient-to-b from-white to-green-50/50">
        <div class="px-4 pt-3 pb-4 space-y-2">
          <router-link
            to="/"
            class="block px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-green-50 font-medium transition-all duration-300 rounded-xl"
            @click="closeMobileMenu"
          >
            Beranda
          </router-link>
          <router-link
            to="/lowongan"
            class="block px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-green-50 font-medium transition-all duration-300 rounded-xl"
            @click="closeMobileMenu"
          >
            Lowongan Kerja
          </router-link>
          <router-link
            to="/galeri"
            class="block px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-green-50 font-medium transition-all duration-300 rounded-xl"
            @click="closeMobileMenu"
          >
            Galeri
          </router-link>
          <router-link
            to="/tentang"
            class="block px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-green-50 font-medium transition-all duration-300 rounded-xl"
            @click="closeMobileMenu"
          >
            Tentang
          </router-link>
          <router-link
            to="/kontak"
            class="block px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-green-50 font-medium transition-all duration-300 rounded-xl"
            @click="closeMobileMenu"
          >
            Kontak
          </router-link>
          <router-link
            to="/tracer-study"
            class="block px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-green-50 font-medium transition-all duration-300 rounded-xl"
            @click="closeMobileMenu"
          >
            Tracer Study
          </router-link>
          <div class="pt-2 mt-2 border-t border-green-100">
            <button
              @click="$router.push('/admin/login'); closeMobileMenu()"
              class="w-full bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-3 rounded-xl font-medium hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-green-200 flex items-center justify-center space-x-2"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>Login Admin</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TextAnimate from '@/components/ui/TextAnimate.vue'
import ShimmerButton from '@/components/ui/ShimmerButton.vue'

const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}
</script>