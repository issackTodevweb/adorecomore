<!-- components/Navbar.vue -->
<template>
  <nav class="fixed top-0 left-0 w-full z-50 transition-all duration-300" :class="{
    'bg-white/90 backdrop-blur-sm shadow-md': scrolled,
    'bg-transparent': !scrolled,
  }">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-20 items-center">
        <!-- Company Name (Left) -->
        <div class="flex-shrink-0 font-bold text-2xl tracking-tight">
          <NuxtLink to="/" class="flex items-center space-x-2"
            :class="{ 'text-blue-600': scrolled, 'text-white': !scrolled }">
            <img src="/AdoreComores-Logo-photo1.png" alt="Adore Comores Logo"
              class="h-8 md:h-10 lg:h-12 w-auto transition-all duration-300" loading="eager" />
          </NuxtLink>
        </div>

        <!-- Desktop Menu (Center) -->
        <div class="hidden lg:flex items-center justify-center flex-1">
          <div class="flex space-x-4 xl:space-x-8">
            <NuxtLink to="/"
              class="px-2 xl:px-3 font-medium py-2 text-sm xl:text-lg uppercase tracking-wider transition-colors duration-200" :class="{
                'text-black hover:text-blue-800': scrolled,
                'text-black hover:text-blue-500': !scrolled,
              }">
              {{ $t('navbar.home') }}
            </NuxtLink>

            <!-- Our Trip Dropdown -->
            <div class="relative group">
              <NuxtLink to="/ourtrip"
                class="px-2 xl:px-3 font-medium py-2 text-sm xl:text-lg uppercase tracking-wider transition-colors duration-200 flex items-center space-x-1" 
                :class="{
                  'text-black hover:text-blue-800': scrolled,
                  'text-black hover:text-blue-500': !scrolled,
                }">
                <span>{{ $t('navbar.ourTrip') }}</span>
                <svg class="w-3 h-3 xl:w-4 xl:h-4 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </NuxtLink>
              
              <!-- Our Trip Dropdown Menu -->
              <div class="absolute top-full left-0 mt-1 w-44 xl:w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div class="py-2">
                  <NuxtLink to="/ourtrip?type=packages" 
                    class="block px-3 xl:px-4 py-2 text-xs xl:text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200">
                    {{ $t('navbar.packages') }}
                  </NuxtLink>
                  <NuxtLink to="/ourtrip?type=excursions" 
                    class="block px-3 xl:px-4 py-2 text-xs xl:text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200">
                    {{ $t('navbar.excursions') }}
                  </NuxtLink>
                </div>
              </div>
            </div>

            <!-- About Dropdown -->
            <div class="relative group">
              <NuxtLink to="/about"
                class="px-2 xl:px-3 font-medium py-2 text-sm xl:text-lg uppercase tracking-wider transition-colors duration-200 flex items-center space-x-1" 
                :class="{
                  'text-black hover:text-blue-800': scrolled,
                  'text-black hover:text-blue-500': !scrolled,
                }">
                <span>{{ $t('navbar.about') }}</span>
                <svg class="w-3 h-3 xl:w-4 xl:h-4 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </NuxtLink>
              
              <!-- About Dropdown Menu -->
              <div class="absolute top-full left-0 mt-1 w-44 xl:w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div class="py-2">
                  <NuxtLink to="/about#adore-comores" 
                    class="block px-3 xl:px-4 py-2 text-xs xl:text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200">
                     {{ $t('navbar.adoreComores') }}
                  </NuxtLink>
                  <NuxtLink to="/about#comoros" 
                    class="block px-3 xl:px-4 py-2 text-xs xl:text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200">
                     {{ $t('navbar.comoros') }}
                  </NuxtLink>
                  
                </div>
              </div>
            </div>

            <NuxtLink to="/gallery"
              class="px-2 xl:px-3 font-medium py-2 text-sm xl:text-lg uppercase tracking-wider transition-colors duration-200" :class="{
                'text-black hover:text-blue-800': scrolled,
                'text-black hover:text-blue-500': !scrolled,
              }">
              {{ $t('navbar.gallery') }}
            </NuxtLink>

            <NuxtLink to="/feedback"
              class="px-2 xl:px-3 font-medium py-2 text-sm xl:text-lg uppercase tracking-wider transition-colors duration-200" :class="{
                'text-black hover:text-blue-800': scrolled,
                'text-black hover:text-blue-500': !scrolled,
              }">
              {{ $t('navbar.feedback') }}
            </NuxtLink>

            <NuxtLink to="/adore-express"
              class="px-2 xl:px-3 font-medium py-2 text-sm xl:text-lg uppercase tracking-wider transition-colors duration-200" :class="{
                'text-black hover:text-blue-800': scrolled,
                'text-black hover:text-blue-500': !scrolled,
              }">
              ADORE EXPRESS
            </NuxtLink>
          </div>
        </div>

        <!-- Language Switcher and Contact Button (Right) -->
        <div class="hidden lg:flex items-center space-x-2 xl:space-x-4">
          <LanguageSwitcher />
          <NuxtLink to="/contact"
            class="bg-black text-sm xl:text-lg font-bold hover:bg-blue-700 text-white px-4 xl:px-6 py-2 xl:py-3 rounded-md uppercase tracking-wider shadow-md transition-all duration-300 hover:shadow-lg whitespace-nowrap">
            {{ $t('navbar.contactUs') }}
          </NuxtLink>
        </div>

        <!-- Mobile Menu Button -->
        <div class="lg:hidden flex items-center space-x-2">
          <LanguageSwitcher />
          <button @click="toggleMenu" type="button" :class="{
            'text-blue-600 hover:text-blue-800': scrolled,
            'text-white hover:text-blue-500': !scrolled,
          }">
            <span v-if="!isMenuOpen">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </span>
            <span v-else>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="isMenuOpen" class="lg:hidden">
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/95 backdrop-blur-sm shadow-lg">
        <NuxtLink to="/" class="text-blue-600 hover:bg-blue-100 block px-3 py-3 rounded-md font-medium text-base">{{ $t('navbar.home') }}</NuxtLink>
        
        <!-- Mobile Our Trip Section -->
        <div class="space-y-1">
          <NuxtLink to="/ourtrip" class="text-blue-600 hover:bg-blue-100 block px-3 py-3 rounded-md font-medium text-base">{{ $t('navbar.ourTrip') }}</NuxtLink>
          <NuxtLink to="/ourtrip?type=packages" class="text-blue-500 hover:bg-blue-50 block px-6 py-2 rounded-md text-sm">
            {{ $t('navbar.packages') }}
          </NuxtLink>
          <NuxtLink to="/ourtrip?type=excursions" class="text-blue-500 hover:bg-blue-50 block px-6 py-2 rounded-md text-sm">
            {{ $t('navbar.excursions') }}
          </NuxtLink>
        </div>

        <!-- Mobile About Section -->
        <div class="space-y-1">
          <div class="text-blue-600 px-3 py-3 font-medium text-base">{{ $t('navbar.about') }}</div>
          <NuxtLink to="/about-comoros" class="text-blue-500 hover:bg-blue-50 block px-6 py-2 rounded-md text-sm">
            {{ $t('navbar.comoros') }}
          </NuxtLink>
          <NuxtLink to="/about-adore-comores" class="text-blue-500 hover:bg-blue-50 block px-6 py-2 rounded-md text-sm">
            {{ $t('navbar.adoreComores') }}
          </NuxtLink>
        </div>

        <NuxtLink to="/gallery" class="text-blue-600 hover:bg-blue-100 block px-3 py-3 rounded-md font-medium text-base">{{ $t('navbar.gallery') }}</NuxtLink>
        
        <NuxtLink to="/feedback" class="text-blue-600 hover:bg-blue-100 block px-3 py-3 rounded-md font-medium text-base">
          {{ $t('navbar.clientFeedback') }}
        </NuxtLink>

        <NuxtLink to="/adore-express" class="text-blue-600 hover:bg-blue-100 block px-3 py-3 rounded-md font-medium text-base">
          ADORE EXPRESS
        </NuxtLink>

        <!-- Contact Us in Mobile Menu -->
        <div class="pt-2 border-t border-gray-200">
          <NuxtLink to="/contact" class="bg-blue-600 hover:bg-blue-700 text-white block px-3 py-3 rounded-md font-medium text-base text-center">
            {{ $t('navbar.contactUs') }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
const isMenuOpen = ref(false);
const scrolled = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

// Add scroll event listener to change navbar style on scroll
onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

const handleScroll = () => {
  if (window.scrollY > 50) {
    scrolled.value = true;
  } else {
    scrolled.value = false;
  }
};
</script>