<template>
  <div class="min-h-screen bg-white">
    <!-- Hero Section with Modern Green Design -->
    <section
      class="relative bg-gradient-to-br from-emerald-50 via-white to-green-50 overflow-hidden"
    >
      <!-- Animated Background Pattern -->
      <div class="absolute inset-0 opacity-30">
        <div
          class="absolute top-10 left-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse"
        ></div>
        <div
          class="absolute top-0 right-4 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"
        ></div>
        <div
          class="absolute -bottom-8 left-20 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"
        ></div>
      </div>

      <div class="relative container-max section-padding py-20 lg:py-32">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="space-y-8">
            <!-- Animated Title with Magic UI Text Animation -->
            <div class="space-y-4">
              <h1 class="text-5xl lg:text-7xl font-bold leading-tight text-gray-900">
                <span class="inline-block animate-fade-in-up">Wujudkan</span>
                <br />
                <span
                  class="inline-block animate-fade-in-up animation-delay-200 bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent"
                  >Karir Impianmu</span
                >
                <br />
                <span class="inline-block animate-fade-in-up animation-delay-400 text-gray-700"
                  >Bersama BKK</span
                >
              </h1>
            </div>

            <p
              class="text-xl text-gray-600 max-w-lg leading-relaxed animate-fade-in-up animation-delay-600"
            >
              Bursa Kerja Khusus SMK membantu siswa dan alumni mendapatkan pekerjaan yang sesuai
              dengan keahlian dan minat mereka.
            </p>

            <!-- Modern CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-800">
              <router-link
                to="/lowongan"
                class="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all duration-300 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl hover:from-emerald-600 hover:to-green-700 hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/25"
              >
                <span class="relative z-10">Lihat Lowongan Kerja</span>
                <div
                  class="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-600 to-green-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                ></div>
              </router-link>

              <router-link
                to="/bimbingan-karir"
                class="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-emerald-600 transition-all duration-300 bg-white border-2 border-emerald-200 rounded-xl hover:border-emerald-300 hover:bg-emerald-50 hover:scale-105"
              >
                <span class="relative z-10">Bimbingan Karir</span>
                <svg
                  class="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  ></path>
                </svg>
              </router-link>
            </div>
          </div>

          <!-- Hero Image with Modern Card Design -->
          <div class="relative animate-fade-in-up animation-delay-1000">
            <div class="relative group">
              <!-- Floating Card Effect -->
              <div
                class="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl blur-lg opacity-20 group-hover:opacity-30 transition-opacity duration-300"
              ></div>
              <div class="relative bg-white rounded-2xl p-2 shadow-2xl">
                <img
                  src="https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20students%20in%20graduation%20caps%20celebrating%20success%20modern%20illustration%20style%20green%20and%20white%20color%20scheme&image_size=landscape_4_3"
                  alt="Students Success"
                  class="rounded-xl w-full h-auto"
                />
              </div>

              <!-- Floating Elements -->
              <div
                class="absolute -top-4 -right-4 w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg animate-bounce"
              >
                🎓
              </div>
              <div
                class="absolute -bottom-4 -left-4 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg animate-pulse"
              >
                💼
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- About BKK Section with Modern Green Design -->
    <section
      class="relative section-padding bg-gradient-to-br from-emerald-50 via-white to-green-50 overflow-hidden"
    >
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-20">
        <div
          class="absolute top-20 right-10 w-64 h-64 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-1000"
        ></div>
        <div
          class="absolute bottom-20 left-10 w-64 h-64 bg-green-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-3000"
        ></div>
      </div>

      <div class="relative container-max">
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium mb-4"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              ></path>
            </svg>
            Tentang Kami
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span
              class="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent"
              >Bursa Kerja Khusus</span
            >
            <br />
            <span class="text-gray-800">SMK Terdepan</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Unit pelaksana yang memberikan pelayanan dan informasi lowongan kerja, pelaksana
            pemasaran, penyaluran dan penempatan tenaga kerja untuk menciptakan lulusan yang siap
            kerja dan berdaya saing tinggi.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Penyaluran Kerja -->
          <div class="group relative">
            <div
              class="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"
            ></div>
            <div
              class="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center border border-emerald-100"
            >
              <div
                class="w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300"
              >
                <svg
                  class="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6"
                  ></path>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Penyaluran Kerja</h3>
              <p class="text-gray-600 leading-relaxed mb-6">
                Membantu menghubungkan siswa dan alumni dengan perusahaan yang membutuhkan tenaga
                kerja terampil dan profesional.
              </p>
              <div class="flex items-center justify-center text-emerald-600 font-semibold">
                <span class="mr-2">Pelajari Lebih Lanjut</span>
                <svg
                  class="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          <!-- Bimbingan Karir -->
          <div class="group relative">
            <div
              class="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"
            ></div>
            <div
              class="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center border border-emerald-100"
            >
              <div
                class="w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300"
              >
                <svg
                  class="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  ></path>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Bimbingan Karir</h3>
              <p class="text-gray-600 leading-relaxed mb-6">
                Memberikan konseling dan bimbingan profesional untuk membantu siswa merencanakan
                karir yang tepat dan berkelanjutan.
              </p>
              <div class="flex items-center justify-center text-emerald-600 font-semibold">
                <span class="mr-2">Pelajari Lebih Lanjut</span>
                <svg
                  class="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          <!-- Tracer Study -->
          <div class="group relative">
            <div
              class="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"
            ></div>
            <div
              class="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center border border-emerald-100"
            >
              <div
                class="w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300"
              >
                <svg
                  class="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  ></path>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Tracer Study</h3>
              <p class="text-gray-600 leading-relaxed mb-6">
                Melacak dan mengevaluasi perkembangan karir alumni untuk meningkatkan kualitas
                pendidikan dan relevansi kurikulum.
              </p>
              <div class="flex items-center justify-center text-emerald-600 font-semibold">
                <span class="mr-2">Pelajari Lebih Lanjut</span>
                <svg
                  class="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  ></path>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Statistics Section -->
        <div class="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="text-4xl font-bold text-emerald-600 mb-2">500+</div>
            <div class="text-gray-600 font-medium">Alumni Tersalurkan</div>
          </div>
          <div class="text-center">
            <div class="text-4xl font-bold text-emerald-600 mb-2">150+</div>
            <div class="text-gray-600 font-medium">Perusahaan Mitra</div>
          </div>
          <div class="text-center">
            <div class="text-4xl font-bold text-emerald-600 mb-2">95%</div>
            <div class="text-gray-600 font-medium">Tingkat Keberhasilan</div>
          </div>
          <div class="text-center">
            <div class="text-4xl font-bold text-emerald-600 mb-2">24/7</div>
            <div class="text-gray-600 font-medium">Layanan Konsultasi</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Job Listings Section with Modern Green Design -->
    <section class="relative section-padding bg-white overflow-hidden">
      <!-- Background Elements -->
      <div class="absolute inset-0 opacity-10">
        <div
          class="absolute top-32 left-1/4 w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"
        ></div>
        <div
          class="absolute bottom-32 right-1/4 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"
        ></div>
      </div>

      <div class="relative container-max">
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium mb-4"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6"
              ></path>
            </svg>
            Lowongan Kerja
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span class="text-gray-800">Peluang Karir</span>
            <br />
            <span
              class="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent"
              >Terbaik Untukmu</span
            >
          </h2>
          <p class="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Temukan peluang karir terbaik yang sesuai dengan keahlian dan minat Anda dari
            perusahaan-perusahaan terpercaya.
          </p>
        </div>

        <!-- Job Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <div v-for="job in featuredJobs" :key="job.id" class="group relative">
            <!-- Card Glow Effect -->
            <div
              class="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"
            ></div>

            <!-- Job Card -->
            <div
              class="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-100 h-full flex flex-col"
            >
              <!-- Header -->
              <div class="flex justify-between items-start mb-4">
                <div class="flex items-center space-x-3 flex-1">
                  <img
                    :src="job.company.logo"
                    :alt="job.company.name"
                    class="w-12 h-12 rounded-lg object-cover"
                  />
                  <div class="flex-1">
                    <h3
                      class="text-xl font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors"
                    >
                      {{ job.title }}
                    </h3>
                    <p class="text-gray-700 font-medium">{{ job.company.name }}</p>
                  </div>
                </div>
                <span
                  class="px-3 py-1 bg-emerald-100 text-emerald-800 text-sm font-medium rounded-full whitespace-nowrap ml-2"
                >
                  {{ job.type === 'full-time' ? 'Full-time' : job.type }}
                </span>
              </div>

              <!-- Location and Salary -->
              <div class="space-y-2 mb-4">
                <div class="flex items-center text-gray-500 text-sm">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    ></path>
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    ></path>
                  </svg>
                  {{ job.location }}
                </div>
                <div class="flex items-center text-emerald-600 text-sm font-semibold">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                    ></path>
                  </svg>
                  {{ job.salary }}
                </div>
              </div>

              <!-- Description -->
              <p class="text-gray-600 mb-4 line-clamp-3 flex-1">{{ job.description }}</p>

              <!-- Skills -->
              <div class="flex flex-wrap gap-2 mb-6">
                <span
                  v-for="skill in job.requirements.slice(0, 3)"
                  :key="skill"
                  class="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg font-medium hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                >
                  {{ skill }}
                </span>
                <span
                  v-if="job.requirements.length > 3"
                  class="px-3 py-1 bg-gray-100 text-gray-500 text-sm rounded-lg"
                >
                  +{{ job.requirements.length - 3 }} lainnya
                </span>
              </div>

              <!-- CTA Button -->
              <router-link
                :to="`/lowongan/${job.id}`"
                class="group/btn relative inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white transition-all duration-300 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl hover:from-emerald-600 hover:to-green-700 hover:scale-105 hover:shadow-lg w-full text-center"
              >
                <span class="relative z-10">Lihat Detail</span>
                <svg
                  class="w-4 h-4 ml-2 transition-transform duration-300 group-hover/btn:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  ></path>
                </svg>
              </router-link>
            </div>
          </div>
        </div>

        <!-- CTA Section -->
        <div class="text-center">
          <div class="inline-flex flex-col items-center space-y-4">
            <p class="text-gray-600 text-lg">Masih mencari peluang lainnya?</p>
            <router-link
              to="/lowongan"
              class="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all duration-300 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl hover:from-emerald-600 hover:to-green-700 hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/25"
            >
              <span class="relative z-10">Lihat Semua Lowongan</span>
              <svg
                class="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                ></path>
              </svg>
              <div
                class="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-600 to-green-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              ></div>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Gallery Section with Modern Green Design -->
    <section
      class="relative section-padding bg-gradient-to-br from-emerald-50 via-white to-green-50 overflow-hidden"
    >
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-20">
        <div
          class="absolute top-20 left-1/3 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-1500"
        ></div>
        <div
          class="absolute bottom-20 right-1/3 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-3500"
        ></div>
      </div>

      <div class="relative container-max">
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium mb-4"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              ></path>
            </svg>
            Galeri Kegiatan
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span class="text-gray-800">Dokumentasi</span>
            <br />
            <span
              class="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent"
              >Pencapaian Kami</span
            >
          </h2>
          <p class="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Lihat berbagai kegiatan, pencapaian, dan momen berharga dari perjalanan siswa dan alumni
            BKK SMK.
          </p>
        </div>

        <!-- Gallery Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="(image, index) in galleryImages"
            :key="index"
            @click="openGalleryModal(index)"
            class="group relative cursor-pointer"
          >
            <!-- Card Glow Effect -->
            <div
              class="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"
            ></div>

            <!-- Image Card -->
            <div
              class="relative bg-white rounded-2xl p-2 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div class="relative overflow-hidden rounded-xl">
                <img
                  :src="image.url"
                  :alt="image.title"
                  class="w-full h-64 object-cover transition-all duration-500 group-hover:scale-110"
                />

                <!-- Overlay -->
                <div
                  class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <div
                    class="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                  >
                    <h3 class="text-lg font-bold mb-2">{{ image.title }}</h3>

                    <!-- View Button -->
                    <div
                      class="mt-4 inline-flex items-center text-emerald-300 font-semibold text-sm"
                    >
                      <svg
                        class="w-4 h-4 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        ></path>
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        ></path>
                      </svg>
                      Lihat Detail
                    </div>
                  </div>
                </div>

                <!-- Zoom Icon -->
                <div
                  class="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100"
                >
                  <svg
                    class="w-5 h-5 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                    ></path>
                  </svg>
                </div>
              </div>

              <!-- Card Footer -->
              <div class="p-4">
                <h4
                  class="font-semibold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors"
                >
                  {{ image.title }}
                </h4>

                <!-- Tags -->
                <div class="flex flex-wrap gap-2 mt-3">
                  <span
                    class="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-lg font-medium"
                  >
                    Kegiatan
                  </span>
                  <span class="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg"> 2024 </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- View More Button -->
        <div class="text-center mt-12">
          <div class="inline-flex flex-col items-center space-y-4">
            <p class="text-gray-600 text-lg">Ingin melihat lebih banyak dokumentasi?</p>
            <button
              class="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all duration-300 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl hover:from-emerald-600 hover:to-green-700 hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/25"
            >
              <span class="relative z-10">Lihat Semua Galeri</span>
              <svg
                class="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                ></path>
              </svg>
              <div
                class="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-600 to-green-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              ></div>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Gallery Modal -->
    <GalleryModal
      :is-open="isGalleryModalOpen"
      :images="galleryImages"
      :initial-index="selectedImageIndex"
      @close="closeGalleryModal"
    />

    <!-- Testimonials Section with Modern Green Design -->
    <section class="relative section-padding bg-white overflow-hidden">
      <!-- Background Elements -->
      <div class="absolute inset-0 opacity-10">
        <div
          class="absolute top-20 right-1/4 w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-1000"
        ></div>
        <div
          class="absolute bottom-20 left-1/4 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-3000"
        ></div>
      </div>

      <div class="relative container-max">
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium mb-4"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              ></path>
            </svg>
            Testimoni Alumni
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span class="text-gray-800">Cerita Sukses</span>
            <br />
            <span
              class="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent"
              >Alumni Kami</span
            >
          </h2>
          <p class="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Dengarkan pengalaman dan pencapaian luar biasa dari alumni yang telah berhasil membangun
            karir impian mereka.
          </p>
        </div>

        <!-- Testimonials Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="testimonial in testimonials" :key="testimonial.id" class="group relative">
            <!-- Card Glow Effect -->
            <div
              class="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"
            ></div>

            <!-- Testimonial Card -->
            <div
              class="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-100 h-full flex flex-col"
            >
              <!-- Quote Icon -->
              <div
                class="absolute top-6 right-6 w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center"
              >
                <svg class="w-6 h-6 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"
                  />
                </svg>
              </div>

              <!-- Profile Section -->
              <div class="flex items-center mb-6">
                <div class="relative">
                  <img
                    :src="testimonial.avatar"
                    :alt="testimonial.name"
                    class="w-16 h-16 rounded-full object-cover border-4 border-emerald-100"
                  />
                  <div
                    class="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center"
                  >
                    <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clip-rule="evenodd"
                      ></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-4 flex-1">
                  <h3 class="font-bold text-gray-900 text-lg">{{ testimonial.name }}</h3>
                  <p class="text-emerald-600 font-semibold text-sm">{{ testimonial.position }}</p>
                  <p class="text-gray-600 text-sm">{{ testimonial.company }}</p>
                  <p class="text-gray-500 text-xs mt-1">Lulusan {{ testimonial.graduationYear }}</p>
                </div>
              </div>

              <!-- Message -->
              <div class="flex-1 mb-6">
                <p class="text-gray-700 leading-relaxed italic">"{{ testimonial.message }}"</p>
              </div>

              <!-- Rating and Footer -->
              <div class="flex items-center justify-between pt-4 border-t border-gray-100">
                <div class="flex items-center space-x-1">
                  <svg
                    v-for="i in testimonial.rating"
                    :key="i"
                    class="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                    />
                  </svg>
                  <svg
                    v-for="i in 5 - testimonial.rating"
                    :key="'empty-' + i"
                    class="w-5 h-5 text-gray-300 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                    />
                  </svg>
                </div>

                <!-- Success Badge -->
                <div class="flex items-center text-emerald-600 text-sm font-semibold">
                  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                  Verified
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- CTA Section -->
        <div class="text-center mt-16">
          <div
            class="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-8 border border-emerald-100"
          >
            <h3 class="text-2xl font-bold text-gray-900 mb-4">
              Siap Menjadi <span class="text-emerald-600">Alumni Sukses</span> Berikutnya?
            </h3>
            <p class="text-gray-600 mb-6 max-w-2xl mx-auto">
              Bergabunglah dengan ribuan alumni yang telah meraih kesuksesan karir melalui program
              BKK SMK.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <router-link
                to="/bimbingan-karir"
                class="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all duration-300 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl hover:from-emerald-600 hover:to-green-700 hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/25"
              >
                <span class="relative z-10">Mulai Bimbingan Karir</span>
                <svg
                  class="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  ></path>
                </svg>
              </router-link>

              <router-link
                to="/tracer-study"
                class="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-emerald-600 transition-all duration-300 bg-white border-2 border-emerald-200 rounded-xl hover:border-emerald-300 hover:bg-emerald-50 hover:scale-105"
              >
                <span class="relative z-10">Lihat Tracer Study</span>
                <svg
                  class="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  ></path>
                </svg>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Partners Section with Modern Green Design -->
    <section
      class="relative section-padding bg-gradient-to-br from-gray-50 to-emerald-50 overflow-hidden"
    >
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-5">
        <div class="absolute top-0 left-0 w-full h-full">
          <div class="grid grid-cols-8 gap-4 transform rotate-12 scale-150">
            <div
              v-for="i in 64"
              :key="i"
              class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"
              :style="{ animationDelay: i * 100 + 'ms' }"
            ></div>
          </div>
        </div>
      </div>

      <div class="relative container-max">
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium mb-4"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              ></path>
            </svg>
            Mitra Industri
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span class="text-gray-800">Dipercaya Oleh</span>
            <br />
            <span
              class="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent"
              >Perusahaan Terkemuka</span
            >
          </h2>
          <p class="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Bekerja sama dengan berbagai perusahaan terkemuka untuk memberikan peluang karir terbaik
            bagi alumni kami.
          </p>
        </div>

        <!-- Partners Grid -->
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <div v-for="(partner, index) in partners" :key="index" class="group relative">
            <!-- Card Glow Effect -->
            <div
              class="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-15 transition-opacity duration-300"
            ></div>

            <!-- Partner Card -->
            <div
              class="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-100 flex items-center justify-center min-h-[120px] group-hover:scale-105"
            >
              <img
                :src="partner.logo"
                :alt="partner.name"
                class="max-h-16 w-auto object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
              />

              <!-- Hover Overlay -->
              <div
                class="absolute inset-0 bg-gradient-to-t from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
              ></div>

              <!-- Partner Name on Hover -->
              <div
                class="absolute bottom-2 left-2 right-2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <p class="text-sm font-semibold text-emerald-700 bg-white/90 rounded-lg px-2 py-1">
                  {{ partner.name }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Partnership Stats -->
        <div class="mt-16 bg-white rounded-2xl p-8 shadow-lg border border-emerald-100">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div class="group">
              <div
                class="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-200 transition-colors duration-300"
              >
                <svg
                  class="w-8 h-8 text-emerald-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  ></path>
                </svg>
              </div>
              <h3 class="text-3xl font-bold text-gray-900 mb-2">{{ partners.length }}+</h3>
              <p class="text-gray-600 font-medium">Perusahaan Mitra</p>
              <p class="text-sm text-gray-500 mt-1">Dari berbagai industri</p>
            </div>

            <div class="group">
              <div
                class="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-200 transition-colors duration-300"
              >
                <svg
                  class="w-8 h-8 text-emerald-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  ></path>
                </svg>
              </div>
              <h3 class="text-3xl font-bold text-gray-900 mb-2">1000+</h3>
              <p class="text-gray-600 font-medium">Alumni Diterima</p>
              <p class="text-sm text-gray-500 mt-1">Setiap tahunnya</p>
            </div>

            <div class="group">
              <div
                class="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-200 transition-colors duration-300"
              >
                <svg
                  class="w-8 h-8 text-emerald-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
              <h3 class="text-3xl font-bold text-gray-900 mb-2">95%</h3>
              <p class="text-gray-600 font-medium">Tingkat Kepuasan</p>
              <p class="text-sm text-gray-500 mt-1">Mitra industri</p>
            </div>
          </div>
        </div>

        <!-- Partnership CTA -->
        <div class="text-center mt-12">
          <div class="bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl p-8 text-white">
            <h3 class="text-2xl font-bold mb-4">Tertarik Menjadi Mitra Kami?</h3>
            <p class="text-emerald-100 mb-6 max-w-2xl mx-auto">
              Bergabunglah dengan perusahaan-perusahaan terkemuka lainnya dalam menyediakan peluang
              karir untuk alumni SMK.
            </p>
            <button
              class="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-emerald-600 transition-all duration-300 bg-white rounded-xl hover:bg-gray-50 hover:scale-105 hover:shadow-xl"
            >
              <span class="relative z-10">Hubungi Kami</span>
              <svg
                class="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Tracer Study CTA -->
    <section class="section-padding">
      <div class="container-max">
        <div
          class="bg-gradient-to-r from-secondary-500 to-accent-500 rounded-2xl p-8 lg:p-12 text-white text-center"
        >
          <h2 class="text-3xl lg:text-4xl font-bold mb-4">Alumni? Ikuti Tracer Study</h2>
          <p class="text-xl mb-8 max-w-2xl mx-auto">
            Bantu kami meningkatkan kualitas pendidikan dengan mengisi survei tracer study.
          </p>
          <router-link
            to="/tracer-study"
            class="bg-white text-secondary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Isi Survei
          </router-link>
        </div>
      </div>
    </section>

    <!-- Contact Section with Modern Green Design -->
    <section class="relative section-padding bg-white overflow-hidden">
      <!-- Background Elements -->
      <div class="absolute inset-0 opacity-5">
        <div
          class="absolute top-1/4 right-0 w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"
        ></div>
        <div
          class="absolute bottom-1/4 left-0 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"
        ></div>
      </div>

      <div class="relative container-max">
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium mb-4"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              ></path>
            </svg>
            Hubungi Kami
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span class="text-gray-800">Mari</span>
            <span
              class="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent"
              >Terhubung</span
            >
          </h2>
          <p class="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Tim BKK siap membantu Anda dalam perjalanan karir. Jangan ragu untuk menghubungi kami.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <!-- Contact Info -->
          <div class="space-y-8">
            <div class="group">
              <div class="flex items-start space-x-6">
                <div
                  class="flex-shrink-0 w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center group-hover:bg-emerald-200 transition-colors duration-300"
                >
                  <svg
                    class="w-8 h-8 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    ></path>
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    ></path>
                  </svg>
                </div>
                <div class="flex-1">
                  <h3 class="text-xl font-bold text-gray-900 mb-3">Alamat</h3>
                  <p class="text-gray-600 font-medium leading-relaxed">
                    Jl. Pendidikan No. 123<br />
                    Jakarta Selatan, DKI Jakarta 12345
                  </p>
                  <p class="text-sm text-gray-500 mt-2">Kunjungi kami di kantor BKK</p>
                </div>
              </div>
            </div>

            <div class="group">
              <div class="flex items-start space-x-6">
                <div
                  class="flex-shrink-0 w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center group-hover:bg-emerald-200 transition-colors duration-300"
                >
                  <svg
                    class="w-8 h-8 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    ></path>
                  </svg>
                </div>
                <div class="flex-1">
                  <h3 class="text-xl font-bold text-gray-900 mb-3">Telepon</h3>
                  <div class="space-y-2">
                    <a
                      href="tel:+62211234567"
                      class="block text-gray-600 hover:text-emerald-600 transition-colors duration-300 font-medium"
                    >
                      (021) 1234-5678
                    </a>
                  </div>
                  <p class="text-sm text-gray-500 mt-2">Senin - Jumat, 08:00 - 16:00 WIB</p>
                </div>
              </div>
            </div>

            <div class="group">
              <div class="flex items-start space-x-6">
                <div
                  class="flex-shrink-0 w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center group-hover:bg-emerald-200 transition-colors duration-300"
                >
                  <svg
                    class="w-8 h-8 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    ></path>
                  </svg>
                </div>
                <div class="flex-1">
                  <h3 class="text-xl font-bold text-gray-900 mb-3">Email</h3>
                  <div class="space-y-2">
                    <a
                      href="mailto:bkk@smk-example.sch.id"
                      class="block text-gray-600 hover:text-emerald-600 transition-colors duration-300 font-medium"
                    >
                      bkk@smk-example.sch.id
                    </a>
                  </div>
                  <p class="text-sm text-gray-500 mt-2">Respon dalam 24 jam</p>
                </div>
              </div>
            </div>

            <!-- Social Media Links -->
            <div class="pt-8 border-t border-gray-100">
              <h3 class="text-lg font-bold text-gray-900 mb-4">Ikuti Kami</h3>
              <div class="flex space-x-4">
                <a
                  href="#"
                  class="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center hover:bg-emerald-200 transition-colors duration-300 group"
                >
                  <svg class="w-6 h-6 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  class="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center hover:bg-emerald-200 transition-colors duration-300 group"
                >
                  <svg class="w-6 h-6 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  class="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center hover:bg-emerald-200 transition-colors duration-300 group"
                >
                  <svg class="w-6 h-6 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M12.007 0C5.383 0 .007 5.376.007 12s5.376 12 11.993 12S24 18.624 24 12 18.624 0 12.007 0zM8.84 18.32v-6.428H6.005V9.664h2.835V7.04c0-2.808 1.716-4.34 4.224-4.34 1.2 0 2.232.09 2.532.13v2.936h-1.74c-1.364 0-1.628.648-1.628 1.6v2.098h3.252l-.424 2.228h-2.828v6.428H8.84z"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  class="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center hover:bg-emerald-200 transition-colors duration-300 group"
                >
                  <svg class="w-6 h-6 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="relative">
            <!-- Form Glow Effect -->
            <div
              class="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-green-600 rounded-3xl blur-lg opacity-10"
            ></div>

            <!-- Form Container -->
            <div
              class="relative bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-8 border border-emerald-100"
            >
              <div class="mb-6">
                <h3 class="text-2xl font-bold text-gray-900 mb-2">Kirim Pesan</h3>
                <p class="text-gray-600">
                  Isi form di bawah ini dan kami akan segera menghubungi Anda.
                </p>
              </div>

              <form @submit.prevent="submitContactForm" class="space-y-6">
                <div>
                  <label for="name" class="block text-sm font-semibold text-gray-700 mb-2"
                    >Nama Lengkap</label
                  >
                  <input
                    type="text"
                    id="name"
                    v-model="contactForm.name"
                    class="w-full px-4 py-4 border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white transition-all duration-300 hover:border-emerald-300"
                    placeholder="Masukkan nama lengkap Anda"
                    required
                  />
                </div>

                <div>
                  <label for="email" class="block text-sm font-semibold text-gray-700 mb-2"
                    >Email</label
                  >
                  <input
                    type="email"
                    id="email"
                    v-model="contactForm.email"
                    class="w-full px-4 py-4 border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white transition-all duration-300 hover:border-emerald-300"
                    placeholder="nama@email.com"
                    required
                  />
                </div>

                <div>
                  <label for="message" class="block text-sm font-semibold text-gray-700 mb-2"
                    >Pesan</label
                  >
                  <textarea
                    id="message"
                    v-model="contactForm.message"
                    rows="5"
                    class="w-full px-4 py-4 border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white transition-all duration-300 hover:border-emerald-300 resize-none"
                    placeholder="Tulis pesan Anda di sini..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  class="group relative w-full inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all duration-300 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl hover:from-emerald-600 hover:to-green-700 hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/25"
                >
                  <span class="relative z-10">Kirim Pesan</span>
                  <svg
                    class="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    ></path>
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { Job, Testimonial } from '@/types'
import GalleryModal from '@/components/GalleryModal.vue'

// Contact form
const contactForm = ref({
  name: '',
  email: '',
  message: '',
})

// Gallery modal state
const isGalleryModalOpen = ref(false)
const selectedImageIndex = ref(0)

// Featured jobs data
const featuredJobs = ref<Job[]>([
  {
    id: '1',
    title: 'Frontend Developer',
    company: {
      id: '1',
      name: 'Tech Innovate',
      logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20tech%20company%20logo%20blue%20minimalist&image_size=square',
      description: 'Leading technology company',
      website: 'https://techinnovate.com',
      address: 'Jakarta',
      phone: '021-1234567',
      email: 'hr@techinnovate.com',
    },
    description: 'Mencari frontend developer untuk mengembangkan aplikasi web modern',
    requirements: ['HTML/CSS', 'JavaScript', 'Vue.js'],
    location: 'Jakarta',
    salary: 'Rp 8.000.000 - 12.000.000',
    type: 'full-time',
    postedAt: new Date(),
    deadline: new Date(),
    isActive: true,
  },
  {
    id: '2',
    title: 'Digital Marketing Specialist',
    company: {
      id: '2',
      name: 'Creative Agency',
      logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=creative%20agency%20logo%20orange%20modern&image_size=square',
      description: 'Creative digital agency',
      website: 'https://creativeagency.com',
      address: 'Bandung',
      phone: '022-1234567',
      email: 'hr@creativeagency.com',
    },
    description: 'Mengelola strategi pemasaran digital untuk berbagai klien',
    requirements: ['Social Media', 'Google Ads', 'Content Creation'],
    location: 'Bandung',
    salary: 'Rp 6.000.000 - 9.000.000',
    type: 'full-time',
    postedAt: new Date(),
    deadline: new Date(),
    isActive: true,
  },
  {
    id: '3',
    title: 'Graphic Designer',
    company: {
      id: '3',
      name: 'Design Studio',
      logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=design%20studio%20logo%20purple%20creative&image_size=square',
      description: 'Professional design studio',
      website: 'https://designstudio.com',
      address: 'Surabaya',
      phone: '031-1234567',
      email: 'hr@designstudio.com',
    },
    description: 'Membuat desain visual untuk berbagai media promosi',
    requirements: ['Adobe Photoshop', 'Illustrator', 'InDesign'],
    location: 'Surabaya',
    salary: 'Rp 5.000.000 - 8.000.000',
    type: 'full-time',
    postedAt: new Date(),
    deadline: new Date(),
    isActive: true,
  },
])

// Gallery images
const galleryImages = ref([
  {
    url: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=students%20job%20fair%20event%20professional%20atmosphere&image_size=landscape_4_3',
    title: 'Job Fair 2024',
  },
  {
    url: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=career%20counseling%20session%20students%20and%20counselor&image_size=landscape_4_3',
    title: 'Sesi Bimbingan Karir',
  },
  {
    url: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=graduation%20ceremony%20students%20celebrating&image_size=landscape_4_3',
    title: 'Wisuda Alumni',
  },
  {
    url: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=company%20visit%20students%20learning%20workplace&image_size=landscape_4_3',
    title: 'Kunjungan Industri',
  },
])

// Testimonials
const testimonials = ref<Testimonial[]>([
  {
    id: '1',
    name: 'Ahmad Rizki',
    position: 'Software Engineer',
    company: 'Tech Corp',
    message:
      'BKK membantu saya mendapatkan pekerjaan impian sebagai software engineer. Bimbingan karirnya sangat membantu!',
    avatar:
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20man%20portrait%20smiling%20confident&image_size=square',
    rating: 5,
    graduationYear: 2022,
  },
  {
    id: '2',
    name: 'Sari Dewi',
    position: 'UI/UX Designer',
    company: 'Design Hub',
    message:
      'Terima kasih BKK! Sekarang saya bekerja di perusahaan design terbaik dan sangat menyukai pekerjaan saya.',
    avatar:
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20woman%20portrait%20smiling%20confident&image_size=square',
    rating: 5,
    graduationYear: 2021,
  },
  {
    id: '3',
    name: 'Budi Santoso',
    position: 'Digital Marketer',
    company: 'Marketing Pro',
    message:
      'Program magang yang difasilitasi BKK memberikan pengalaman berharga sebelum saya bekerja full-time.',
    avatar:
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20young%20man%20portrait%20friendly%20smile&image_size=square',
    rating: 5,
    graduationYear: 2023,
  },
])

// Partners
const partners = ref([
  {
    name: 'Google',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=google%20logo%20official%20style&image_size=square',
  },
  {
    name: 'Microsoft',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=microsoft%20logo%20official%20style&image_size=square',
  },
  {
    name: 'Tokopedia',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=tokopedia%20logo%20green%20style&image_size=square',
  },
  {
    name: 'Gojek',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=gojek%20logo%20green%20style&image_size=square',
  },
  {
    name: 'Shopee',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=shopee%20logo%20orange%20style&image_size=square',
  },
  {
    name: 'Bukalapak',
    logo: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=bukalapak%20logo%20red%20style&image_size=square',
  },
])

const submitContactForm = () => {
  // Handle contact form submission
  console.log('Contact form submitted:', contactForm.value)
  // Reset form
  contactForm.value = {
    name: '',
    email: '',
    message: '',
  }
  alert('Pesan berhasil dikirim! Kami akan segera menghubungi Anda.')
}

// Gallery modal functions
const openGalleryModal = (index: number) => {
  selectedImageIndex.value = index
  isGalleryModalOpen.value = true
}

const closeGalleryModal = () => {
  isGalleryModalOpen.value = false
}

onMounted(() => {
  // Load data when component is mounted
  console.log('Landing page loaded')
})
</script>
