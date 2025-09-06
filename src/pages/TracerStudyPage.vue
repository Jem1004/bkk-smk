<template>
  <div class="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 relative overflow-hidden">
    <!-- Background Effects -->
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,197,94,0.1)_0%,transparent_50%)] pointer-events-none"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(34,197,94,0.05)_0%,transparent_50%)] pointer-events-none"></div>
    
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white overflow-hidden">
      <!-- Decorative Elements -->
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.1)_0%,transparent_50%)] pointer-events-none"></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.05)_0%,transparent_50%)] pointer-events-none"></div>
      
      <!-- Floating Elements -->
      <div class="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse"></div>
      <div class="absolute bottom-20 right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      
      <div class="container mx-auto px-4 py-20 relative z-10">
        <div class="text-center max-w-4xl mx-auto">
          <div class="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-green-100 text-sm font-medium mb-6 border border-white/20">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Alumni Tracking System
          </div>
          
          <h1 class="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-green-100 to-white bg-clip-text text-transparent leading-tight">
            Tracer Study
          </h1>
          
          <p class="text-xl md:text-2xl text-green-100 max-w-3xl mx-auto mb-8 leading-relaxed">
            Pantau perkembangan karir alumni dan berikan masukan untuk peningkatan kualitas pendidikan
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button @click="activeTab = 'survey'" class="px-8 py-4 bg-white text-green-700 rounded-xl font-semibold hover:bg-green-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Isi Survey Alumni
            </button>
            <button @click="activeTab = 'statistics'" class="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20">
              Lihat Statistik
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Navigation Tabs -->
    <section class="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-40 border-b border-green-100">
      <div class="container mx-auto px-4">
        <div class="flex space-x-2 overflow-x-auto py-4">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'px-6 py-3 rounded-xl font-medium text-sm whitespace-nowrap transition-all duration-300 relative group',
              activeTab === tab.id
                ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-200'
                : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
            ]"
          >
            <span class="relative z-10">{{ tab.name }}</span>
            <div v-if="activeTab !== tab.id" class="absolute inset-0 bg-gradient-to-r from-green-500/10 to-green-600/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </section>

    <!-- Tab Content -->
    <section class="py-16 relative">
      <div class="container mx-auto px-4">
        <!-- Survey Form Tab -->
        <div v-if="activeTab === 'survey'" class="space-y-8">
          <div class="text-center mb-8">
            <div class="inline-flex items-center px-4 py-2 bg-green-100 rounded-full text-green-700 text-sm font-medium mb-4">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Survey Alumni
            </div>
            <h2 class="text-3xl font-bold bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent mb-4">Formulir Tracer Study</h2>
            <p class="text-xl text-gray-600 max-w-2xl mx-auto">
              Bantu kami meningkatkan kualitas pendidikan dengan mengisi survey tracer study
            </p>
          </div>

          <div class="max-w-4xl mx-auto">
            <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-green-100 p-8">
              <form @submit.prevent="submitSurvey" class="space-y-8">
                <!-- Personal Information -->
                <div class="bg-gradient-to-r from-green-50 to-green-100/50 rounded-xl p-6 border border-green-200">
                  <h3 class="text-xl font-semibold text-green-800 mb-6 flex items-center">
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Informasi Personal
                  </h3>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="space-y-2">
                      <label for="fullName" class="block text-sm font-semibold text-gray-700">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        v-model="surveyForm.fullName"
                        required
                        class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                        placeholder="Masukkan nama lengkap"
                      >
                    </div>
                    <div class="space-y-2">
                      <label for="graduationYear" class="block text-sm font-semibold text-gray-700">
                        Tahun Lulus *
                      </label>
                      <select
                        id="graduationYear"
                        v-model="surveyForm.graduationYear"
                        required
                        class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                      >
                        <option value="">Pilih tahun lulus</option>
                        <option v-for="year in graduationYears" :key="year" :value="year">
                          {{ year }}
                        </option>
                      </select>
                    </div>
                    <div class="space-y-2">
                      <label for="major" class="block text-sm font-semibold text-gray-700">
                        Jurusan *
                      </label>
                      <select
                        id="major"
                        v-model="surveyForm.major"
                        required
                        class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                      >
                        <option value="">Pilih jurusan</option>
                        <option v-for="major in majors" :key="major" :value="major">
                          {{ major }}
                        </option>
                      </select>
                    </div>
                    <div class="space-y-2">
                      <label for="email" class="block text-sm font-semibold text-gray-700">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        v-model="surveyForm.email"
                        required
                        class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                        placeholder="nama@email.com"
                      >
                    </div>
                    <div class="space-y-2">
                      <label for="phone" class="block text-sm font-semibold text-gray-700">
                        Nomor Telepon *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        v-model="surveyForm.phone"
                        required
                        class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                        placeholder="08xxxxxxxxxx"
                      >
                    </div>
                    <div class="space-y-2">
                      <label for="linkedin" class="block text-sm font-semibold text-gray-700">
                        LinkedIn Profile
                      </label>
                      <input
                        type="url"
                        id="linkedin"
                        v-model="surveyForm.linkedin"
                        class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                        placeholder="https://linkedin.com/in/username"
                      >
                    </div>
                  </div>
                </div>

                <!-- Employment Status -->
                <div class="bg-gradient-to-r from-purple-50 to-purple-100/50 rounded-xl p-6 border border-purple-200">
                  <h3 class="text-xl font-semibold text-purple-800 mb-6 flex items-center">
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6z" />
                    </svg>
                    Status Pekerjaan
                  </h3>
                  <div class="space-y-6">
                    <div>
                      <label class="block text-sm font-semibold text-gray-700 mb-3">
                        Status saat ini *
                      </label>
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <label v-for="status in employmentStatuses" :key="status.value" class="flex items-center p-3 border border-gray-200 rounded-xl hover:bg-white/50 transition-all duration-300 cursor-pointer">
                          <input
                            type="radio"
                            :value="status.value"
                            v-model="surveyForm.employmentStatus"
                            class="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300"
                          >
                          <span class="ml-3 text-gray-700 font-medium">{{ status.label }}</span>
                        </label>
                      </div>
                    </div>

                    <div v-if="surveyForm.employmentStatus === 'employed'" class="space-y-6">
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="space-y-2">
                          <label for="company" class="block text-sm font-semibold text-gray-700">
                            Nama Perusahaan *
                          </label>
                          <input
                            type="text"
                            id="company"
                            v-model="surveyForm.company"
                            class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                            placeholder="Nama perusahaan"
                          >
                        </div>
                        <div class="space-y-2">
                          <label for="position" class="block text-sm font-semibold text-gray-700">
                            Posisi/Jabatan *
                          </label>
                          <input
                            type="text"
                            id="position"
                            v-model="surveyForm.position"
                            class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                            placeholder="Posisi/jabatan"
                          >
                        </div>
                        <div class="space-y-2">
                          <label for="industry" class="block text-sm font-semibold text-gray-700">
                            Bidang Industri *
                          </label>
                          <select
                            id="industry"
                            v-model="surveyForm.industry"
                            class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                          >
                            <option value="">Pilih bidang industri</option>
                            <option v-for="industry in industries" :key="industry" :value="industry">
                              {{ industry }}
                            </option>
                          </select>
                        </div>
                        <div class="space-y-2">
                          <label for="salaryRange" class="block text-sm font-semibold text-gray-700">
                            Range Gaji
                          </label>
                          <select
                            id="salaryRange"
                            v-model="surveyForm.salaryRange"
                            class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                          >
                            <option value="">Pilih range gaji</option>
                            <option v-for="range in salaryRanges" :key="range" :value="range">
                              {{ range }}
                            </option>
                          </select>
                        </div>
                        <div class="space-y-2">
                          <label for="workLocation" class="block text-sm font-semibold text-gray-700">
                            Lokasi Kerja
                          </label>
                          <input
                            type="text"
                            id="workLocation"
                            v-model="surveyForm.workLocation"
                            class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                            placeholder="Kota, Provinsi"
                          >
                        </div>
                        <div class="space-y-2">
                          <label for="workType" class="block text-sm font-semibold text-gray-700">
                            Tipe Pekerjaan
                          </label>
                          <select
                            id="workType"
                            v-model="surveyForm.workType"
                            class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                          >
                            <option value="">Pilih tipe pekerjaan</option>
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Contract">Contract</option>
                            <option value="Freelance">Freelance</option>
                            <option value="Remote">Remote</option>
                            <option value="Hybrid">Hybrid</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-3">
                          Seberapa relevan pekerjaan Anda dengan jurusan yang dipelajari? *
                        </label>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <label v-for="relevance in jobRelevances" :key="relevance.value" class="flex items-center p-3 border border-gray-200 rounded-xl hover:bg-white/50 transition-all duration-300 cursor-pointer">
                            <input
                              type="radio"
                              :value="relevance.value"
                              v-model="surveyForm.jobRelevance"
                              class="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300"
                            >
                            <span class="ml-3 text-gray-700 font-medium">{{ relevance.label }}</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Education Evaluation -->
                <div class="bg-gradient-to-r from-orange-50 to-orange-100/50 rounded-xl p-6 border border-orange-200">
                  <h3 class="text-xl font-semibold text-orange-800 mb-6 flex items-center">
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    Evaluasi Pendidikan
                  </h3>
                  
                  <div class="space-y-6">
                    <div>
                      <label class="block text-sm font-semibold text-gray-700 mb-4">
                        Seberapa puas Anda dengan kualitas pendidikan yang diterima? *
                      </label>
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <label v-for="rating in satisfactionRatings" :key="rating.value" class="flex items-center p-3 border border-gray-200 rounded-xl hover:bg-white/50 transition-all duration-300 cursor-pointer">
                          <input
                            type="radio"
                            :value="rating.value"
                            v-model="surveyForm.educationSatisfaction"
                            class="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300"
                          >
                          <span class="ml-3 text-gray-700 font-medium">{{ rating.label }}</span>
                        </label>
                      </div>
                    </div>

                    <div class="space-y-2">
                      <label for="suggestions" class="block text-sm font-semibold text-gray-700">
                        Saran untuk peningkatan kualitas pendidikan
                      </label>
                      <textarea
                        id="suggestions"
                        v-model="surveyForm.suggestions"
                        rows="4"
                        class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm resize-none"
                        placeholder="Berikan saran Anda untuk peningkatan kualitas pendidikan..."
                      ></textarea>
                    </div>

                    <div>
                      <label class="block text-sm font-semibold text-gray-700 mb-4">
                        Apakah Anda merekomendasikan sekolah ini kepada orang lain? *
                      </label>
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <label v-for="recommendation in recommendations" :key="recommendation.value" class="flex items-center p-3 border border-gray-200 rounded-xl hover:bg-white/50 transition-all duration-300 cursor-pointer">
                          <input
                            type="radio"
                            :value="recommendation.value"
                            v-model="surveyForm.recommendation"
                            class="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300"
                          >
                          <span class="ml-3 text-gray-700 font-medium">{{ recommendation.label }}</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="text-center pt-8 relative">
                  <!-- Decorative elements -->
                  <div class="absolute -top-4 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent opacity-50"></div>
                  
                  <ShimmerButton
                    type="submit"
                    :shimmer-color="'#10b981'"
                    :background="'linear-gradient(135deg, #059669 0%, #10b981 100%)'"
                    :border-radius="'1rem'"
                    class-name="px-12 py-4 text-white font-semibold text-lg shadow-2xl hover:shadow-green-500/25 transition-all duration-300"
                  >
                    <div class="flex items-center space-x-2">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      <span>Kirim Survey</span>
                      <svg class="w-4 h-4 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4" />
                      </svg>
                    </div>
                  </ShimmerButton>
                  
                  <div class="mt-4 flex items-center justify-center space-x-2 text-sm text-gray-500">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <span>Data Anda akan dijaga kerahasiaannya</span>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        <!-- Statistics Tab -->
        <div v-if="activeTab === 'statistics'" class="space-y-8 relative">
          <!-- Background decorations -->
          <div class="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-green-50/30 rounded-3xl"></div>
          <div class="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-blue-200/20 to-green-200/20 rounded-full blur-3xl"></div>
          <div class="absolute bottom-10 left-10 w-24 h-24 bg-gradient-to-br from-green-200/20 to-blue-200/20 rounded-full blur-2xl"></div>
          
          <div class="text-center mb-8 relative z-10">
            <div class="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-700 text-sm font-medium mb-4">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Statistik Alumni
            </div>
            <h2 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-4">Data Tracer Study</h2>
            <p class="text-xl text-gray-600 max-w-2xl mx-auto">
              Data dan analisis perkembangan karir alumni berdasarkan tracer study
            </p>
            <div class="w-24 h-1 bg-gradient-to-r from-blue-400 to-green-400 mx-auto rounded-full mt-4"></div>
          </div>

          <!-- Key Statistics -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 relative z-10">
            <div v-for="stat in keyStats" :key="stat.id" class="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/20 hover:border-green-200/50 transform hover:-translate-y-2 p-6 text-center">
              <!-- Card glow effect -->
              <div class="absolute inset-0 bg-gradient-to-br from-green-400/10 to-blue-400/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <!-- Icon background -->
              <div class="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-green-100 to-blue-100 rounded-xl flex items-center justify-center opacity-50">
                <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              
              <div class="relative z-10">
                <div class="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300">{{ stat.value }}</div>
                <div class="text-gray-600 font-medium">{{ stat.label }}</div>
              </div>
              
              <!-- Bottom accent -->
              <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-blue-400 rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          </div>

          <!-- Employment Rate Chart -->
          <div class="bg-white rounded-lg shadow-sm p-8">
            <h3 class="text-xl font-bold text-gray-900 mb-6">Tingkat Penyerapan Kerja</h3>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <div class="space-y-4">
                  <div v-for="employment in employmentData" :key="employment.year" class="flex items-center justify-between">
                    <span class="text-gray-700">{{ employment.year }}</span>
                    <div class="flex items-center space-x-3">
                      <div class="w-32 bg-gray-200 rounded-full h-3">
                        <div 
                          class="h-3 rounded-full transition-all duration-500"
                          :style="{ width: employment.percentage + '%', backgroundColor: '#2563eb' }"
                        ></div>
                      </div>
                      <span class="text-sm font-medium text-gray-900 w-12">{{ employment.percentage }}%</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="bg-gray-50 rounded-lg p-6">
                <h4 class="font-semibold text-gray-900 mb-4">Rata-rata Waktu Mendapat Kerja</h4>
                <div class="text-3xl font-bold text-primary-600 mb-2">3.2 bulan</div>
                <p class="text-gray-600 text-sm">Setelah lulus dari sekolah</p>
              </div>
            </div>
          </div>

          <!-- Industry Distribution -->
          <div class="bg-white rounded-lg shadow-sm p-8">
            <h3 class="text-xl font-bold text-gray-900 mb-6">Distribusi Industri</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div v-for="industry in industryDistribution" :key="industry.name" class="text-center">
                <div class="w-24 h-24 mx-auto mb-3 relative">
                  <svg class="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      class="text-gray-200"
                      stroke="currentColor"
                      stroke-width="3"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      class="text-primary-600"
                      stroke="currentColor"
                      stroke-width="3"
                      fill="none"
                      stroke-linecap="round"
                      :stroke-dasharray="`${industry.percentage}, 100`"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div class="absolute inset-0 flex items-center justify-center">
                    <span class="text-lg font-bold text-gray-900">{{ industry.percentage }}%</span>
                  </div>
                </div>
                <h4 class="font-medium text-gray-900">{{ industry.name }}</h4>
                <p class="text-sm text-gray-600">{{ industry.count }} alumni</p>
              </div>
            </div>
          </div>

          <!-- Salary Distribution -->
          <div class="bg-white rounded-lg shadow-sm p-8">
            <h3 class="text-xl font-bold text-gray-900 mb-6">Distribusi Gaji</h3>
            <div class="space-y-4">
              <div v-for="salary in salaryDistribution" :key="salary.range" class="flex items-center justify-between">
                <span class="text-gray-700 w-40">{{ salary.range }}</span>
                <div class="flex items-center space-x-3 flex-1">
                  <div class="flex-1 bg-gray-200 rounded-full h-4">
                    <div 
                      class="bg-green-500 h-4 rounded-full transition-all duration-500"
                      :style="{ width: salary.percentage + '%' }"
                    ></div>
                  </div>
                  <span class="text-sm font-medium text-gray-900 w-12">{{ salary.percentage }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Alumni Stories Tab -->
        <div v-if="activeTab === 'stories'" class="space-y-8 relative">
          <!-- Background decorations -->
          <div class="absolute inset-0 bg-gradient-to-br from-purple-50/30 via-transparent to-green-50/30 rounded-3xl"></div>
          <div class="absolute top-20 right-20 w-40 h-40 bg-gradient-to-br from-purple-200/20 to-green-200/20 rounded-full blur-3xl"></div>
          <div class="absolute bottom-20 left-20 w-32 h-32 bg-gradient-to-br from-green-200/20 to-purple-200/20 rounded-full blur-2xl"></div>
          
          <div class="text-center mb-8 relative z-10">
            <div class="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full text-purple-700 text-sm font-medium mb-4">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
              Kisah Inspiratif
            </div>
            <h2 class="text-3xl font-bold bg-gradient-to-r from-purple-600 to-green-600 bg-clip-text text-transparent mb-4">Kisah Sukses Alumni</h2>
            <p class="text-xl text-gray-600 max-w-2xl mx-auto">
              Inspirasi dari perjalanan karir alumni yang telah sukses di berbagai bidang
            </p>
            <div class="w-24 h-1 bg-gradient-to-r from-purple-400 to-green-400 mx-auto rounded-full mt-4"></div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
            <div v-for="story in alumniStories" :key="story.id" class="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border border-white/20 hover:border-purple-200/50 transform hover:-translate-y-2">
              <!-- Card glow effect -->
              <div class="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-green-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <!-- Top accent -->
              <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-400 to-green-400"></div>
              
              <div class="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                <img :src="story.image" :alt="story.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                <!-- Image overlay -->
                <div class="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div class="p-6 relative z-10">
                <div class="flex items-center space-x-4 mb-4">
                  <div class="relative">
                    <img :src="story.avatar" :alt="story.name" class="w-12 h-12 rounded-full object-cover ring-4 ring-white shadow-lg group-hover:ring-purple-200 transition-all duration-300">
                    <!-- Success badge -->
                    <div class="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center">
                      <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 class="font-semibold text-gray-900 group-hover:text-purple-700 transition-colors duration-300">{{ story.name }}</h3>
                    <p class="text-sm text-gray-600 flex items-center">
                      <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6z" />
                      </svg>
                      {{ story.position }} di {{ story.company }}
                    </p>
                    <p class="text-xs text-gray-500 flex items-center">
                      <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                      </svg>
                      Lulus {{ story.graduationYear }} - {{ story.major }}
                    </p>
                  </div>
                </div>
                <p class="text-gray-700 mb-4 leading-relaxed">{{ story.story }}</p>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-green-600 font-medium bg-green-50 px-3 py-1 rounded-full flex items-center">
                    <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                    {{ story.achievement }}
                  </span>
                  <button @click="readFullStory(story)" class="group/btn inline-flex items-center text-purple-600 hover:text-purple-700 text-sm font-medium transition-all duration-300 hover:bg-purple-50 px-3 py-2 rounded-lg">
                    <span>Baca Selengkapnya</span>
                    <svg class="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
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
import ShimmerButton from '@/components/ui/ShimmerButton.vue'

// Active tab
const activeTab = ref('survey')

// Tabs
const tabs = ref([
  { id: 'survey', name: 'Survey Alumni' },
  { id: 'statistics', name: 'Statistik' },
  { id: 'stories', name: 'Kisah Sukses' }
])

// Survey form data
const surveyForm = ref({
  fullName: '',
  graduationYear: '',
  major: '',
  email: '',
  phone: '',
  linkedin: '',
  employmentStatus: '',
  company: '',
  position: '',
  industry: '',
  salaryRange: '',
  workLocation: '',
  workType: '',
  jobRelevance: '',
  educationSatisfaction: '',
  suggestions: '',
  recommendation: ''
})

// Form options
const graduationYears = ref([
  2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015
])

const majors = ref([
  'Teknik Komputer dan Jaringan',
  'Multimedia',
  'Rekayasa Perangkat Lunak',
  'Akuntansi',
  'Administrasi Perkantoran',
  'Pemasaran'
])

const employmentStatuses = ref([
  { value: 'employed', label: 'Bekerja' },
  { value: 'unemployed', label: 'Belum Bekerja' },
  { value: 'entrepreneur', label: 'Wirausaha' },
  { value: 'continuing-education', label: 'Melanjutkan Pendidikan' }
])

const industries = ref([
  'Teknologi Informasi',
  'Perbankan dan Keuangan',
  'Manufaktur',
  'Retail dan E-commerce',
  'Pendidikan',
  'Kesehatan',
  'Pemerintahan',
  'Startup',
  'Konsultan',
  'Lainnya'
])

const salaryRanges = ref([
  'Di bawah Rp 3 juta',
  'Rp 3 - 5 juta',
  'Rp 5 - 8 juta',
  'Rp 8 - 12 juta',
  'Rp 12 - 20 juta',
  'Di atas Rp 20 juta'
])

const jobRelevances = ref([
  { value: 'very-relevant', label: 'Sangat Relevan' },
  { value: 'relevant', label: 'Relevan' },
  { value: 'somewhat-relevant', label: 'Cukup Relevan' },
  { value: 'not-relevant', label: 'Tidak Relevan' }
])

const satisfactionRatings = ref([
  { value: 'very-satisfied', label: 'Sangat Puas' },
  { value: 'satisfied', label: 'Puas' },
  { value: 'neutral', label: 'Netral' },
  { value: 'dissatisfied', label: 'Tidak Puas' },
  { value: 'very-dissatisfied', label: 'Sangat Tidak Puas' }
])

const recommendations = ref([
  { value: 'definitely', label: 'Sangat Merekomendasikan' },
  { value: 'probably', label: 'Mungkin Merekomendasikan' },
  { value: 'neutral', label: 'Netral' },
  { value: 'probably-not', label: 'Mungkin Tidak Merekomendasikan' },
  { value: 'definitely-not', label: 'Tidak Merekomendasikan' }
])

// Statistics data
const keyStats = ref([
  { id: 1, value: '89%', label: 'Tingkat Penyerapan Kerja' },
  { id: 2, value: '3.2', label: 'Rata-rata Bulan Mendapat Kerja' },
  { id: 3, value: '1,247', label: 'Total Alumni' },
  { id: 4, value: '92%', label: 'Kepuasan Pendidikan' }
])

const employmentData = ref([
  { year: '2024', percentage: 89 },
  { year: '2023', percentage: 87 },
  { year: '2022', percentage: 85 },
  { year: '2021', percentage: 82 },
  { year: '2020', percentage: 78 }
])

const industryDistribution = ref([
  { name: 'Teknologi', percentage: 35, count: 437 },
  { name: 'Perbankan', percentage: 22, count: 274 },
  { name: 'Manufaktur', percentage: 18, count: 224 },
  { name: 'Retail', percentage: 15, count: 187 },
  { name: 'Pendidikan', percentage: 10, count: 125 }
])

const salaryDistribution = ref([
  { range: 'Di bawah Rp 3 juta', percentage: 15 },
  { range: 'Rp 3 - 5 juta', percentage: 35 },
  { range: 'Rp 5 - 8 juta', percentage: 28 },
  { range: 'Rp 8 - 12 juta', percentage: 15 },
  { range: 'Rp 12 - 20 juta', percentage: 5 },
  { range: 'Di atas Rp 20 juta', percentage: 2 }
])

// Alumni stories
const alumniStories = ref([
  {
    id: 1,
    name: 'Ahmad Rizki',
    position: 'Senior Software Engineer',
    company: 'Gojek',
    graduationYear: 2019,
    major: 'Teknik Komputer dan Jaringan',
    story: 'Setelah lulus, saya memulai karir sebagai junior developer di startup lokal. Dengan bekal ilmu yang solid dari sekolah, saya terus belajar dan berkembang hingga akhirnya bergabung dengan Gojek.',
    achievement: 'Promosi 3x dalam 4 tahun',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20office%20software%20engineer%20working%20computer%20technology&image_size=landscape_16_9',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20indonesian%20male%20software%20engineer%20portrait&image_size=square'
  },
  {
    id: 2,
    name: 'Sari Dewi',
    position: 'Digital Marketing Manager',
    company: 'Tokopedia',
    graduationYear: 2020,
    major: 'Multimedia',
    story: 'Passion saya di bidang desain dan multimedia membawa saya ke dunia digital marketing. Mulai dari content creator hingga menjadi manager, perjalanan ini sangat menantang dan menyenangkan.',
    achievement: 'Mengelola campaign dengan ROI 300%',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=creative%20digital%20marketing%20office%20design%20workspace&image_size=landscape_16_9',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20indonesian%20female%20marketing%20manager%20portrait&image_size=square'
  },
  {
    id: 3,
    name: 'Budi Santoso',
    position: 'Founder & CEO',
    company: 'TechStart Indonesia',
    graduationYear: 2018,
    major: 'Rekayasa Perangkat Lunak',
    story: 'Setelah bekerja di beberapa perusahaan teknologi, saya memutuskan untuk membangun startup sendiri. Kini perusahaan kami telah melayani lebih dari 100 klien enterprise.',
    achievement: 'Startup valuasi $2M dalam 3 tahun',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=startup%20office%20entrepreneur%20ceo%20modern%20workspace&image_size=landscape_16_9',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20indonesian%20male%20ceo%20entrepreneur%20portrait&image_size=square'
  },
  {
    id: 4,
    name: 'Maya Putri',
    position: 'Finance Manager',
    company: 'Bank Mandiri',
    graduationYear: 2021,
    major: 'Akuntansi',
    story: 'Dengan latar belakang akuntansi yang kuat, saya memulai karir di perbankan. Dedikasi dan kerja keras membawa saya ke posisi manager dalam waktu yang relatif singkat.',
    achievement: 'Youngest Finance Manager di cabang',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20bank%20office%20finance%20manager%20workspace&image_size=landscape_16_9',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20indonesian%20female%20finance%20manager%20portrait&image_size=square'
  }
])

// Methods
const submitSurvey = () => {
  // In real app, this would submit to API
  alert('Survey berhasil dikirim! Terima kasih atas partisipasi Anda.')
  
  // Reset form
    surveyForm.value = {
      fullName: '',
      graduationYear: '',
      major: '',
      email: '',
      phone: '',
      linkedin: '',
      employmentStatus: '',
      company: '',
      position: '',
      industry: '',
      salaryRange: '',
      workLocation: '',
      workType: '',
      jobRelevance: '',
      educationSatisfaction: '',
      suggestions: '',
      recommendation: ''
    }
}

const readFullStory = (story: { id: number; name: string; position: string; company: string; graduationYear: number; major: string; story: string; achievement: string; image: string; avatar: string }) => {
  // In real app, this would navigate to detailed story page
  alert(`Baca kisah lengkap: ${story.name}`)
}
</script>