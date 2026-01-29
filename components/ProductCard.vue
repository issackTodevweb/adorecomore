<template>
  <div class="relative w-full max-w-sm mx-auto">
    <!-- Card Container - without overflow hidden -->
    <div class="rounded-xl shadow-xl">
      <!-- Tour Image with its own border radius -->
      <div class="rounded-xl overflow-hidden">
        <NuxtImg :src="String(image)" :alt="String(title)" class="w-full h-96 object-cover" loading="lazy" preset="card" quality="80" format="webp" />
      </div>

      <!-- Content Box -->
      <div class="absolute bottom-0 left-0 right-0 p-4">
        <div class="bg-white bg-opacity-90 rounded-xl p-4">
          <!-- Rating stars in gray pill container -->
          <div class="flex justify-center">
            <div class="bg-gray-400 rounded-full px-2 py-0.5 flex items-center mb-2">
              <div v-for="i in 5" :key="i" class="w-5 h-5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" :fill="i <= Number(rating) ? '#F59E0B' : 'none'"
                  :stroke="i <= Number(rating) ? '#F59E0B' : '#D1D5DB'" stroke-width="2" stroke-linecap="round"
                  stroke-linejoin="round" class="w-5 h-5">
                  <polygon
                    points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
            </div>
          </div>

          <!-- Title -->
          <h3 class="text-lg text-center font-bold text-gray-900 mb-1">{{ String(title) }}</h3>

          <!-- Description -->
          <p class="text-sm text-gray-600">
            {{ String(description) }}
            <NuxtLink :to="String(link)" class="text-blue-500 ml-1 cursor-pointer font-medium hover:text-blue-600 transition-colors">{{ $t('Package.more') }}</NuxtLink>
          </p>
        </div>
      </div>
    </div>

    <!-- Price Bubble positioned relative to the outer container -->
    <!-- This allows it to overflow beyond the card's boundaries -->
    <div class="absolute -top-4 -right-4">
      <div class="relative bg-black text-white font-bold rounded-tl-2xl rounded-r-2xl px-4 py-2">
        <div class="flex items-center">
          <span class="text-3xl mr-1">{{ String(price) }}</span>
          <span class="text-xl">{{ String(currency) }}</span>
          <div class="flex flex-col">
            <span class="text-xs ml-1 opacity-80">{{ String(priceInfo) }}</span>
            <span class="text-xs opacity-70 text-right">{{ String(minPax) }}</span>
          </div>
        </div>
        
        <!-- Optional: Add the triangle pseudo-element -->
        <div class="absolute w-0 h-0 border-solid border-r-7 border-b-7 border-l-0 border-t-0 border-transparent border-r-black bottom-[-7px] left-0"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: "LEGENDS OF THE NORTH"
  },
  description: {
    type: String,
    default: "Mt. Karthala is the geological heart of the Comoros. Formed over millennia by violent eruptions..."
  },
  price: {
    type: [String, Number],
    default: "80"
  },
  currency: {
    type: String,
    default: "€"
  },
  priceInfo: {
    type: String,
    default: "/per person"
  },
  minPax: {
    type: String,
    default: "min 2 pax"
  },
  rating: {
    type: Number,
    default: 4
  },
  image: {
    type: String,
    default: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/bd/48/3a/caption.jpg?w=500&h=400&s=1"
  },
  link: {
    type: String,
    default: "/ourtrip"
  }
});
</script>

<style scoped>
/* Alternative approach using CSS for the triangle */
.bg-black::before {
  content: "";
  position: absolute;
  display: block;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0 13px 13px 0;
  border-color: transparent #111 transparent transparent;
  bottom: -13px;
  left: 0;
}
</style>