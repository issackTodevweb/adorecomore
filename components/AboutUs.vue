<template>
    <section class="py-24 relative overflow-hidden">
      <!-- Background pattern -->
      <div class="absolute inset-0 opacity-5 z-0">
        <div class="absolute inset-0" style="background-image: url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%2322c55e\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');"></div>
      </div>
      
      <div class="container mx-auto px-4 relative z-10">
        <!-- Section Title with Decoration -->
        <div class="flex items-center justify-center mb-16">
          <div class="w-12 h-1 bg-primary-300 rounded-full"></div>
          <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mx-4">About Us</h2>
          <div class="w-12 h-1 bg-primary-300 rounded-full"></div>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <!-- Image Column -->
          <div class="lg:col-span-5 relative">
            <!-- Main Image with Animation -->
            <div class="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-102 hover:-rotate-1 group">
              <NuxtImg
                src="https://media.istockphoto.com/id/1076367546/photo/young-couple-taking-selfie-portrait-in-red-canoe-on-mountain-lake.jpg?s=612x612&w=0&k=20&c=iHxrtEnbQKKWFvhRv8OrVU6L50qF_YvCDDqms1zWqk4="
                alt="Adore Comores Team"
                class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                preset="card"
                quality="80"
                format="webp"
              />
              <div class="absolute inset-0 bg-gradient-to-tr from-primary-500/40 to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300"></div>
              
              <!-- Quote overlay -->
              <div class="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p class="text-sm italic">
                  "Our mission is to be a true blessing to Comoros and to everyone we have the honor of welcoming."
                </p>
              </div>
            </div>
            
            <!-- Decorative Elements -->
            <div class="absolute -top-4 -left-4 w-32 h-32 border-8 border-primary-100 rounded-2xl -z-10"></div>
            <div class="absolute -bottom-4 -right-4 w-32 h-32 border-8 border-primary-100 rounded-2xl -z-10"></div>
          </div>
          
          <!-- Content Column -->
          <div class="lg:col-span-7 space-y-8">
            <div class="space-y-2">
              <h3 class="text-3xl font-bold text-gray-800 flex items-center">
                <span class="mr-3">About Adore Comores</span>
                <div class="w-8 h-1 bg-primary-500 rounded-full"></div>
              </h3>
              <p class="text-lg text-gray-600 leading-relaxed">
                At Adore Comores, we're more than a tour company — we're passionate ambassadors of our islands and devoted stewards of their future. Founded in 2020, our mission is to be a true blessing to Comoros and to everyone we have the honor of welcoming.
              </p>
            </div>
            
            <!-- Values with Icons -->
            <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div class="p-4 bg-white rounded-xl shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-lg flex flex-col items-center text-center">
                <div class="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center mb-3">
                  <UIcon name="i-heroicons-heart" class="text-primary-500 h-6 w-6" />
                </div>
                <h4 class="font-semibold text-gray-800">Passion</h4>
              </div>
              
              <div class="p-4 bg-white rounded-xl shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-lg flex flex-col items-center text-center">
                <div class="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center mb-3">
                  <UIcon name="i-heroicons-briefcase" class="text-primary-500 h-6 w-6" />
                </div>
                <h4 class="font-semibold text-gray-800">Professionalism</h4>
              </div>
              
              <div class="p-4 bg-white rounded-xl shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-lg flex flex-col items-center text-center">
                <div class="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center mb-3">
                  <UIcon name="i-heroicons-star" class="text-primary-500 h-6 w-6" />
                </div>
                <h4 class="font-semibold text-gray-800">Quality</h4>
              </div>
              
              <div class="p-4 bg-white rounded-xl shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-lg flex flex-col items-center text-center">
                <div class="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center mb-3">
                  <UIcon name="i-heroicons-globe-americas" class="text-primary-500 h-6 w-6" />
                </div>
                <h4 class="font-semibold text-gray-800">Sustainability</h4>
              </div>
              
              <div class="p-4 bg-white rounded-xl shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-lg flex flex-col items-center text-center">
                <div class="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center mb-3">
                  <UIcon name="i-heroicons-shield-check" class="text-primary-500 h-6 w-6" />
                </div>
                <h4 class="font-semibold text-gray-800">Integrity</h4>
              </div>
            </div>
            
            <!-- Statistics -->
            <div class="grid grid-cols-2 md:grid-cols-3 gap-6 my-8">
              <div class="text-center">
                <div class="text-3xl font-bold text-primary-600 mb-1">2020</div>
                <div class="text-sm text-gray-500">Founded In</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-bold text-primary-600 mb-1">500+</div>
                <div class="text-sm text-gray-500">Happy Travelers</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-bold text-primary-600 mb-1">100%</div>
                <div class="text-sm text-gray-500">Local Experts</div>
              </div>
            </div>
            
            <!-- CTA -->
            <div class="pt-4">
              <UButton
                to="/about/us"
                color="primary"
                size="lg"
                class="relative overflow-hidden group"
              >
                <span class="relative z-10 flex items-center gap-2">
                  <span>Discover Our Story</span>
                  <UIcon name="i-heroicons-arrow-long-right" class="h-5 w-5 transform transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </UButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  </template>
  
  <style scoped>
  .scale-102 {
    --tw-scale-x: 1.02;
    --tw-scale-y: 1.02;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
  </style>