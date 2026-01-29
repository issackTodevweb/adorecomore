<template>
    <div class="relative h-screen overflow-hidden">
      <!-- Integrated Sticky Navbar -->
      <nav class="fixed top-0 left-0 w-full z-50 transition-all duration-300" :class="{
        'bg-white/90 backdrop-blur-sm shadow-md': scrolled,
        'bg-white/20 backdrop-blur-sm': !scrolled,
      }">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-20 items-center">
            <!-- Company Name (Left) -->
            <div class="flex-shrink-0 font-bold text-2xl tracking-tight">
              <NuxtLink to="/" class="flex items-center space-x-2" 
                :class="{ 'text-blue-600': scrolled, 'text-black': !scrolled }">
                <img src="/AdoreComores-Logo-photo1.png" alt="Adore Comores Logo"
                  class="h-8 md:h-10 lg:h-12 w-auto transition-all duration-300" loading="eager" />
              </NuxtLink>
            </div>

            <!-- Desktop Menu (Center) -->
            <div class="hidden lg:flex items-center justify-center flex-1 ml-8 xl:ml-12">
              <div class="flex space-x-6 xl:space-x-10">
                <NuxtLink to="/"
                  class="px-2 xl:px-3 font-medium py-2 text-sm xl:text-lg uppercase tracking-wider transition-colors duration-200" :class="{
                    'text-black hover:text-blue-800': scrolled,
                    'text-black hover:text-blue-600': !scrolled,
                  }">
                  {{ $t('navbar.home') }}
                </NuxtLink>

                <!-- Our Trip Dropdown -->
                <div class="relative group">
                  <NuxtLink to="/ourtrip"
                    class="px-2 xl:px-3 font-medium py-2 text-sm xl:text-lg uppercase tracking-wider transition-colors duration-200 flex items-center space-x-1" :class="{
                      'text-black hover:text-blue-800': scrolled,
                      'text-black hover:text-blue-600': !scrolled,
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
                    class="px-2 xl:px-3 font-medium py-2 text-sm xl:text-lg uppercase tracking-wider transition-colors duration-200 flex items-center space-x-1" :class="{
                      'text-black hover:text-blue-800': scrolled,
                      'text-black hover:text-blue-600': !scrolled,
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
                    'text-black hover:text-blue-600': !scrolled,
                  }">
                  {{ $t('navbar.gallery') }}
                </NuxtLink>

                <NuxtLink to="/feedback"
                  class="px-2 xl:px-3 font-medium py-2 text-sm xl:text-lg uppercase tracking-wider transition-colors duration-200" :class="{
                    'text-black hover:text-blue-800': scrolled,
                    'text-black hover:text-blue-600': !scrolled,
                  }">
                  {{ $t('navbar.feedback') }}
                </NuxtLink>

                <NuxtLink to="/adore-express"
                  class="px-2 xl:px-3 font-medium py-2 text-sm xl:text-lg uppercase tracking-wider transition-colors duration-200" :class="{
                    'text-black hover:text-blue-800': scrolled,
                    'text-black hover:text-blue-600': !scrolled,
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
              <button @click="toggleMobileMenu" type="button" :class="{
                'text-blue-600 hover:text-blue-800': scrolled,
                'text-black hover:text-blue-600': !scrolled,
              }">
                <span v-if="!isMobileMenuOpen">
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
        <div v-if="isMobileMenuOpen" class="lg:hidden">
          <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black/90 backdrop-blur-sm shadow-lg">
            <NuxtLink to="/" class="text-white hover:bg-blue-100 hover:text-black block px-3 py-3 rounded-md font-medium text-base">{{ $t('navbar.home') }}</NuxtLink>
            
            <!-- Mobile Our Trip Section -->
            <div class="space-y-1">
              <NuxtLink to="/ourtrip" class="text-white hover:bg-blue-100 hover:text-black block px-3 py-3 rounded-md font-medium text-base">{{ $t('navbar.ourTrip') }}</NuxtLink>
              <NuxtLink to="/ourtrip?type=packages" class="text-blue-300 hover:bg-blue-100 hover:text-black block px-6 py-2 rounded-md text-sm">
                {{ $t('navbar.packages') }}
              </NuxtLink>
              <NuxtLink to="/ourtrip?type=excursions" class="text-blue-300 hover:bg-blue-100 hover:text-black block px-6 py-2 rounded-md text-sm">
                {{ $t('navbar.excursions') }}
              </NuxtLink>
            </div>

            <!-- Mobile About Section -->
            <div class="space-y-1">
              <div class="text-white px-3 py-3 font-medium text-base">{{ $t('navbar.about') }}</div>
              <NuxtLink to="/about#comoros" class="text-blue-300 hover:bg-blue-100 hover:text-black block px-6 py-2 rounded-md text-sm">
                {{ $t('navbar.comoros') }}
              </NuxtLink>
              <NuxtLink to="/about#adore-comores" class="text-blue-300 hover:bg-blue-100 hover:text-black block px-6 py-2 rounded-md text-sm">
                {{ $t('navbar.adoreComores') }}
              </NuxtLink>
            </div>

            <NuxtLink to="/gallery" class="text-white hover:bg-blue-100 hover:text-black block px-3 py-3 rounded-md font-medium text-base">{{ $t('navbar.gallery') }}</NuxtLink>
            
            <NuxtLink to="/feedback" class="text-white hover:bg-blue-100 hover:text-black block px-3 py-3 rounded-md font-medium text-base">
              {{ $t('navbar.feedback') }}
            </NuxtLink>

            <NuxtLink to="/adore-express" class="text-white hover:bg-blue-100 hover:text-black block px-3 py-3 rounded-md font-medium text-base">
              ADORE EXPRESS
            </NuxtLink>

            <!-- Contact Us in Mobile Menu -->
            <div class="pt-2 border-t border-gray-500">
              <NuxtLink to="/contact" class="bg-blue-600 hover:bg-blue-700 text-white block px-3 py-3 rounded-md font-medium text-base text-center">
                {{ $t('navbar.contactUs') }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </nav>
      <!-- Background Image Carousel -->
      <div class="absolute inset-0 w-full h-full bg-black">
        <transition-group name="fade" tag="div" class="h-full">
          <div 
            v-for="(image, index) in carouselImages" 
            :key="image.src"
            v-show="currentImageIndex === index"
            class="absolute inset-0 w-full h-full transition-opacity duration-1000"
          >
            <NuxtImg 
              :src="String(image.src)" 
              :alt="String(image.alt)"
              class="w-full h-full object-cover opacity-100" 
              :loading="index === 0 ? 'eager' : 'lazy'"
              preset="hero"
              quality="85"
              format="webp"
              @load="onImageLoad(index)"
            />
          </div>
        </transition-group>
      </div>
  
      <!-- Hero Content -->
      <div class="relative z-10 flex flex-col h-full justify-between items-center text-center text-white">
        <!-- Title -->
        <div class="pt-42"> <!-- Adjusts distance from top -->
          <h1 class=" hero-text italic text-gray-900 text-4xl sm:text-5xl md:text-6xl  uppercase tracking-wider" style="text-shadow: 0 0 3px white, 0 0 6px white, 0 0 9px white;">
            {{ $t('home.Titre') }}
          </h1>
        </div>
  
        <!-- Button -->
        <div class="pb-32"> <!-- Adjusts distance from bottom -->
          <NuxtLink 
            to="/about" 
            class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-full text-lg transition-colors duration-300 shadow-lg"
          >
            {{ $t('home.button') }}
          </NuxtLink>
        </div>
      </div>
  
      <!-- Carousel Navigation Dots -->
      <div class="absolute bottom-8 left-0 right-0 z-20 flex justify-center">
        <div class="flex space-x-3">
          <button 
            v-for="(_, index) in carouselImages" 
            :key="index"
            @click="currentImageIndex = index"
            class="w-3 h-3 rounded-full transition-colors duration-300 focus:outline-none"
            :class="currentImageIndex === index ? 'bg-white' : 'bg-white/40 hover:bg-white/60'"
            :aria-label="`Go to slide ${index + 1}`"
          ></button>
        </div>
      </div>
    </div>
  </template>
  
  
  <script setup>
  import { ref, onMounted, onBeforeUnmount } from 'vue';
  
  // Carousel images data
  const carouselImages = [
  { 
    src: "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304171/IMG_0670_compressed_aniido.webp", 
    alt: 'Land excursion in Comoros'
  },
  { 
    src: "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304160/Gala_compressed_jjf6cd.webp", 
    alt: 'Traditional Comorian village' 
  }, 
  { 
    src: "https://res.cloudinary.com/dflnckrc2/image/upload/v1768894330/iclete_j4ixct.jpg", 
    alt: 'Traditional Comorian village' 
  },
  { 
    src: "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769521453/Sea_Coral.jpg_3_rp9gp9.jpg", 
    alt: 'Diving in Comoros waters' 
  },
  { 
    src: "https://res.cloudinary.com/dflnckrc2/image/upload/v1768891720/Moheli_4_efrgdg.jpg", 
    alt: 'Tropical waterfall in Comoros' 
  },
  { 
    src: "https://res.cloudinary.com/dflnckrc2/image/upload/v1768892510/IMG_2036_tm1pjp.jpg", 
    alt: 'Beautiful beach in Comoros' 
  },
  { 
    src: "https://res.cloudinary.com/dflnckrc2/image/upload/v1768892517/IMG_2256_mbq6uh.jpg", 
    alt: 'Comoros cultural experience' 
  }
  

];

  
  // Current image index and timer for auto-rotation
  const currentImageIndex = ref(0);
  let intervalId = null;
  
  // Track loaded images for performance
  const loadedImages = ref(new Set());

  // Mobile menu state
  const isMobileMenuOpen = ref(false);
  
  // Scroll state for sticky navbar
  const scrolled = ref(false);

  const toggleMobileMenu = () => {
    isMobileMenuOpen.value = !isMobileMenuOpen.value;
  };

  // Image loading optimization
  const onImageLoad = (index) => {
    loadedImages.value.add(index);
  };
  
  // Start auto-rotation
  const startCarousel = () => {
    intervalId = setInterval(() => {
      currentImageIndex.value = (currentImageIndex.value + 1) % carouselImages.length;
    }, 5000); // Change image every 5 seconds
  };

  // Handle scroll for sticky navbar
  const handleScroll = () => {
    if (window.scrollY > 50) {
      scrolled.value = true;
    } else {
      scrolled.value = false;
    }
  };
  
  // Lifecycle hooks
  onMounted(() => {
    startCarousel();
    window.addEventListener("scroll", handleScroll);
  });
  
  onBeforeUnmount(() => {
    if (intervalId) clearInterval(intervalId);
    window.removeEventListener("scroll", handleScroll);
  });
  </script>
  
  <style scoped>

  .hero-text {
    font-family: Fontania;
  }
  /* Transition effects for the carousel */
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 1s ease;
  }
  
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
  
  .fade-enter-to,
  .fade-leave-from {
    opacity: 1;
  }
  </style>