<template>
    <section class="relative py-24 overflow-hidden">
      <!-- Background Elements -->
      <div class="absolute inset-0 bg-gradient-to-br from-white via-blue-50 to-white"></div>
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-200/30 blur-3xl animate-pulse"></div>
        <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMzMDgyZWQiIGZpbGwtb3BhY2l0eT0iMC4wOCI+PHBhdGggZD0iTTAgMGg2MHY2MEgweiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
      </div>
  
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center mb-12">
          <span class="py-1 px-4 rounded-full bg-blue-500/10 text-blue-600 text-xs font-medium tracking-widest uppercase inline-block mb-4 backdrop-blur-sm border border-blue-400/20">Our Story</span>
          <h1 class="text-5xl md:text-6xl font-bold text-gray-800 mb-4 tracking-tight">
            ABOUT <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-700 relative inline-block">
              ADORE COMORES
              <span class="absolute -inset-1 bg-blue-100/50 blur-sm rounded-lg -z-10"></span>
            </span>
          </h1>
          <div class="w-24 h-1 bg-gradient-to-r from-blue-400 to-blue-600 mx-auto rounded-full mb-8"></div>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Every journey is an invitation to explore a hidden gem: the Comoros archipelago, with its untouched landscapes, vibrant traditions, and exceptional biodiversity.
          </p>
        </div>
  
        <div class="relative h-[24rem] md:h-[32rem] perspective rounded-2xl overflow-hidden shadow-xl">
          <NuxtImg 
            src="https://ychef.files.bbci.co.uk/624x351/p03km30q.jpg" 
            alt="Beautiful Comoros Islands" 
            class="w-full h-full object-cover"
            loading="eager"
            preset="hero"
            quality="85"
            format="webp"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-blue-900/70 via-blue-900/20 to-transparent"></div>
          <div class="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <p class="text-2xl md:text-3xl font-light text-white mb-4">
              Founded in 2020, our agency was born from a deep passion for these unique islands and a clear vision.
            </p>
            <p class="text-lg text-white/90">
              To make the Comoros a leading destination for responsible ecotourism—serving both curious travelers and local communities.
            </p>
          </div>
        </div>
      </div>
    </section>
  </template>
  