<template>
  <div>
    <MainHero />
    <HeroSub />
    <Excursions />
    <Packages />
    <FeaturedPhotos />
    <VideoSection />
    <FeaturedReviews />
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'home'
})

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
</script>
