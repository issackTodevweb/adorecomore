<!-- components/ClientReviews.vue -->
<template>
    <section id="reviews" class="py-12 px-4 max-w-7xl mx-auto">
      <!-- Heading -->
      <div class="text-center mb-12">
        <h2 class="text-4xl md:text-5xl font-bold mb-4">{{ $t('FeaturedReviews.GUEST_REVIEW') }}</h2>
        <p class="text-gray-700 max-w-3xl mx-auto">
          {{ $t('FeaturedReviews.detailsGuest') }}
        </p>
      </div>
      
      <!-- Reviews -->
      <div class="space-y-10 md:space-y-12 max-w-4xl mx-auto">
        <!-- Review 1 -->
        <div class="flex flex-col md:flex-row gap-6 items-start">
          <div class="flex-shrink-0 flex flex-col items-center">
            <div class="w-20 h-20 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-2xl mb-2">
              K
            </div>
            <h3 class="font-bold text-lg">Kateryna Balash</h3>
            <p class="text-gray-600 text-sm">Verified Guest</p>
            <div class="text-yellow-400 mt-1">★★★★★</div>
          </div>
          <div class="bg-gray-50 p-6 rounded-lg flex-grow">
            {{ $t('FeaturedReviews.coms1') }}
          </div>
        </div>
        
        <!-- Review 2 -->
        <div class="flex flex-col md:flex-row gap-6 items-start">
          <div class="flex-shrink-0 flex flex-col items-center">
            <div class="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-2xl mb-2">
              D
            </div>
            <h3 class="font-bold text-lg">David De Leon</h3>
            <p class="text-gray-600 text-sm">Verified Guest</p>
            <div class="text-yellow-400 mt-1">★★★★★</div>
          </div>
          <div class="bg-gray-50 p-6 rounded-lg flex-grow">
            {{ $t('FeaturedReviews.coms2') }}
          </div>
        </div>

        <!-- Review 3 -->
        <div class="flex flex-col md:flex-row gap-6 items-start">
          <div class="flex-shrink-0 flex flex-col items-center">
            <div class="w-20 h-20 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold text-2xl mb-2">
              E
            </div>
            <h3 class="font-bold text-lg">Elke Beyer</h3>
            <p class="text-gray-600 text-sm">Verified Guest</p>
            <div class="text-yellow-400 mt-1">★★★★★</div>
          </div>
          <div class="bg-gray-50 p-6 rounded-lg flex-grow">
            {{ $t('FeaturedReviews.coms3') }}
          </div>
        </div>
      </div>
      
      <!-- Buttons -->
      <div class="flex flex-col sm:flex-row justify-center gap-4 mt-12">
        <NuxtLink 
          to="/feedback" 
          class="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-8 rounded-full transition-colors duration-300 text-center"
        >
          {{ $t('FeaturedReviews.morefeedback') }}
        </NuxtLink>
        <NuxtLink 
          to="/about" 
          class="bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-8 rounded-full transition-colors duration-300 text-center"
        >
          {{ $t('FeaturedReviews.choseUse') }}
        </NuxtLink>
      </div>
    </section>
  </template>
  
  <script setup>
  onMounted(() => {
  const route = useRoute()
  if (route.hash) {
    // small delay to ensure page is fully loaded
    setTimeout(() => {
      const element = document.querySelector(route.hash)
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }
    })
  }
})
  // Reviews from actual customer feedback
  const reviews = [
    {
      id: 1,
      name: 'Kateryna Balash',
      source: 'Verified Guest',
      rating: 5,
      text: 'We looked for a place with not so many tourists. We enjoyed the friendly people and beautiful nature. We will travel again with Adore Comores 100%. Thank you for an amazing holiday!'
    },
    {
      id: 2,
      name: 'David De Leon',
      source: 'Verified Guest',
      rating: 5,
      text: 'Surprisingly many sites were covered within the tour time. Adore Comores had a safe and calm driver. Mr. Fanja is a very highly experienced guide who is able to share in depth knowledge about the sites of the country. They did their best to accommodate all the clients requests.'
    },
    {
      id: 3,
      name: 'Elke Beyer',
      source: 'Verified Guest',
      rating: 5,
      text: 'Moheli was wonderful and the Karthala tour was exceptional. Adore Comores has very nice and well informed guides. We would absolutely recommend Adore Comores.'
    },
    {
      id: 4,
      name: 'Ian',
      source: 'Returning Guest',
      rating: 5,
      text: 'This is a second trip with Adore Comores, another enjoyable and professional service.'
    },
    {
      id: 5,
      name: 'Patrick Phaff',
      source: 'Verified Guest',
      rating: 5,
      text: 'The friendliness of the people, the beauty of the island, Adore Comores\' english speaking guides and great transport. Very good service.'
    },
    {
      id: 6,
      name: 'Kate Eshelby',
      source: 'Verified Guest',
      rating: 5,
      text: 'We enjoyed the dinner at Citadale, Dolphins, bats, beaches, boats, baobabs, Cultural dancing, snorkelling and caves.'
    },
    {
      id: 7,
      name: 'Alexander Hohn',
      source: 'Verified Guest',
      rating: 5,
      text: 'Excellent nature in the volcanic area.'
    },
    {
      id: 8,
      name: 'Koichi Takaura',
      source: 'Verified Guest',
      rating: 5,
      text: 'Beautiful beaches and scenery.'
    },
    {
      id: 9,
      name: 'Virgo',
      source: 'Verified Guest',
      rating: 5,
      text: 'I enjoyed everything about the trip, the history, the culture... I wouldn\'t ask for anything more.'
    }
  ];
  </script>