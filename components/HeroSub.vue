<!-- components/AdventureBanner.vue -->
<template>
  <section class="w-full bg-blue-500 text-white py-6 md:py-8 lg:py-10 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="flex flex-col lg:flex-row gap-8 items-center">
        <!-- Left content -->
        <div class="w-full lg:w-2/3 text-center lg:text-left">
          <h2 class="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4">{{  $t('home.whychoose') }}
          </h2>
          <p class="text-sm md:text-base lg:text-lg max-w-3xl mx-auto lg:mx-0 leading-relaxed">
            {{ $t('home.adore') }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// No additional script needed for this component
</script>