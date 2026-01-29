<!-- components/ComoresVideoSection.vue -->
<template>
    <section class="relative py-16 md:py-20 overflow-hidden">
      <!-- Simple background with subtle texture -->
      <div class="absolute inset-0 bg-gray-50 bg-opacity-70"></div>
      
      <!-- Container for content -->
      <div class="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
        <!-- Section heading with accent -->
        <div class="mb-10 md:mb-16 text-center">
          <h2 class="inline-block text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 relative">
            <span class="relative inline-block">
              {{ $t('VideoSection.experience_comore') }}
              <span class="absolute -bottom-1 left-0 w-full h-1.5 bg-teal-500"></span>
            </span>
            <span class="block mt-2 text-lg md:text-2xl font-medium text-gray-600">{{ $t('VideoSection.details') }}</span>
          </h2>
        </div>
  
        <!-- Modern Video Carousel with 3D Stack -->
        <div class="relative max-w-6xl mx-auto mb-12 md:mb-16">
          <!-- 3D Carousel Container -->
          <div class="relative h-96 md:h-[500px] flex items-center justify-center perspective-1000">
            
            <!-- Video Cards Container -->
            <div class="relative w-full h-full flex items-center justify-center">
              
              <!-- Left Video (Behind) -->
              <div 
                class="absolute left-0 top-0 video-card-left"
              >
                <div class="relative w-80 md:w-96 rounded-xl overflow-hidden shadow-lg">
                  <div class="aspect-w-16 aspect-h-9 border border-gray-100">
                    <div 
                      v-if="!loadedVideos.has('prev')"
                      @click="loadVideo('prev')"
                      class="w-full h-full bg-black cursor-pointer flex items-center justify-center relative"
                    >
                      <img 
                        :src="String(videos[getPrevIndex()].thumbnailUrl)"
                        :alt="videos[getPrevIndex()].title"
                        class="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div class="absolute inset-0 flex items-center justify-center">
                        <div class="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                          <svg class="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                    <iframe 
                      v-else
                      class="w-full h-full bg-black"
                      :src="String(videos[getPrevIndex()].embedUrl)" 
                      frameborder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowfullscreen
                      :title="videos[getPrevIndex()].title"
                    ></iframe>
                  </div>
                  <div class="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-2 md:p-4">
                    <h3 class="text-white text-xs md:text-sm font-medium">{{ videos[getPrevIndex()].title }}</h3>
                  </div>
                </div>
              </div>

              <!-- Center Video (Main) -->
              <div 
                class="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 video-card-center"
              >
                <div class="relative w-96 md:w-[500px] rounded-xl overflow-hidden shadow-2xl">
                  <div class="aspect-w-16 aspect-h-9 border border-gray-100">
                    <div 
                      v-if="!loadedVideos.has('current')"
                      @click="loadVideo('current')"
                      class="w-full h-full bg-black cursor-pointer flex items-center justify-center relative"
                    >
                      <img 
                        :src="String(videos[currentVideoIndex].thumbnailUrl)"
                        :alt="videos[currentVideoIndex].title"
                        class="w-full h-full object-cover"
                        loading="eager"
                      />
                      <div class="absolute inset-0 flex items-center justify-center">
                        <div class="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center">
                          <svg class="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                    <iframe 
                      v-else
                      class="w-full h-full bg-black"
                      :src="String(videos[currentVideoIndex].embedUrl)" 
                      frameborder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowfullscreen
                      :title="videos[currentVideoIndex].title"
                    ></iframe>
                  </div>
                  <div class="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-3 md:p-6">
                    <h3 class="text-white text-sm md:text-xl font-medium">{{ videos[currentVideoIndex].title }}</h3>
                  </div>
                </div>
              </div>

              <!-- Right Video (Behind) -->
              <div 
                class="absolute right-0 top-0 video-card-right"
              >
                <div class="relative w-80 md:w-96 rounded-xl overflow-hidden shadow-lg">
                  <div class="aspect-w-16 aspect-h-9 border border-gray-100">
                    <div 
                      v-if="!loadedVideos.has('next')"
                      @click="loadVideo('next')"
                      class="w-full h-full bg-black cursor-pointer flex items-center justify-center relative"
                    >
                      <img 
                        :src="String(videos[getNextIndex()].thumbnailUrl)"
                        :alt="videos[getNextIndex()].title"
                        class="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div class="absolute inset-0 flex items-center justify-center">
                        <div class="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                          <svg class="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                    <iframe 
                      v-else
                      class="w-full h-full bg-black"
                      :src="String(videos[getNextIndex()].embedUrl)" 
                      frameborder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowfullscreen
                      :title="videos[getNextIndex()].title"
                    ></iframe>
                  </div>
                  <div class="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-2 md:p-4">
                    <h3 class="text-white text-xs md:text-sm font-medium">{{ videos[getNextIndex()].title }}</h3>
                  </div>
                </div>
              </div>

            </div>
          </div>
          
          <!-- Thumbnail preview strip -->
          
          
          <!-- Navigation arrows for mobile (below video) -->
          <div class="flex md:hidden justify-center mt-4 space-x-4">
            <button 
              @click="prevVideo" 
              class="p-2 rounded-full bg-white shadow-md text-gray-700 hover:text-teal-600 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400"
              aria-label="Previous video"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button 
              @click="nextVideo" 
              class="p-2 rounded-full bg-white shadow-md text-gray-700 hover:text-teal-600 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400"
              aria-label="Next video"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          
          <!-- Navigation arrows for larger screens -->
          <div class="hidden md:flex absolute -left-12 -right-12 top-1/3 justify-between">
            <button 
              @click="prevVideo" 
              class="p-3 rounded-full bg-white shadow-md text-gray-700 hover:text-teal-600 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400"
              aria-label="Previous video"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button 
              @click="nextVideo" 
              class="p-3 rounded-full bg-white shadow-md text-gray-700 hover:text-teal-600 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400"
              aria-label="Next video"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
  
        <!-- Social Media Links - Enhanced version -->
        <div class="mt-10 md:mt-16 relative">
          <div class="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-6 md:px-8 py-1 md:py-2 rounded-full shadow-md">
            <h3 class="text-sm md:text-base text-gray-700 font-medium">{{ $t('VideoSection.connexion') }}</h3>
          </div>
          
          <div class="border-t border-gray-200 pt-8 md:pt-10 pb-4">
            <div class="flex flex-wrap justify-center gap-6 md:gap-16">
              <!-- Instagram -->
              <a 
                href="https://www.instagram.com/adorecomores/" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="group flex flex-col items-center transition-transform hover:scale-110"
              >
                <div class="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-purple-500 via-pink-500 to-yellow-500 rounded-full p-0.5 mb-2 md:mb-3 shadow-md">
                  <div class="w-full h-full bg-white rounded-full flex items-center justify-center p-2 md:p-3">
                    <img src="/assets/images/icons/instagram.png" alt="" class="w-full h-full object-contain" />
                  </div>
                </div>
                <span class="text-xs md:text-base text-gray-700 group-hover:text-pink-500 transition-colors font-medium">adorecomores</span>
              </a>
              
              <!-- YouTube -->
              <a 
                href="https://www.youtube.com/@adorecomores2992" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="group flex flex-col items-center transition-transform hover:scale-110"
              >
                <div class="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-full p-0.5 mb-2 md:mb-3 shadow-md">
                  <div class="w-full h-full bg-white rounded-full flex items-center justify-center p-2 md:p-3">
                    <img src="/assets/images/icons/youtube.png" alt="" class="w-full h-full object-contain" />
                  </div>
                </div>
                <span class="text-xs md:text-base text-gray-700 group-hover:text-red-600 transition-colors font-medium">Adore Comores</span>
              </a>
              
              <!-- Facebook -->
              <a 
                href="https://www.facebook.com/AdoreComores" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="group flex flex-col items-center transition-transform hover:scale-110"
              >
                <div id="reviews" class="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full p-0.5 mb-2 md:mb-3 shadow-md">
                  <div class="w-full h-full bg-white rounded-full flex items-center justify-center p-2 md:p-3">
                    <img src="/assets/images/icons/facebook.png" alt="" class="w-full h-full object-contain" />
                  </div>
                </div>
                <span class="text-xs md:text-base text-gray-700 group-hover:text-blue-600 transition-colors font-medium">Adore Comores</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </template>
  
  <script setup>
  import { ref, onMounted, onBeforeUnmount } from 'vue';
  
  // Video data
  const videos = [
    {
      title: "Comoros: An Underexplored Tourism Potential",
      embedUrl: "https://www.youtube.com/embed/wD-5wcxnxfY?si=dF0xdYsXbJiX4_wk",
      thumbnailUrl: "https://img.youtube.com/vi/wD-5wcxnxfY/maxresdefault.jpg"
    },
    {
      title: "Discover Grande Comore",
      embedUrl: "https://www.youtube.com/embed/vCR_8Gl0utE?si=rowcU0jdFE-soLJb",
      thumbnailUrl: "https://img.youtube.com/vi/vCR_8Gl0utE/maxresdefault.jpg"
    },
    {
      title: "Moheli Island Adventure",
      embedUrl: "https://www.youtube.com/embed/bGOeSkFvdak?si=KkQekVU2tQmr712v",
      thumbnailUrl: "https://img.youtube.com/vi/bGOeSkFvdak/maxresdefault.jpg"
    }
  ];
  
  // Current index state
  const currentVideoIndex = ref(0);
  
  // Track loaded videos for performance
  const loadedVideos = ref(new Set());
  
  // Lazy load video function
  const loadVideo = (position) => {
    loadedVideos.value.add(position);
  };
  
  // Navigation methods
  const nextVideo = () => {
    currentVideoIndex.value = (currentVideoIndex.value + 1) % videos.length;
  };
  
  const prevVideo = () => {
    currentVideoIndex.value = (currentVideoIndex.value - 1 + videos.length) % videos.length;
  };

  // Helper methods for carousel display
  const getPrevIndex = () => {
    return (currentVideoIndex.value - 1 + videos.length) % videos.length;
  };

  const getNextIndex = () => {
    return (currentVideoIndex.value + 1) % videos.length;
  };
  
  // Auto-advance carousel with pause on user interaction
  let autoplayInterval = null;
  
  const startAutoplay = () => {
    autoplayInterval = setInterval(() => {
      nextVideo();
    }, 60000); // Change video every 60 seconds
  };
  
  const stopAutoplay = () => {
    if (autoplayInterval) {
      clearInterval(autoplayInterval);
      autoplayInterval = null;
    }
  };
  
  // Start autoplay on component mount
  onMounted(() => {
    startAutoplay();
  });
  
  // Clean up interval when component is destroyed
  onBeforeUnmount(() => {
    stopAutoplay();
  });
  </script>
  
  <style scoped>
  /* Aspect ratio styling */
  .aspect-w-16 {
    position: relative;
    padding-bottom: 56.25%; /* 16:9 Aspect Ratio */
  }
  .aspect-h-9 {
    position: relative;
  }
  .aspect-w-16 iframe, 
  .aspect-w-16 img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
  
  /* Shadow enhancements */
  .shadow-lg {
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  }
  
  /* 3D perspective for carousel */
  .perspective-1000 {
    perspective: 1000px;
  }

  /* 3D Transform utilities */
  .-rotate-y-12 {
    transform: rotateY(-12deg);
  }

  .rotate-y-12 {
    transform: rotateY(12deg);
  }

  /* Video card animations and styles */
  .video-card-left,
  .video-card-right,
  .video-card-center {
    transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    transform-style: preserve-3d;
  }

  .video-card-left {
    transform: translateY(50%) translateX(4rem) rotateY(-12deg) scale(0.75);
    opacity: 0.6;
    z-index: 10;
  }

  .video-card-right {
    transform: translateY(50%) translateX(-4rem) rotateY(12deg) scale(0.75);
    opacity: 0.6;
    z-index: 10;
  }

  .video-card-center {
    transform: scale(1);
    z-index: 30;
  }

  /* Enhanced shadows for 3D effect */
  .video-card-center .shadow-2xl {
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 40px rgba(0, 0, 0, 0.1);
  }

  /* Responsive adjustments */
  @media (max-width: 768px) {
    .video-card-left,
    .video-card-right {
      transform: translateY(-50%) scale(0.65);
      opacity: 0.4;
    }
    
    .video-card-left {
      transform: translateY(50%) translateX(2rem) rotateY(-8deg) scale(0.65);
    }
    
    .video-card-right {
      transform: translateY(50%) translateX(-2rem) rotateY(8deg) scale(0.65);
    }
  }
  
  /* Smooth transitions */
  .transition-all {
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 300ms;
  }
  
  /* Custom focus styles */
  .focus\:ring-2:focus {
    --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
    --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);
    box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000);
  }
  </style>