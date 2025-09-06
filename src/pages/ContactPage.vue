<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-emerald-600 via-green-600 to-teal-600 text-white overflow-hidden">
      <!-- Background Effects -->
      <div class="absolute inset-0">
        <div class="absolute inset-0 bg-gradient-to-br from-emerald-600/90 via-green-600/90 to-teal-600/90"></div>
        <div class="absolute top-0 left-0 w-full h-full">
          <div class="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
          <div class="absolute top-40 right-32 w-24 h-24 bg-emerald-300/20 rounded-full blur-lg animate-bounce"></div>
          <div class="absolute bottom-32 left-1/4 w-40 h-40 bg-teal-300/15 rounded-full blur-2xl animate-pulse"></div>
          <div class="absolute bottom-20 right-20 w-28 h-28 bg-green-300/20 rounded-full blur-xl animate-bounce"></div>
        </div>
      </div>
      
      <div class="relative container-max section-padding py-20">
        <div class="text-center">
          <div class="inline-block mb-6">
            <h1 class="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-emerald-100 to-teal-100 bg-clip-text text-transparent">
              Hubungi <span class="text-emerald-200">Kami</span>
            </h1>
            <div class="h-1 w-32 bg-gradient-to-r from-emerald-300 to-teal-300 mx-auto mt-4 rounded-full"></div>
          </div>
          <p class="text-xl md:text-2xl text-emerald-100 max-w-4xl mx-auto leading-relaxed mb-8">
            Kami siap membantu Anda dalam perjalanan karir. Jangan ragu untuk menghubungi tim BKK kami.
          </p>
          <div class="flex justify-center space-x-4">
            <div class="px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
              <span class="text-emerald-100 font-medium">📞 Konsultasi Gratis</span>
            </div>
            <div class="px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
              <span class="text-emerald-100 font-medium">💬 Respon Cepat</span>
            </div>
            <div class="px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
              <span class="text-emerald-100 font-medium">🎯 Solusi Tepat</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Content -->
    <section class="section-padding bg-white relative overflow-hidden">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-5">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 2px 2px, rgb(34 197 94) 1px, transparent 0); background-size: 40px 40px;"></div>
      </div>
      
      <div class="container-max relative">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <!-- Contact Form -->
          <div class="bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/30 rounded-3xl shadow-2xl p-8 md:p-10 border border-emerald-100 relative overflow-hidden">
            <!-- Form Background Glow -->
            <div class="absolute top-0 left-0 w-full h-full">
              <div class="absolute top-10 right-10 w-32 h-32 bg-emerald-300/10 rounded-full blur-2xl animate-pulse"></div>
              <div class="absolute bottom-10 left-10 w-40 h-40 bg-teal-300/10 rounded-full blur-3xl animate-pulse"></div>
            </div>
            
            <div class="relative">
              <div class="text-center mb-8">
                <h2 class="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4">
                  Kirim Pesan
                </h2>
                <div class="h-1 w-24 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full"></div>
                <p class="text-gray-600 mt-4">Kami akan merespon dalam 24 jam</p>
              </div>
            
              <form @submit.prevent="submitForm" class="space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div class="group">
                    <label for="firstName" class="block text-sm font-semibold text-gray-700 mb-3">
                      Nama Depan *
                    </label>
                    <div class="relative">
                      <input
                        type="text"
                        id="firstName"
                        v-model="form.firstName"
                        required
                        class="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-white/80 backdrop-blur-sm group-hover:border-emerald-300"
                        placeholder="Masukkan nama depan"
                      >
                      <div class="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                    </div>
                  </div>
                  <div class="group">
                    <label for="lastName" class="block text-sm font-semibold text-gray-700 mb-3">
                      Nama Belakang *
                    </label>
                    <div class="relative">
                      <input
                        type="text"
                        id="lastName"
                        v-model="form.lastName"
                        required
                        class="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-white/80 backdrop-blur-sm group-hover:border-emerald-300"
                        placeholder="Masukkan nama belakang"
                      >
                      <div class="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                    </div>
                  </div>
                </div>

                <div class="group">
                  <label for="email" class="block text-sm font-semibold text-gray-700 mb-3">
                    Email *
                  </label>
                  <div class="relative">
                    <input
                      type="email"
                      id="email"
                      v-model="form.email"
                      required
                      class="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-white/80 backdrop-blur-sm group-hover:border-emerald-300"
                      placeholder="nama@email.com"
                    >
                    <div class="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                  </div>
                </div>

                <div class="group">
                  <label for="phone" class="block text-sm font-semibold text-gray-700 mb-3">
                    Nomor Telepon
                  </label>
                  <div class="relative">
                    <input
                      type="tel"
                      id="phone"
                      v-model="form.phone"
                      class="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-white/80 backdrop-blur-sm group-hover:border-emerald-300"
                      placeholder="08xxxxxxxxxx"
                    >
                    <div class="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                  </div>
                </div>

                <div class="group">
                  <label for="subject" class="block text-sm font-semibold text-gray-700 mb-3">
                    Subjek *
                  </label>
                  <div class="relative">
                    <select
                      id="subject"
                      v-model="form.subject"
                      required
                      class="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-white/80 backdrop-blur-sm group-hover:border-emerald-300 appearance-none"
                    >
                      <option value="">Pilih subjek</option>
                      <option value="job-inquiry">💼 Pertanyaan Lowongan Kerja</option>
                      <option value="career-guidance">🎯 Bimbingan Karir</option>
                      <option value="partnership">🤝 Kemitraan Industri</option>
                      <option value="alumni-info">🎓 Informasi Alumni</option>
                      <option value="general">❓ Pertanyaan Umum</option>
                      <option value="other">📝 Lainnya</option>
                    </select>
                    <div class="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                      <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </div>
                    <div class="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                  </div>
                </div>

                <div class="group">
                  <label for="message" class="block text-sm font-semibold text-gray-700 mb-3">
                    Pesan *
                  </label>
                  <div class="relative">
                    <textarea
                      id="message"
                      v-model="form.message"
                      required
                      rows="6"
                      class="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 bg-white/80 backdrop-blur-sm group-hover:border-emerald-300 resize-vertical"
                      placeholder="Tulis pesan Anda di sini..."
                    ></textarea>
                    <div class="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                  </div>
                </div>

                <div class="flex items-start group">
                  <div class="relative">
                    <input
                      type="checkbox"
                      id="privacy"
                      v-model="form.agreePrivacy"
                      required
                      class="mt-1 h-5 w-5 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded-lg transition-all duration-300"
                    >
                  </div>
                  <label for="privacy" class="ml-4 text-sm text-gray-600 leading-relaxed">
                    Saya setuju dengan <a href="#" class="text-emerald-600 hover:text-emerald-700 font-medium underline decoration-emerald-300 hover:decoration-emerald-500 transition-colors">kebijakan privasi</a> dan penggunaan data pribadi untuk keperluan komunikasi.
                  </label>
                </div>

                <button
                  type="submit"
                  :disabled="isSubmitting"
                  class="group relative w-full px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  <div class="absolute inset-0 bg-gradient-to-r from-emerald-700 to-teal-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span v-if="isSubmitting" class="relative flex items-center justify-center">
                    <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Mengirim...
                  </span>
                  <span v-else class="relative flex items-center justify-center">
                    <span class="mr-2">📤</span>
                    Kirim Pesan
                  </span>
                </button>
              </form>
            </div>
          </div>

          <!-- Contact Information -->
          <div class="space-y-8">
            <!-- Contact Details -->
            <div class="bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/30 rounded-3xl shadow-2xl p-8 border border-emerald-100 relative overflow-hidden">
              <!-- Background Glow -->
              <div class="absolute top-0 left-0 w-full h-full">
                <div class="absolute top-10 left-10 w-32 h-32 bg-emerald-300/10 rounded-full blur-2xl animate-pulse"></div>
                <div class="absolute bottom-10 right-10 w-40 h-40 bg-teal-300/10 rounded-full blur-3xl animate-pulse"></div>
              </div>
              
              <div class="relative">
                <div class="text-center mb-8">
                  <h2 class="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4">
                    Informasi Kontak
                  </h2>
                  <div class="h-1 w-24 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full"></div>
                </div>
              
                <div class="space-y-6">
                  <div class="flex items-start space-x-4">
                    <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      </svg>
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-900 mb-1">Alamat</h3>
                      <p class="text-gray-600">
                        Jl. Mahar Martanegara No. 48<br>
                        Leuwigajah, Cimahi Selatan<br>
                        Kota Cimahi, Jawa Barat 40533
                      </p>
                    </div>
                  </div>

                  <div class="flex items-start space-x-4">
                    <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                      </svg>
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-900 mb-1">Telepon</h3>
                      <p class="text-gray-600">
                        <a href="tel:+622266633344" class="hover:text-primary-600">(022) 6663-3344</a><br>
                        <a href="tel:+6281234567890" class="hover:text-primary-600">0812-3456-7890</a>
                      </p>
                    </div>
                  </div>

                  <div class="flex items-start space-x-4">
                    <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                      </svg>
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-900 mb-1">Email</h3>
                      <p class="text-gray-600">
                        <a href="mailto:bkk@smkn1cimahi.sch.id" class="hover:text-primary-600">bkk@smkn1cimahi.sch.id</a><br>
                        <a href="mailto:info@smkn1cimahi.sch.id" class="hover:text-primary-600">info@smkn1cimahi.sch.id</a>
                      </p>
                    </div>
                  </div>

                  <div class="flex items-start space-x-4">
                    <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-900 mb-1">Jam Operasional</h3>
                      <p class="text-gray-600">
                        Senin - Jumat: 07:30 - 16:00<br>
                        Sabtu: 07:30 - 12:00<br>
                        Minggu: Tutup
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Social Media -->
            <div class="bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/30 rounded-3xl shadow-2xl p-8 border border-emerald-100 relative overflow-hidden">
              <!-- Background Glow -->
              <div class="absolute top-0 left-0 w-full h-full">
                <div class="absolute top-10 right-10 w-32 h-32 bg-emerald-300/10 rounded-full blur-2xl animate-pulse"></div>
                <div class="absolute bottom-10 left-10 w-40 h-40 bg-teal-300/10 rounded-full blur-3xl animate-pulse"></div>
              </div>
              
              <div class="relative">
                <div class="text-center mb-8">
                  <h2 class="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4">
                    Ikuti Kami
                  </h2>
                  <div class="h-1 w-24 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full"></div>
                  <p class="text-gray-600 mt-4">Tetap terhubung dengan update terbaru</p>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                  <a href="#" class="group flex items-center space-x-3 p-4 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
                    <div class="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <svg class="w-6 h-6 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
                    </svg>
                    <span class="font-medium relative z-10">Twitter</span>
                  </a>
                  
                  <a href="#" class="group flex items-center space-x-3 p-4 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
                    <div class="absolute inset-0 bg-gradient-to-br from-blue-700 to-blue-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <svg class="w-6 h-6 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
                    </svg>
                    <span class="font-medium relative z-10">LinkedIn</span>
                  </a>
                  
                  <a href="#" class="group flex items-center space-x-3 p-4 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
                    <div class="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <svg class="w-6 h-6 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
                    </svg>
                    <span class="font-medium relative z-10">Facebook</span>
                  </a>
                  
                  <a href="#" class="group flex items-center space-x-3 p-4 bg-gradient-to-br from-pink-500 to-rose-600 text-white rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
                    <div class="absolute inset-0 bg-gradient-to-br from-pink-600 to-rose-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <svg class="w-6 h-6 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"></path>
                    </svg>
                    <span class="font-medium relative z-10">Pinterest</span>
                  </a>
                </div>
              </div>
            </div>

            <!-- Map -->
            <div class="bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/30 rounded-3xl shadow-2xl p-8 border border-emerald-100 relative overflow-hidden">
              <!-- Background Glow -->
              <div class="absolute top-0 left-0 w-full h-full">
                <div class="absolute top-10 left-10 w-32 h-32 bg-emerald-300/10 rounded-full blur-2xl animate-pulse"></div>
                <div class="absolute bottom-10 right-10 w-40 h-40 bg-teal-300/10 rounded-full blur-3xl animate-pulse"></div>
              </div>
              
              <div class="relative">
                <div class="text-center mb-8">
                  <h2 class="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4">
                    Lokasi Kami
                  </h2>
                  <div class="h-1 w-24 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full"></div>
                  <p class="text-gray-600 mt-4">Kunjungi kami untuk konsultasi langsung</p>
                </div>
                
                <div class="aspect-video bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center border-2 border-emerald-200/50 relative overflow-hidden">
                  <!-- Map Background Pattern -->
                  <div class="absolute inset-0 opacity-10">
                    <div class="absolute inset-0" style="background-image: radial-gradient(circle at 2px 2px, rgb(34 197 94) 1px, transparent 0); background-size: 20px 20px;"></div>
                  </div>
                  
                  <div class="text-center text-emerald-700 relative z-10">
                    <div class="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      </svg>
                    </div>
                    <h3 class="text-xl font-bold mb-2">📍 Peta Lokasi</h3>
                    <p class="text-lg font-semibold">SMK Negeri 1 Cimahi</p>
                    <p class="text-sm mt-2 opacity-80">Jl. Mahar Martanegara No. 48</p>
                    <p class="text-sm opacity-80">Leuwigajah, Cimahi Selatan</p>
                    
                    <div class="mt-6">
                      <button class="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                        🗺️ Buka di Google Maps
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Form data
const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  agreePrivacy: false
})

const isSubmitting = ref(false)

// Form submission
const submitForm = async () => {
  isSubmitting.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Show success message
    alert('Pesan Anda berhasil dikirim! Tim BKK akan menghubungi Anda segera.')
    
    // Reset form
    form.value = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      agreePrivacy: false
    }
  } catch {
    alert('Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.')
  } finally {
    isSubmitting.value = false
  }
}
</script>