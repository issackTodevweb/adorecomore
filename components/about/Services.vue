<template>
    <section class="relative py-24 overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center mb-16">
          <span class="py-1 px-4 rounded-full bg-blue-500/10 text-blue-600 text-xs font-medium tracking-widest uppercase inline-block mb-4 backdrop-blur-sm border border-blue-400/20">What We Offer</span>
          <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            We design and deliver tailor-made experiences across the three main islands: Grande Comore, Mohéli, and Anjouan.
          </p>
        </div>
  
        <!-- Services Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Service Card 1 -->
          <div class="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-5px]">
            <div class="h-48 overflow-hidden">
              <NuxtImg 
                src="https://res.cloudinary.com/tourhq/image/upload/fl_progressive,f_auto,h_507,w_900,g_auto,c_fill,q_auto/fzb3chrtp9tzefiejzt2" 
                alt="Thematic Excursions" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                preset="card"
                quality="80"
                format="webp"
              />
            </div>
            <div class="p-6">
              <h3 class="text-xl font-semibold text-blue-800 mb-3">Thematic Excursions</h3>
              <p class="text-gray-600">
                Focused tours highlighting specific aspects of Comorian culture, nature, or history.
              </p>
            </div>
          </div>
  
          <!-- Service Card 2 -->
          <div class="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-5px]">
            <div class="h-48 overflow-hidden">
              <NuxtImg 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvY_GSo_02YIkNDqJWPwouUioMuGslr8jrWw&s" 
                alt="Eco-conscious Tours" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                preset="card"
                quality="80"
                format="webp"
              />
            </div>
            <div class="p-6">
              <h3 class="text-xl font-semibold text-blue-800 mb-3">Eco-conscious Tours</h3>
              <p class="text-gray-600">
                Environmentally responsible adventures that minimize ecological impact while maximizing natural experiences.
              </p>
            </div>
          </div>
  
          <!-- Service Card 3 -->
          <div class="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-5px]">
            <div class="h-48 overflow-hidden">
              <NuxtImg 
                src="https://fiverr-res.cloudinary.com/images/t_main1,q_auto,f_auto,q_auto,f_auto/gigs/328056464/original/139db3aaacb48be9fb1726f11ca2a1a6fe0db133/create-your-customized-and-detailed-travel-itinerary-for-your-next-trip.jpg" 
                alt="Personalized Travel Itineraries" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                preset="card"
                quality="80"
                format="webp"
              />
            </div>
            <div class="p-6">
              <h3 class="text-xl font-semibold text-blue-800 mb-3">Personalized Travel Itineraries</h3>
              <p class="text-gray-600">
                Custom-designed travel plans tailored to your interests, schedule, and preferences.
              </p>
            </div>
          </div>
  
          <!-- Service Card 4 -->
          <div class="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-5px]">
            <div class="h-48 overflow-hidden">
              <NuxtImg 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIzSsp9zolChtIqEfzCF2mZzlO8NCsZAYHUg&s" 
                alt="Cultural and Immersive Stays" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                preset="card"
                quality="80"
                format="webp"
              />
            </div>
            <div class="p-6">
              <h3 class="text-xl font-semibold text-blue-800 mb-3">Cultural and Immersive Stays</h3>
              <p class="text-gray-600">
                Deep dives into local life, including homestays, cultural workshops, and community interactions.
              </p>
            </div>
          </div>
  
          <!-- Service Card 5 -->
          <div class="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-5px]">
            <div class="h-48 overflow-hidden">
              <NuxtImg 
                src="https://adventureawaitstravelco.com/wp-content/uploads/2023/02/sandals-royal-caribbean-resort-and-private-island-jamaica-all-inclusive-vacations-adults-only-southern-travel-agency-augusta-ga.jpeg" 
                alt="All-inclusive Packages" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                preset="card"
                quality="80"
                format="webp"
              />
            </div>
            <div class="p-6">
              <h3 class="text-xl font-semibold text-blue-800 mb-3">All-inclusive Packages</h3>
              <p class="text-gray-600">
                Comprehensive offerings including accommodation, transport, activities, and more for a seamless experience.
              </p>
            </div>
          </div>
  
          <!-- CTA Card -->
          <div class="group bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-5px] flex items-center justify-center text-center p-6">
            <div>
              <h3 class="text-xl font-semibold text-white mb-4">Ready to Explore?</h3>
              <p class="text-white/90 mb-6">
                Every trip is thoughtfully crafted to deliver authenticity, comfort, and wonder, while supporting the local economy and communities.
              </p>
              <NuxtLink to="/contact" class="inline-block bg-white text-blue-600 font-medium py-3 px-6 rounded-md transition-colors duration-300 hover:bg-blue-50">
                Contact Us
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </template>
  