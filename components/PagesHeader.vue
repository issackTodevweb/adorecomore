<!-- components/StandaloneNavbar.vue -->
<template>
    <div>
      <!-- Spacer to prevent content from hiding behind fixed navbar -->
      <div class="h-20"></div>
      
      <!-- Fixed Navbar -->
      <nav class="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-20 items-center">
            <!-- Company Name (Left) -->
            <div class="flex-shrink-0 font-bold text-2xl tracking-tight">
              <NuxtLink to="/" class="flex items-center space-x-2 text-blue-600">
                <!-- You can add a small logo icon here -->
                <span class="text-blue-400">Adore</span>
                <span>Comores</span>
              </NuxtLink>
            </div>
  
            <!-- Desktop Menu (Center) -->
            <div class="hidden md:flex items-center justify-center flex-1">
              <div class="flex space-x-8">
                <NuxtLink to="/" class="px-3 py-2 text-sm font-medium uppercase tracking-wider text-blue-600 hover:text-blue-800 transition-colors duration-200">
                  Home
                </NuxtLink>
                <NuxtLink to="/about" class="px-3 py-2 text-sm font-medium uppercase tracking-wider text-blue-600 hover:text-blue-800 transition-colors duration-200">
                  About
                </NuxtLink>
                <NuxtLink to="/services" class="px-3 py-2 text-sm font-medium uppercase tracking-wider text-blue-600 hover:text-blue-800 transition-colors duration-200">
                  Services
                </NuxtLink>
                <NuxtLink to="/contact" class="px-3 py-2 text-sm font-medium uppercase tracking-wider text-blue-600 hover:text-blue-800 transition-colors duration-200">
                  Contact
                </NuxtLink>
              </div>
            </div>
  
            <!-- Book Now Button (Right) -->
            <div class="hidden md:block">
              <NuxtLink to="/book" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md text-sm font-medium uppercase tracking-wider shadow-md transition-all duration-300 hover:shadow-lg">
                Book Now
              </NuxtLink>
            </div>
  
            <!-- Mobile Menu Button -->
            <div class="md:hidden flex items-center">
              <button @click="toggleMenu" type="button" class="text-blue-600 hover:text-blue-800">
                <span v-if="!isMenuOpen">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </span>
                <span v-else>
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
  
        <!-- Mobile Menu -->
        <div v-if="isMenuOpen" class="md:hidden">
          <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100">
            <NuxtLink to="/" class="text-blue-600 hover:bg-blue-100 block px-3 py-2 rounded-md font-medium">Home</NuxtLink>
            <NuxtLink to="/about" class="text-blue-600 hover:bg-blue-100 block px-3 py-2 rounded-md font-medium">About</NuxtLink>
            <NuxtLink to="/services" class="text-blue-600 hover:bg-blue-100 block px-3 py-2 rounded-md font-medium">Services</NuxtLink>
            <NuxtLink to="/contact" class="text-blue-600 hover:bg-blue-100 block px-3 py-2 rounded-md font-medium">Contact</NuxtLink>
            <NuxtLink to="/book" class="bg-blue-600 hover:bg-blue-700 text-white block px-3 py-2 rounded-md font-medium">Book Now</NuxtLink>
          </div>
        </div>
      </nav>
    </div>
  </template>
  
  <script setup>
  const isMenuOpen = ref(false);
  
  const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value;
  };
  </script>