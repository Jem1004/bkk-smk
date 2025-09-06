<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
      <div class="container-max section-padding py-16">
        <div class="text-center">
          <h1 class="text-4xl font-bold mb-4">
            Bimbingan Karir
          </h1>
          <p class="text-xl max-w-3xl mx-auto">
            Dapatkan panduan lengkap untuk membangun karir impian Anda dengan tips, template CV, dan konsultasi dari para ahli
          </p>
        </div>
      </div>
    </section>

    <!-- Navigation Tabs -->
    <section class="bg-white shadow-sm sticky top-0 z-10">
      <div class="container-max">
        <div class="flex space-x-8 overflow-x-auto">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors',
              activeTab === tab.id
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            {{ tab.name }}
          </button>
        </div>
      </div>
    </section>

    <!-- Tab Content -->
    <section class="section-padding">
      <div class="container-max">
        <!-- CV Templates Tab -->
        <div v-if="activeTab === 'cv-templates'" class="space-y-8">
          <div class="text-center mb-8">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">Template CV Profesional</h2>
            <p class="text-xl text-gray-600 max-w-2xl mx-auto">
              Pilih template CV yang sesuai dengan bidang karir Anda
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div v-for="template in cvTemplates" :key="template.id" class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div class="aspect-[3/4] bg-gray-100 relative">
                <img :src="template.preview" :alt="template.name" class="w-full h-full object-cover">
                <div class="absolute top-4 right-4">
                  <span class="inline-block text-xs" style="background-color: #2563eb; color: white; padding: 0.25rem 0.5rem; border-radius: 9999px;">
                    {{ template.category }}
                  </span>
                </div>
              </div>
              <div class="p-6">
                <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ template.name }}</h3>
                <p class="text-gray-600 text-sm mb-4">{{ template.description }}</p>
                <div class="flex space-x-3">
                  <button @click="previewTemplate(template)" class="btn-secondary flex-1">
                    Preview
                  </button>
                  <button @click="downloadTemplate(template)" class="btn-primary flex-1">
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Career Tips Tab -->
        <div v-if="activeTab === 'career-tips'" class="space-y-8">
          <div class="text-center mb-8">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">Tips Karir</h2>
            <p class="text-xl text-gray-600 max-w-2xl mx-auto">
              Panduan praktis untuk mengembangkan karir Anda
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div v-for="tip in careerTips" :key="tip.id" class="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="tip.icon"></path>
                  </svg>
                </div>
                <div class="flex-1">
                  <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ tip.title }}</h3>
                  <p class="text-gray-600 mb-4">{{ tip.description }}</p>
                  <button @click="readMore(tip)" class="text-primary-600 hover:text-primary-700 font-medium">
                    Baca Selengkapnya →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Interview Preparation Tab -->
        <div v-if="activeTab === 'interview-prep'" class="space-y-8">
          <div class="text-center mb-8">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">Persiapan Interview</h2>
            <p class="text-xl text-gray-600 max-w-2xl mx-auto">
              Panduan lengkap untuk sukses dalam wawancara kerja
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Before Interview -->
            <div class="bg-white rounded-lg shadow-sm p-6">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                  </svg>
                </div>
                <h3 class="text-xl font-semibold text-gray-900 mb-2">Sebelum Interview</h3>
              </div>
              <ul class="space-y-3 text-sm text-gray-600">
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Riset perusahaan dan posisi yang dilamar
                </li>
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Siapkan pertanyaan untuk interviewer
                </li>
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Latihan menjawab pertanyaan umum
                </li>
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Persiapkan pakaian yang sesuai
                </li>
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Cek lokasi dan waktu interview
                </li>
              </ul>
            </div>

            <!-- During Interview -->
            <div class="bg-white rounded-lg shadow-sm p-6">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                  </svg>
                </div>
                <h3 class="text-xl font-semibold text-gray-900 mb-2">Saat Interview</h3>
              </div>
              <ul class="space-y-3 text-sm text-gray-600">
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Datang 10-15 menit lebih awal
                </li>
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Berikan salam dan jabat tangan yang firm
                </li>
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Jaga kontak mata dan bahasa tubuh
                </li>
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Jawab pertanyaan dengan jelas dan spesifik
                </li>
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Tunjukkan antusiasme dan minat
                </li>
              </ul>
            </div>

            <!-- After Interview -->
            <div class="bg-white rounded-lg shadow-sm p-6">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                  </svg>
                </div>
                <h3 class="text-xl font-semibold text-gray-900 mb-2">Setelah Interview</h3>
              </div>
              <ul class="space-y-3 text-sm text-gray-600">
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Kirim thank you email dalam 24 jam
                </li>
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Evaluasi performa interview Anda
                </li>
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Follow up jika belum ada kabar
                </li>
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Tetap mencari peluang lain
                </li>
                <li class="flex items-start">
                  <svg class="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Pelajari dari pengalaman interview
                </li>
              </ul>
            </div>
          </div>

          <!-- Common Questions -->
          <div class="bg-white rounded-lg shadow-sm p-8">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Pertanyaan Interview yang Sering Muncul</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div v-for="question in commonQuestions" :key="question.id" class="border border-gray-200 rounded-lg p-4">
                <h4 class="font-semibold text-gray-900 mb-2">{{ question.question }}</h4>
                <p class="text-gray-600 text-sm">{{ question.tip }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Consultation Tab -->
        <div v-if="activeTab === 'consultation'" class="space-y-8">
          <div class="text-center mb-8">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">Konsultasi Karir</h2>
            <p class="text-xl text-gray-600 max-w-2xl mx-auto">
              Dapatkan bimbingan personal dari konselor karir berpengalaman
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <!-- Consultation Form -->
            <div class="bg-white rounded-lg shadow-sm p-8">
              <h3 class="text-xl font-bold text-gray-900 mb-6">Jadwalkan Konsultasi</h3>
              
              <form @submit.prevent="submitConsultation" class="space-y-6">
                <div>
                  <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    id="name"
                    v-model="consultationForm.name"
                    required
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Masukkan nama lengkap"
                  >
                </div>

                <div>
                  <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    v-model="consultationForm.email"
                    required
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="nama@email.com"
                  >
                </div>

                <div>
                  <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">
                    Nomor Telepon *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    v-model="consultationForm.phone"
                    required
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="08xxxxxxxxxx"
                  >
                </div>

                <div>
                  <label for="topic" class="block text-sm font-medium text-gray-700 mb-2">
                    Topik Konsultasi *
                  </label>
                  <select
                    id="topic"
                    v-model="consultationForm.topic"
                    required
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">Pilih topik konsultasi</option>
                    <option value="career-planning">Perencanaan Karir</option>
                    <option value="cv-review">Review CV</option>
                    <option value="interview-prep">Persiapan Interview</option>
                    <option value="skill-development">Pengembangan Skill</option>
                    <option value="job-search">Strategi Pencarian Kerja</option>
                    <option value="other">Lainnya</option>
                  </select>
                </div>

                <div>
                  <label for="message" class="block text-sm font-medium text-gray-700 mb-2">
                    Pesan/Pertanyaan
                  </label>
                  <textarea
                    id="message"
                    v-model="consultationForm.message"
                    rows="4"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-vertical"
                    placeholder="Ceritakan situasi atau pertanyaan Anda..."
                  ></textarea>
                </div>

                <button type="submit" class="w-full btn-primary">
                  Kirim Permintaan Konsultasi
                </button>
              </form>
            </div>

            <!-- Consultation Info -->
            <div class="space-y-6">
              <div class="bg-white rounded-lg shadow-sm p-8">
                <h3 class="text-xl font-bold text-gray-900 mb-4">Layanan Konsultasi</h3>
                <div class="space-y-4">
                  <div class="flex items-start space-x-3">
                    <svg class="w-5 h-5 text-green-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                    </svg>
                    <div>
                      <h4 class="font-medium text-gray-900">Konsultasi Personal</h4>
                      <p class="text-gray-600 text-sm">Sesi one-on-one dengan konselor karir berpengalaman</p>
                    </div>
                  </div>
                  <div class="flex items-start space-x-3">
                    <svg class="w-5 h-5 text-green-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                    </svg>
                    <div>
                      <h4 class="font-medium text-gray-900">Review CV & Portfolio</h4>
                      <p class="text-gray-600 text-sm">Evaluasi dan saran perbaikan untuk CV dan portfolio Anda</p>
                    </div>
                  </div>
                  <div class="flex items-start space-x-3">
                    <svg class="w-5 h-5 text-green-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                    </svg>
                    <div>
                      <h4 class="font-medium text-gray-900">Mock Interview</h4>
                      <p class="text-gray-600 text-sm">Simulasi wawancara kerja dengan feedback konstruktif</p>
                    </div>
                  </div>
                  <div class="flex items-start space-x-3">
                    <svg class="w-5 h-5 text-green-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                    </svg>
                    <div>
                      <h4 class="font-medium text-gray-900">Perencanaan Karir</h4>
                      <p class="text-gray-600 text-sm">Strategi jangka panjang untuk pengembangan karir</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="bg-primary-50 rounded-lg p-6">
                <h3 class="text-lg font-bold text-primary-900 mb-2">Jadwal Konsultasi</h3>
                <div class="text-primary-800 text-sm space-y-1">
                  <p><strong>Senin - Jumat:</strong> 08:00 - 16:00</p>
                  <p><strong>Sabtu:</strong> 08:00 - 12:00</p>
                  <p><strong>Durasi:</strong> 45-60 menit per sesi</p>
                  <p><strong>Format:</strong> Online/Offline</p>
                </div>
              </div>

              <div class="bg-white rounded-lg shadow-sm p-6">
                <h3 class="text-lg font-bold text-gray-900 mb-4">Konselor Kami</h3>
                <div class="space-y-4">
                  <div class="flex items-center space-x-3">
                    <img src="https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20indonesian%20female%20counselor%20formal%20portrait&image_size=square" alt="Siti Nurhaliza" class="w-12 h-12 rounded-full object-cover">
                    <div>
                      <h4 class="font-medium text-gray-900">Siti Nurhaliza, S.Pd</h4>
                      <p class="text-gray-600 text-sm">Konselor Karir Senior</p>
                    </div>
                  </div>
                  <div class="flex items-center space-x-3">
                    <img src="https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20indonesian%20female%20psychologist%20formal%20portrait&image_size=square" alt="Maya Sari" class="w-12 h-12 rounded-full object-cover">
                    <div>
                      <h4 class="font-medium text-gray-900">Maya Sari, S.Psi</h4>
                      <p class="text-gray-600 text-sm">Psikolog Karir</p>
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
import type { CVTemplate, CareerTip } from '@/types'

// Active tab
const activeTab = ref('cv-templates')

// Tabs
const tabs = ref([
  { id: 'cv-templates', name: 'Template CV' },
  { id: 'career-tips', name: 'Tips Karir' },
  { id: 'interview-prep', name: 'Persiapan Interview' },
  { id: 'consultation', name: 'Konsultasi' }
])

// CV Templates
const cvTemplates = ref<CVTemplate[]>([
  {
    id: '1',
    name: 'Modern Professional',
    category: 'IT',
    description: 'Template modern untuk posisi IT dan teknologi',
    preview: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20professional%20CV%20template%20clean%20design%20IT%20technology&image_size=portrait_4_3',
    downloadUrl: '/templates/modern-professional.docx'
  },
  {
    id: '2',
    name: 'Creative Designer',
    category: 'Design',
    description: 'Template kreatif untuk posisi desain dan kreatif',
    preview: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=creative%20designer%20CV%20template%20colorful%20artistic%20design&image_size=portrait_4_3',
    downloadUrl: '/templates/creative-designer.docx'
  },
  {
    id: '3',
    name: 'Business Executive',
    category: 'Business',
    description: 'Template formal untuk posisi bisnis dan manajemen',
    preview: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=business%20executive%20CV%20template%20formal%20professional%20corporate&image_size=portrait_4_3',
    downloadUrl: '/templates/business-executive.docx'
  },
  {
    id: '4',
    name: 'Fresh Graduate',
    category: 'Entry Level',
    description: 'Template untuk fresh graduate dan entry level',
    preview: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=fresh%20graduate%20CV%20template%20simple%20clean%20entry%20level&image_size=portrait_4_3',
    downloadUrl: '/templates/fresh-graduate.docx'
  },
  {
    id: '5',
    name: 'Marketing Specialist',
    category: 'Marketing',
    description: 'Template untuk posisi marketing dan komunikasi',
    preview: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=marketing%20specialist%20CV%20template%20dynamic%20communication&image_size=portrait_4_3',
    downloadUrl: '/templates/marketing-specialist.docx'
  },
  {
    id: '6',
    name: 'Technical Engineer',
    category: 'Engineering',
    description: 'Template untuk posisi teknik dan engineering',
    preview: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=technical%20engineer%20CV%20template%20structured%20engineering&image_size=portrait_4_3',
    downloadUrl: '/templates/technical-engineer.docx'
  }
])

// Career Tips
const careerTips = ref<CareerTip[]>([
  {
    id: '1',
    title: 'Membangun Personal Branding',
    description: 'Pelajari cara membangun citra profesional yang kuat di dunia digital dan offline.',
    content: 'Konten lengkap tentang personal branding...',
    category: 'Personal Development',
    icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
  },
  {
    id: '2',
    title: 'Networking yang Efektif',
    description: 'Strategi membangun jaringan profesional yang dapat membantu karir Anda.',
    content: 'Konten lengkap tentang networking...',
    category: 'Networking',
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
  },
  {
    id: '3',
    title: 'Skill yang Dibutuhkan Industri',
    description: 'Identifikasi dan kembangkan skill yang paling dicari oleh industri saat ini.',
    content: 'Konten lengkap tentang skill industri...',
    category: 'Skill Development',
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
  },
  {
    id: '4',
    title: 'Negosiasi Gaji',
    description: 'Tips dan strategi untuk menegosiasikan gaji dan benefit yang sesuai.',
    content: 'Konten lengkap tentang negosiasi gaji...',
    category: 'Salary Negotiation',
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1'
  }
])

// Common interview questions
const commonQuestions = ref([
  {
    id: 1,
    question: 'Ceritakan tentang diri Anda',
    tip: 'Fokus pada pengalaman profesional dan pencapaian yang relevan dengan posisi yang dilamar.'
  },
  {
    id: 2,
    question: 'Mengapa Anda tertarik dengan posisi ini?',
    tip: 'Tunjukkan riset Anda tentang perusahaan dan bagaimana posisi ini sesuai dengan tujuan karir Anda.'
  },
  {
    id: 3,
    question: 'Apa kelebihan dan kekurangan Anda?',
    tip: 'Untuk kelebihan, berikan contoh konkret. Untuk kekurangan, pilih yang tidak kritis dan tunjukkan upaya perbaikan.'
  },
  {
    id: 4,
    question: 'Di mana Anda melihat diri Anda 5 tahun ke depan?',
    tip: 'Tunjukkan ambisi yang realistis dan selaras dengan jalur karir di perusahaan tersebut.'
  },
  {
    id: 5,
    question: 'Mengapa Anda meninggalkan pekerjaan sebelumnya?',
    tip: 'Berikan alasan positif seperti mencari tantangan baru atau pengembangan karir, hindari kritik terhadap mantan employer.'
  },
  {
    id: 6,
    question: 'Berapa ekspektasi gaji Anda?',
    tip: 'Lakukan riset standar gaji untuk posisi tersebut dan berikan range yang realistis berdasarkan pengalaman Anda.'
  }
])

// Consultation form
const consultationForm = ref({
  name: '',
  email: '',
  phone: '',
  topic: '',
  message: ''
})

// Methods
const previewTemplate = (template: CVTemplate) => {
  // In real app, this would open a modal or new window with template preview
  alert(`Preview template: ${template.name}`)
}

const downloadTemplate = (template: CVTemplate) => {
  // In real app, this would trigger file download
  alert(`Download template: ${template.name}`)
}

const readMore = (tip: CareerTip) => {
  // In real app, this would navigate to detailed article
  alert(`Baca artikel: ${tip.title}`)
}

const submitConsultation = () => {
  // In real app, this would submit to API
  alert('Permintaan konsultasi berhasil dikirim! Tim kami akan menghubungi Anda segera.')
  
  // Reset form
  consultationForm.value = {
    name: '',
    email: '',
    phone: '',
    topic: '',
    message: ''
  }
}
</script>