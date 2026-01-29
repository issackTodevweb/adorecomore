<!-- pages/packages.vue -->
<template>
  <section class="py-16 px-4 bg-white">
    <div class="max-w-7xl mx-auto">
      <!-- Heading and Intro -->
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold mb-6">{{ $t('Package.ourpackage') }}</h2>
        <p class="text-gray-700 max-w-3xl mx-auto text-base md:text-lg">
        {{ $t('Package.details') }}
        </p>
      </div>

      <!-- Packages Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Package 1 -->
        <ProductCard
          v-for="(pack, index) in packages"
          :key="pack.Id"
          :title="pack.title"
          :description="pack.description"
          :image="pack.image"
          :price="pack.price"
          :rating="pack.rating"
          :link="pack.link"/>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col md:flex-row justify-center gap-4 mt-12">
        <NuxtLink to="/ourtrip?type=packages" class="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-8 rounded-full transition">
          {{ $t('Package.button') }}
        </NuxtLink>
        
      </div>
    </div>
  </section>
</template>

<script setup>
const packages = [
  {
    title: $t('Package.titre1'),
    id: "taste-grande-comore",
    description: $t('Package.coms1'),
    image: "https://res.cloudinary.com/dflnckrc2/image/upload/v1768820308/4B0A6247_websize_busp8o.jpg",
    price: "680",
    rating: 5,
    link: "/ourtrip?type=packages#0"
  },
  {
    title: $t('Package.titre2'),
    description: $t('Package.coms2'),
    image: "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304843/Grande-Comore_44__compressed_grfnjb.webp",
    price: "1475",
    rating: 5,
    link: "/ourtrip?type=packages#1"
  },
  {
    title: $t('Package.titre3'),
    description: $t('Package.coms3'),
    image: "https://res.cloudinary.com/dflnckrc2/image/upload/v1768891867/Moheli_2_cnx5ui.jpg",
    price: "2280",
    rating:5,
    link: "/ourtrip?type=packages#2"
  }
];
</script>