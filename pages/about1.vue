<template>
  <div>
    <!-- About hero -->
    <section class="relative py-24 overflow-hidden">
      <!-- Background Elements -->
      <div class="absolute inset-0 bg-gradient-to-br from-white via-blue-50 to-white"></div>
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-200/30 blur-3xl animate-pulse"></div>
        <div
          class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMzMDgyZWQiIGZpbGwtb3BhY2l0eT0iMC4wOCI+PHBhdGggZD0iTTAgMGg2MHY2MEgweiIvPjwvZz48L2c+PC9zdmc+')] opacity-30">
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center mb-12">
          <span
            class="py-1 px-4 rounded-full bg-blue-500/10 text-blue-600 text-xs font-medium tracking-widest uppercase inline-block mb-4 backdrop-blur-sm border border-blue-400/20">Our
            Story</span>
          <h1 class="text-5xl md:text-6xl font-bold text-gray-800 mb-4 tracking-tight">
            ABOUT <span
              class="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-700 relative inline-block">
              ADORE COMORES
              <span class="absolute -inset-1 bg-blue-100/50 blur-sm rounded-lg -z-10"></span>
            </span>
          </h1>
          <div class="w-24 h-1 bg-gradient-to-r from-blue-400 to-blue-600 mx-auto rounded-full mb-8"></div>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Every journey is an invitation to explore a hidden gem: the Comoros archipelago, with its untouched
            landscapes, vibrant traditions, and exceptional biodiversity.
          </p>
        </div>

        <!-- Redesigned Image Showcase with Text Overlay -->
        <!-- Darker Image Showcase with Modern Design -->
        <div class="relative h-[28rem] md:h-[36rem] rounded-2xl overflow-hidden shadow-2xl group">
          <!-- Image with Darker Treatment -->
          <div class="absolute inset-0">
            <NuxtImg src="https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305008/Moheli_Laka-Mangroves_sunset-sony-TravelStyle_2_compressed_voqmpn.webp" alt="Beautiful Comoros Islands"
              class="w-full h-full object-cover brightness-75 contrast-125" loading="eager" preset="hero" quality="85" format="webp" />
          </div>

          <!-- Stronger Gradient Overlay -->
          <div class="absolute inset-0 bg-gradient-to-t from-blue-950/95 via-blue-900/80 to-blue-900/60"></div>

          <!-- Dark Overlay Pattern -->
          <div class="absolute inset-0 bg-blue-950/30 opacity-60"></div>

          <!-- Side Accent -->
          <div class="absolute top-0 left-0 bottom-0 w-1 md:w-2 bg-blue-400"></div>

          <!-- Content Container with Split Design -->
          <div class="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
            <!-- Top Floating Element -->
            <div
              class="absolute top-8 right-8 md:right-12 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <span class="text-white/90 text-sm font-medium">EST. 2020</span>
            </div>

            <!-- Content Area -->
            <div class="relative z-10">
              <!-- Title with Modern Emphasis -->
              <h3 class="text-3xl md:text-4xl font-light text-white mb-6 leading-tight max-w-3xl">
                <span class="relative inline-block">
                  <span class="relative z-10">Founded with passion</span>
                  <span
                    class="absolute -bottom-2 left-0 right-0 h-1 bg-blue-400 transform origin-left transition-transform duration-500 scale-x-0 group-hover:scale-x-100"></span>
                </span>
                <span class="block mt-2">for these extraordinary islands.</span>
              </h3>

              <!-- Description with Custom Styling -->
              <div
                class="bg-blue-900/40 backdrop-blur-sm p-6 rounded-xl border-l-4 border-blue-400 max-w-2xl transform transition-all duration-500 group-hover:translate-x-2">
                <p class="text-xl text-white/90 leading-relaxed">
                  Our agency was born from a deep passion for these unique islands and a clear vision: To make the
                  Comoros a leading destination for responsible ecotourism—serving both curious travelers and local
                  communities.
                </p>
              </div>

              <!-- Button Area -->
              <div class="mt-8 flex space-x-4">
                <NuxtLink to="/about"
                  class="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors duration-300 flex items-center space-x-2 group/btn">
                  <span class="text-sm font-medium uppercase tracking-wider">Discover Our Story</span>
                  <svg xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4 transform group-hover/btn:translate-x-1 transition-transform duration-300"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </NuxtLink>

                <NuxtLink to="/services"
                  class="px-6 py-3 bg-transparent border border-white/30 hover:border-white/60 text-white rounded-lg transition-all duration-300">
                  <span class="text-sm font-medium uppercase tracking-wider">Our Services</span>
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!-- Founder Story -->
    <section class="relative py-24 overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <!-- Left Side Image -->
          <div class="lg:col-span-5 relative">
            <div
              class="group rounded-2xl p-0.5 bg-gradient-to-r from-blue-500 to-blue-300 shadow-xl overflow-hidden transform transition-all duration-500 hover:scale-[1.02]">
              <div class="rounded-2xl overflow-hidden h-[28rem]">
                <img
                  src="https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305008/Moheli_Laka-Mangroves_sunset-sony-TravelStyle_2_compressed_voqmpn.webp"
                  alt="Jon Hildebrandt, Founder of Adore Comores" class="w-full h-full object-cover" />
              </div>
            </div>
            <div class="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl max-w-xs">
              <p class="text-lg font-semibold text-blue-800 italic">
                "To be a blessing to the country and to everyone we encounter."
              </p>
              <div class="mt-4 flex space-x-2">
                <div class="w-2 h-2 rounded-full bg-blue-400"></div>
                <div class="w-2 h-2 rounded-full bg-blue-500"></div>
                <div class="w-2 h-2 rounded-full bg-blue-600"></div>
              </div>
            </div>
          </div>

          <!-- Right Side Content -->
          <div class="lg:col-span-7">
            <span
              class="py-1 px-4 rounded-full bg-blue-500/10 text-blue-600 text-xs font-medium tracking-widest uppercase inline-block mb-4 backdrop-blur-sm border border-blue-400/20">A
              Human and Inspiring Story</span>
            <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-8">The Journey Behind Adore Comores</h2>

            <div class="space-y-6 text-gray-600">
              <p class="text-lg">
                The story of Adore Comores begins with Jon Hildebrandt, an American born in Kenya, who has spent most of
                his life across Africa. Originally arriving in the Comoros as a pilot, Jon later became the manager of a
                lodge on the island of Mohéli, where he immersed himself in local life and the traveler experience.
              </p>

              <p class="text-lg">
                Witnessing the extraordinary yet underappreciated potential of the archipelago, he identified a clear
                need: to create an authentic, sustainable, and respectful tourism offering.
              </p>

              <p class="text-lg">
                Driven by purpose, he moved to Grande Comore to establish Adore Comores—a company with a heartful
                mission: To be a blessing to the country and to everyone we encounter.
              </p>

              <p class="text-lg">
                Jon brought together a team of passionate, talented locals who share his love for the islands and his
                commitment to making them shine while preserving what makes them so special.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!-- mission vision -->
    <section class="relative py-24 overflow-hidden bg-blue-50">
      <!-- Decorative Elements -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute bottom-1/4 right-1/3 w-64 h-64 rounded-full bg-blue-300/30 blur-3xl animate-pulse"
          style="animation-delay: 1s;"></div>
        <div
          class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMzMDgyZWQiIGZpbGwtb3BhY2l0eT0iMC4wOCI+PHBhdGggZD0iTTAgMGg2MHY2MEgweiIvPjwvZz48L2c+PC9zdmc+')] opacity-30">
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
          <!-- Mission -->
          <div
            class="group rounded-2xl p-0.5 bg-gradient-to-r from-blue-500 to-blue-300 shadow-lg hover:shadow-blue-300/30 transition-all duration-300">
            <div class="bg-white backdrop-blur-xl p-8 md:p-10 rounded-2xl h-full">
              <div
                class="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-8 border border-blue-200">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                    d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-blue-800 mb-6">Our Mission</h3>
              <div class="space-y-4 text-gray-600">
                <p class="text-lg font-medium text-blue-700">To be a blessing to the people of Comoros by developing a thriving ecotourism sector and a safe and reliable marine transport service.</p>
                <p>Our mission is to support the country's development through ethical, environmentally-respectful, and
                  human-centered tourism.</p>
                <p>We provide our clients with services that meet international standards, while promoting local
                  resources and encouraging the preservation of cultural and natural heritage.</p>
              </div>
            </div>
          </div>

          <!-- Vision -->
          <div
            class="group rounded-2xl p-0.5 bg-gradient-to-r from-blue-500 to-blue-300 shadow-lg hover:shadow-blue-300/30 transition-all duration-300">
            <div class="bg-white backdrop-blur-xl p-8 md:p-10 rounded-2xl h-full">
              <div
                class="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-8 border border-blue-200">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-blue-800 mb-6">Our Vision</h3>
              <div class="space-y-4 text-gray-600">
                <p class="text-lg">We envision a future where the Comoros is recognized as a true jewel of global
                  ecotourism:</p>
                <ul class="space-y-2 pl-6 list-disc">
                  <li>A place where culture is celebrated</li>
                  <li>Where nature is protected</li>
                  <li>And where every journey leaves a positive impact</li>
                </ul>
                <p>We strive to be known as a company built on integrity, respect, and passion, fostering meaningful
                  local and international partnerships, uplifting our team, and contributing to a form of tourism that
                  truly makes sense.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!-- Services -->
    <section class="relative py-24 overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center mb-16">
          <span
            class="py-1 px-4 rounded-full bg-blue-500/10 text-blue-600 text-xs font-medium tracking-widest uppercase inline-block mb-4 backdrop-blur-sm border border-blue-400/20">What
            We Offer</span>
          <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            We design and deliver tailor-made experiences across the three main islands: Grande Comore, Mohéli, and
            Anjouan.
          </p>
        </div>

        <!-- Services Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Service Card 1 -->
          <div
            class="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-5px]">
            <div class="h-48 overflow-hidden">
              <img
                src="https://res.cloudinary.com/tourhq/image/upload/fl_progressive,f_auto,h_507,w_900,g_auto,c_fill,q_auto/fzb3chrtp9tzefiejzt2"
                alt="Thematic Excursions"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-6">
              <h3 class="text-xl font-semibold text-blue-800 mb-3">Thematic Excursions</h3>
              <p class="text-gray-600">
                Focused tours highlighting specific aspects of Comorian culture, nature, or history.
              </p>
            </div>
          </div>

          <!-- Service Card 2 -->
          <div
            class="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-5px]">
            <div class="h-48 overflow-hidden">
              <img src="https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304985/Moheli_4__compressed_wnldqv.webp"
                alt="Eco-conscious Tours"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-6">
              <h3 class="text-xl font-semibold text-blue-800 mb-3">Eco-conscious Tours</h3>
              <p class="text-gray-600">
                Environmentally responsible adventures that minimize ecological impact while maximizing natural
                experiences.
              </p>
            </div>
          </div>

          <!-- Service Card 3 -->
          <div
            class="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-5px]">
            <div class="h-48 overflow-hidden">
              <img
                src="https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305509/IMG_1150_compressed_ikdhh2.webp"
                alt="Personalized Travel Itineraries"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-6">
              <h3 class="text-xl font-semibold text-blue-800 mb-3">Personalized Travel Itineraries</h3>
              <p class="text-gray-600">
                Custom-designed travel plans tailored to your interests, schedule, and preferences.
              </p>
            </div>
          </div>

          <!-- Service Card 4 -->
          <div
            class="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-5px]">
            <div class="h-48 overflow-hidden">
              <img src="https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305512/IMG_1162_compressed_r8hrv4.webp"
                alt="Cultural and Immersive Stays"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-6">
              <h3 class="text-xl font-semibold text-blue-800 mb-3">Cultural and Immersive Stays</h3>
              <p class="text-gray-600">
                Deep dives into local life, including homestays, cultural workshops, and community interactions.
              </p>
            </div>
          </div>

          <!-- Service Card 5 -->
          <div
            class="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-5px]">
            <div class="h-48 overflow-hidden">
              <img
                src="https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305519/IMG_1185_compressed_egrcbc.webp"
                alt="All-inclusive Packages"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-6">
              <h3 class="text-xl font-semibold text-blue-800 mb-3">All-inclusive Packages</h3>
              <p class="text-gray-600">
                Comprehensive offerings including accommodation, transport, activities, and more for a seamless
                experience.
              </p>
            </div>
          </div>

          <!-- CTA Card -->
          <div
            class="group bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-5px] flex items-center justify-center text-center p-6">
            <div>
              <h3 class="text-xl font-semibold text-white mb-4">Ready to Explore?</h3>
              <p class="text-white/90 mb-6">
                Every trip is thoughtfully crafted to deliver authenticity, comfort, and wonder, while supporting the
                local economy and communities.
              </p>
              <NuxtLink to="/contact"
                class="inline-block bg-white text-blue-600 font-medium py-3 px-6 rounded-md transition-colors duration-300 hover:bg-blue-50">
                Contact Us
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core values -->
    <section class="relative py-24 overflow-hidden bg-blue-50">
      <!-- Decorative Elements -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-blue-200/30 blur-3xl animate-pulse"></div>
        <div
          class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMzMDgyZWQiIGZpbGwtb3BhY2l0eT0iMC4wOCI+PHBhdGggZD0iTTAgMGg2MHY2MEgweiIvPjwvZz48L2c+PC9zdmc+')] opacity-30">
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center mb-16">
          <div class="inline-block p-0.5 bg-gradient-to-r from-blue-500 to-blue-300 rounded-full mb-4">
            <div class="bg-blue-50 px-8 py-2 rounded-full">
              <p class="text-blue-600 font-semibold">Our Motto: "Ecotourism with passion"</p>
            </div>
          </div>
          <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">What Sets Us Apart</h2>
        </div>

        <!-- Two Columns Layout -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Left: What Sets Us Apart -->
          <div>
            <ul class="space-y-4">
              <li class="flex items-start space-x-4">
                <div
                  class="w-8 h-8 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-blue-800">Deep local expertise</h3>
                  <p class="text-gray-600">Intimate knowledge of the islands that only locals and long-term residents
                    can provide.</p>
                </div>
              </li>
              <li class="flex items-start space-x-4">
                <div
                  class="w-8 h-8 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-blue-800">Passionate native guides</h3>
                  <p class="text-gray-600">Enthusiastic locals who share their culture and stories with genuine pride.
                  </p>
                </div>
              </li>
              <li class="flex items-start space-x-4">
                <div
                  class="w-8 h-8 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-blue-800">A respectful, people-first approach</h3>
                  <p class="text-gray-600">Tourism that values and honors both visitors and local communities.</p>
                </div>
              </li>
              <li class="flex items-start space-x-4">
                <div
                  class="w-8 h-8 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-blue-800">A strong commitment to ecotourism</h3>
                  <p class="text-gray-600">Environmental consciousness woven into every experience we offer.</p>
                </div>
              </li>
              <li class="flex items-start space-x-4">
                <div
                  class="w-8 h-8 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-blue-800">Values we live by every day</h3>
                  <p class="text-gray-600">Principles that guide not just our business, but our daily interactions.</p>
                </div>
              </li>
            </ul>
          </div>

          <!-- Right: Core Values -->
          <div class="bg-white rounded-2xl shadow-xl p-10">
            <h3 class="text-2xl font-bold text-blue-800 mb-8 text-center">Our Core Values</h3>

            <!-- Core Values Pills -->
            <div class="flex flex-wrap justify-center gap-4">
              <div class="bg-blue-50 px-6 py-3 rounded-full text-blue-600 font-medium">Passion</div>
              <div class="bg-blue-50 px-6 py-3 rounded-full text-blue-600 font-medium">Professionalism</div>
              <div class="bg-blue-50 px-6 py-3 rounded-full text-blue-600 font-medium">Quality</div>
              <div class="bg-blue-50 px-6 py-3 rounded-full text-blue-600 font-medium">Sustainability</div>
              <div class="bg-blue-50 px-6 py-3 rounded-full text-blue-600 font-medium">Integrity</div>
              <div class="bg-blue-50 px-6 py-3 rounded-full text-blue-600 font-medium">Team Spirit</div>
              <div class="bg-blue-50 px-6 py-3 rounded-full text-blue-600 font-medium">Love</div>
            </div>

            <div class="mt-12 text-center">
              <p class="text-lg text-gray-700">
                Adore Comores is more than a tour operator: It's a bridge between the world and a rare, unspoiled
                archipelago.
              </p>
              <p class="text-lg text-gray-700 mt-4">
                It's a catalyst for change, a company driven by love for the Comoros and a desire to build a
                responsible, sustainable, and inspiring future for tourism.
              </p>
            </div>
          </div>
        </div>

        <!-- CTA Button -->
        <div class="mt-16 text-center">
          <NuxtLink to="/contact"
            class="group relative overflow-hidden rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-4 text-white shadow-lg transition-all duration-300 hover:shadow-blue-500/30 hover:scale-105 inline-block">
            <div class="absolute inset-0 flex items-center justify-center">
              <div
                class="h-full aspect-square rounded-full bg-blue-500/30 absolute group-hover:scale-[10] transition-all duration-700">
              </div>
            </div>
            <span class="relative flex items-center">
              <span class="mr-3 text-sm font-medium uppercase tracking-wider">Start Your Journey</span>
              <svg xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none"
                viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>


  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'pages',
})
</script>