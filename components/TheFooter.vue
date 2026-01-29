<!-- components/AppFooter.vue -->
<template>
  <footer class="bg-white text-black pt-16 pb-8 mt-6">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <!-- About Column -->
        <div>
          <!-- <h3 class="text-xl font-bold mb-4 text-blue-600">About Adore Comores</h3> -->
          <img src="/AdoreComores-Logo-photo1.png" alt="Adore Comores" class="h-12 mb-4" loading="lazy" />
          <p class="text-gray-700 mb-4">
              {{ $t('footer.details') }}
          </p>
          <div class="flex space-x-4">
            <a href="https://www.facebook.com/AdoreComores" class="text-gray-600 hover:text-blue-600 transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/adorecomores/" class="text-gray-600 hover:text-blue-600 transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="https://www.youtube.com/@adorecomores2992" class="text-gray-600 hover:text-blue-600 transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Contact Information -->
        <div>
          <h3 class="text-xl font-bold mb-4 text-blue-600">Contact Info</h3>
          <ul class="space-y-4">
            <li class="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 mr-3 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span class="text-gray-700">BP5616, Mtsangani, Moroni, Comoros</span>
            </li>
            <li class="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 mr-3 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span class="text-gray-700">+269 361 6010</span>
            </li>
            <li class="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 mr-3 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span class="text-gray-700">info@adorecomores.com</span>
            </li>
            <li class="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 mr-3 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="text-gray-700">
                Open Hours: Mon-Thurs 0800-1700, Fri-Sat 0800 - 1230
              </span>
            </li>
          </ul>
        </div>

                        <!-- Contact adore express -->
        <div>
          <h3 class="text-xl font-bold mb-4 text-blue-600">Adore Comores Express</h3>
          <ul class="space-y-4">
            <li class="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 mr-3 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span class="text-gray-700">+2693207223</span>
            </li>
            <li class="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 mr-3 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span class="text-gray-700">info.acx@adorecomores.com</span>
            </li>
            <li class="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 mr-3 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
              <!-- On remplace le span par une balise lien <a> -->
              <a href="https://www.facebook.com/share/1BiqaAe4zs/" 
                 target="_blank" 
                 class="text-gray-700 hover:text-blue-600 no-underline transition-colors duration-200">
                Adore Comores Express
              </a>
            </li>

            <li class="flex items-start">
              <svg xmlns="http://www.w3.org" class="w-5 h-5 mr-3 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <a href="https://www.instagram.com/adorecomores.express269?igsh=MXUyYjg3bGl4czBqOA==" 
                 target="_blank" 
                 class="text-gray-700 hover:text-blue-600 no-underline transition-colors duration-200">
                adorecomores.express
              </a>
            </li>
          </ul>
        </div>
        
        <!-- Quick Links -->
        <div>
          <h3 class="text-xl font-bold mb-4 text-blue-600">Quick Links</h3>
          <ul class="space-y-2">
            <li>
              <NuxtLink to="/" class="text-gray-700 hover:text-blue-600 transition-colors duration-300">{{ $t('footer.home') }}</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/about" class="text-gray-700 hover:text-blue-600 transition-colors duration-300">{{ $t('footer.about') }}</NuxtLink>
            </li>
            <li>
              <a href="#" class="text-gray-700 hover:text-blue-600 transition-colors duration-300">Destinations</a>
            </li>
            <li>
              <a href="/ourtrip?type=packages" class="text-gray-700 hover:text-blue-600 transition-colors duration-300">{{ $t('footer.packages') }}</a>
            </li>
            <li>
              <NuxtLink to="/adore-express" class="text-gray-700 hover:text-blue-600 transition-colors duration-300">Adore Express</NuxtLink>
            </li>
            <li>
              <a href="https://www.youtube.com/@adorecomores2992" class="text-gray-700 hover:text-blue-600 transition-colors duration-300">Blog</a>
            </li>
            <li>
              <NuxtLink to="/contact" class="text-gray-700 hover:text-blue-600 transition-colors duration-300">{{ $t('footer.contactUs') }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
      
      <div class="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
        <p class="text-gray-600 text-center md:text-left">
          &copy; {{ new Date().getFullYear() }} Adore Comores. All rights reserved.
        </p>
        <div class="flex flex-wrap justify-center gap-4 mt-4 md:mt-0">
          <a href="#" class="text-gray-700 hover:text-blue-600 transition-colors duration-300 text-sm">Privacy Policy</a>
          <a href="#" class="text-gray-700 hover:text-blue-600 transition-colors duration-300 text-sm">Terms of Service</a>
          <p class="text-gray-600 italic">
            "Ecotourism with Passion"
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
// No script needed since we removed the newsletter subscription functionality
</script>