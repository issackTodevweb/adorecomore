<!-- pages/packages.vue -->
<template>
  <section class="py-16 px-4 bg-white">
    <div class="max-w-7xl mx-auto">
      <!-- Heading and Intro -->
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold mb-6">{{ $t('excursion.ourexcursion') }}</h2>
        <p class="text-gray-700 max-w-3xl mx-auto text-base md:text-lg">
          {{ $t('excursion.details') }}
        </p>
      </div>

      <!-- Packages Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ProductCard v-for="(excursion, index) in excursions" :key="index" :title="excursion.title"
          :description="excursion.description" :image="excursion.image" :price="excursion.price" :rating="excursion.rating" :link="excursion.link" />
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col md:flex-row justify-center gap-4 mt-12">
        <NuxtLink to="/ourtrip?type=excursions" class="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-8 rounded-full transition">
          {{ $t('excursion.button') }}
        </NuxtLink>
      
      </div>
    </div>
  </section>
</template>

<script setup>
const excursions = [
  {
    title: $t('excursion.titre1'),
    description: $t('excursion.coms1'),
    image: "https://res.cloudinary.com/dflnckrc2/image/upload/v1768889878/DJI_0097_fdfgoh.jpg",
    price: "160",
    rating: 5,
    link: "/ourtrip?type=excursions#8"
  },
  {
    title: $t('excursion.titre2'),
    description: $t('excursion.coms2'),
    image: "https://res.cloudinary.com/dflnckrc2/image/upload/v1768891356/Grande-Comore_45_vx47hi.jpg",
    price: "80",
    rating: 5,
    link: "/ourtrip?type=excursions#0"
  },
  {
    title: $t('excursion.titre3'),
    description: $t('excursion.coms3'),
    image: "https://res.cloudinary.com/dflnckrc2/image/upload/v1769065741/WhatsApp_Image_2026-01-20_at_17.12.30_qyseoc.jpg",
    price: "50",
    rating:5,
    link: "/ourtrip?type=excursions#3"
  }
];
</script>