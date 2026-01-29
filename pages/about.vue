<template>
  <div id="adore-comores" class="about-page">
    <!-- Hero Section -->
    <section class="relative bg-blue-600 text-white py-20 px-4">
      <div class="absolute inset-0 bg-black bg-opacity-10"></div>
      <div class="relative max-w-6xl mx-auto text-center">
        <h1 class="text-4xl md:text-6xl font-bold mb-6">{{ $t('about.heroTitle') }}</h1>
        <p class="text-xl md:text-2xl font-light opacity-90">
          {{ $t('about.heroSubtitle') }}
        </p>
      </div>
    </section>

    <!-- About Adore Comores Section -->
    <section class="py-16 px-4 bg-stone-50">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          {{ $t('about.aboutAdore') }}
        </h2>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div class="space-y-6">
            <p class="text-gray-700 leading-relaxed">
              {{ $t('about.aboutAdoreIntro') }}
            </p>
          </div>
          <div class="bg-white p-8 rounded-lg shadow-md">
            <h3 class="text-2xl font-bold mb-4 text-blue-700">{{ $t('about.ourMotto') }}</h3>
            <p class="text-xl italic text-gray-800 mb-4">"{{ $t('about.motto') }}"</p>
            <h4 class="text-lg font-semibold mb-2 text-gray-900">{{ $t('about.ourCoreValues') }}</h4>
            <p class="text-gray-700">{{ $t('about.coreValues') }}</p>
          </div>
        </div>

        <!-- Story Section -->
        <div class="bg-white rounded-lg p-8 md:p-12 shadow-md mb-16">
          <h3 class="text-2xl md:text-3xl font-bold mb-6 text-gray-900">{{ $t('about.humanStoryTitle') }}</h3>
          <div class="space-y-6 text-gray-700 leading-relaxed">
            <p>
              {{ $t('about.humanStoryP1') }}
            </p>
            <p>
              {{ $t('about.humanStoryP4') }}
            </p>
            <div class="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
              <p class="text-blue-800 font-medium">
                {{ $t('about.humanStoryQuote') }}
              </p>
            </div>
            <p>
              {{ $t('about.humanStoryP3') }}
            </p>
          </div>
        </div>

        <!-- Mission & Vision -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div class="bg-blue-600 text-white p-8 rounded-lg">
            <h3 class="text-2xl font-bold mb-4">{{ $t('about.ourMission') }}</h3>
            <p class="font-semibold mb-4">{{ $t('about.missionTitle') }}</p>
            <p class="leading-relaxed">
              {{ $t('about.missionDescription') }}
            </p>
          </div>
          <div class="bg-blue-700 text-white p-8 rounded-lg">
            <h3 class="text-2xl font-bold mb-4">{{ $t('about.ourVision') }}</h3>
            <p class="mb-4">{{ $t('about.visionDescription') }}</p>
            <ul class="space-y-2">
              <li>• {{ $t('about.visionPoint1') }}</li>
              <li>• {{ $t('about.visionPoint2') }}</li>
              <li>• {{ $t('about.visionPoint3') }}</li>
            </ul>
            <p class="mt-4 text-sm opacity-90">
              {{ $t('about.visionFooter') }}
            </p>
          </div>
        </div>

        <!-- Services & What Sets Us Apart -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div class="bg-white p-8 rounded-lg shadow-md">
            <h3 class="text-2xl font-bold mb-6 text-gray-900">{{ $t('about.ourServices') }}</h3>
            <p class="text-gray-700 mb-4">
              {{ $t('about.servicesDescription') }}
            </p>
            <div class="space-y-3">
              <div class="flex items-center space-x-3">
                <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span class="text-gray-700">{{ $t('about.service1') }}</span>
              </div>
              <div class="flex items-center space-x-3">
                <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span class="text-gray-700">{{ $t('about.service2') }}</span>
              </div>
              <div class="flex items-center space-x-3">
                <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span class="text-gray-700">{{ $t('about.service3') }}</span>
              </div>
              <div class="flex items-center space-x-3">
                <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span class="text-gray-700">{{ $t('about.service4') }}</span>
              </div>
              <div class="flex items-center space-x-3">
                <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span class="text-gray-700">{{ $t('about.service5') }}</span>
              </div>
            </div>
            <p class="text-gray-700 mt-4 italic">
              {{ $t('about.servicesFooter') }}
            </p>
          </div>

          <div class="bg-white p-8 rounded-lg shadow-md">
            <h3 class="text-2xl font-bold mb-6 text-gray-900">{{ $t('about.whatSetsUsApart') }}</h3>
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mt-1">
                  <div class="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <span class="text-gray-700">{{ $t('about.differentiator1') }}</span>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mt-1">
                  <div class="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <span class="text-gray-700">{{ $t('about.differentiator2') }}</span>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mt-1">
                  <div class="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <span class="text-gray-700">{{ $t('about.differentiator3') }}</span>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mt-1">
                  <div class="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <span class="text-gray-700">{{ $t('about.differentiator4') }}</span>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mt-1">
                  <div class="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <span class="text-gray-700">{{ $t('about.differentiator5') }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Closing Statement -->
        <div id="comoros" class="text-center mt-16 bg-blue-600 text-white p-8 rounded-lg">
          <p class="text-lg md:text-xl leading-relaxed">
            {{ $t('about.closingStatement') }}
          </p>
        </div>
      </div>
    </section>

    <!-- About Comoros Section -->
    <section class="py-16 px-4 bg-white">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          {{ $t('about.aboutComoros') }}
        </h2>

        <!-- Introduction -->
        <div class="text-center mb-16">
          <h3 class="text-2xl md:text-3xl font-bold mb-6 text-blue-700">
            {{ $t('about.comorosTitle') }}
          </h3>
          <p class="text-gray-700 leading-relaxed max-w-4xl mx-auto text-lg">
            {{ $t('about.comorosIntro') }}
          </p>
        </div>

        <!-- Islands Section -->
        <div class="mb-16">
          <h3 class="text-2xl md:text-3xl font-bold mb-8 text-center text-gray-900">
            {{ $t('about.archipelagoTitle') }}
          </h3>
          <p class="text-gray-700 mb-8 text-center">{{ $t('about.archipelagoIntro') }}</p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div class="bg-stone-50 p-6 rounded-lg border-l-4 border-blue-500">
              <h4 class="font-bold text-lg text-blue-700 mb-2">{{ $t('about.grandeComoreTitle') }}</h4>
              <p class="text-gray-700 text-sm">
                {{ $t('about.grandeComoreDesc') }}
              </p>
            </div>
            <div class="bg-stone-50 p-6 rounded-lg border-l-4 border-blue-500">
              <h4 class="font-bold text-lg text-blue-700 mb-2">{{ $t('about.moheliTitle') }}</h4>
              <p class="text-gray-700 text-sm">
                {{ $t('about.moheliDesc') }}
              </p>
            </div>
            <div class="bg-stone-50 p-6 rounded-lg border-l-4 border-blue-500">
              <h4 class="font-bold text-lg text-blue-700 mb-2">{{ $t('about.anjouanTitle') }}</h4>
              <p class="text-gray-700 text-sm">
                {{ $t('about.anjouanDesc') }}
              </p>
            </div>
            <div class="bg-stone-50 p-6 rounded-lg border-l-4 border-blue-500">
              <h4 class="font-bold text-lg text-blue-700 mb-2">{{ $t('about.mayotteTitle') }}</h4>
              <p class="text-gray-700 text-sm">
                {{ $t('about.mayotteDesc') }}
              </p>
            </div>
          </div>

          <p class="text-gray-700 text-center">
            {{ $t('about.archipelagoFooter') }}
          </p>
        </div>

        <!-- History Section -->
        <div class="bg-stone-50 p-8 md:p-12 rounded-lg mb-16">
          <h3 class="text-2xl md:text-3xl font-bold mb-6 text-gray-900">
            {{ $t('about.historyTitle') }}
          </h3>
          <div class="space-y-4 text-gray-700">
            <p>
              {{ $t('about.historyP1') }}
            </p>
            <p>
              {{ $t('about.historyP2') }}
            </p>
            <p class="font-medium text-gray-900">
              {{ $t('about.historyP3') }}
            </p>
          </div>
        </div>

        <!-- Biodiversity Section -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 class="text-2xl font-bold mb-6 text-gray-900">{{ $t('about.biodiversityTitle') }}</h3>
            <p class="text-gray-700 mb-4">
              {{ $t('about.biodiversityIntro') }}
            </p>
            <div class="space-y-4">
              <div>
                <h4 class="font-semibold text-gray-900 mb-2">{{ $t('about.onLandTitle') }}</h4>
                <p class="text-gray-700">{{ $t('about.onLandDesc') }}</p>
              </div>
              <div>
                <h4 class="font-semibold text-gray-900 mb-2">{{ $t('about.inSeaTitle') }}</h4>
                <p class="text-gray-700">{{ $t('about.inSeaDesc') }}</p>
              </div>
            </div>
          </div>
          <div class="bg-blue-50 p-6 rounded-lg">
            <h4 class="text-xl font-bold text-blue-800 mb-4">{{ $t('about.coelacanthTitle') }}</h4>
            <p class="text-gray-700 mb-4">
              {{ $t('about.coelacanthP1') }}
            </p>
            <h4 class="text-xl font-bold text-blue-800 mb-4">{{ $t('about.coelacanthTitle2') }}</h4>
            <p class="text-gray-700 text-sm">
              {{ $t('about.coelacanthP2') }}
            </p>
          </div>
        </div>

        <!-- Spices & Cuisine Section -->
        <div class="bg-stone-50 p-8 md:p-12 rounded-lg mb-16">
          <h3 class="text-2xl md:text-3xl font-bold mb-6 text-gray-900">
            {{ $t('about.spicesTitle') }}
          </h3>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <p class="text-gray-700 mb-4">
                {{ $t('about.spicesP1') }}
              </p>
              <p class="text-gray-700 mb-4">
                {{ $t('about.spicesP2') }}
              </p>
              <p class="text-gray-700">
                {{ $t('about.spicesP3') }}
              </p>
            </div>
            <div>
              <h4 class="font-bold text-lg text-gray-900 mb-4">{{ $t('about.mustTryTitle') }}</h4>
              <ul class="space-y-2 text-gray-700 mb-4">
                <li>• {{ $t('about.dish1') }}</li>
                <li>• {{ $t('about.dish2') }}</li>
                <li>• {{ $t('about.dish3') }}</li>
                <li>• {{ $t('about.dish4') }}</li>
              </ul>
              <p class="text-gray-700 font-medium">
                {{ $t('about.drinksDesc') }}
              </p>
            </div>
          </div>
        </div>

        <!-- Culture Section -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div class="bg-white p-8 rounded-lg shadow-md">
            <h3 class="text-2xl font-bold mb-6 text-gray-900">{{ $t('about.cultureTitle') }}</h3>
            <p class="text-gray-700 mb-4">
              {{ $t('about.cultureP1') }}
            </p>
            <p class="text-gray-700">
              {{ $t('about.cultureP2') }}
            </p>
          </div>
          <div class="bg-white p-8 rounded-lg shadow-md">
            <h3 class="text-2xl font-bold mb-6 text-gray-900">{{ $t('about.footballTitle') }}</h3>
            <p class="text-gray-700">
              {{ $t('about.footballDesc') }}
            </p>
          </div>
        </div>

        <!-- Why Visit Section -->
        <div class="bg-blue-600 text-white p-8 md:p-12 rounded-lg mb-16">
          <h3 class="text-2xl md:text-3xl font-bold mb-8 text-center">{{ $t('about.whyVisitTitle') }}</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <div class="text-white text-xl">✓</div>
                <span>{{ $t('about.reason1') }}</span>
              </div>
              <div class="flex items-start space-x-3">
                <div class="text-white text-xl">✓</div>
                <span>{{ $t('about.reason2') }}</span>
              </div>
              <div class="flex items-start space-x-3">
                <div class="text-white text-xl">✓</div>
                <span>{{ $t('about.reason3') }}</span>
              </div>
            </div>
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <div class="text-white text-xl">✓</div>
                <span>{{ $t('about.reason4') }}</span>
              </div>
              <div class="flex items-start space-x-3">
                <div class="text-white text-xl">✓</div>
                <span>{{ $t('about.reason5') }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Practical Info -->
        <div class="bg-stone-50 p-8 md:p-12 rounded-lg">
          <h3 class="text-2xl font-bold mb-6 text-gray-900 text-center">{{ $t('about.practicalInfoTitle') }}</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="text-center">
              <h4 class="font-semibold text-gray-900 mb-2">{{ $t('about.bestTimeTitle') }}</h4>
              <p class="text-gray-700">{{ $t('about.bestTime') }}</p>
            </div>
            <div class="text-center">
              <h4 class="font-semibold text-gray-900 mb-2">{{ $t('about.languagesTitle') }}</h4>
              <p class="text-gray-700">{{ $t('about.languages') }}</p>
            </div>
            <div class="text-center">
              <h4 class="font-semibold text-gray-900 mb-2">{{ $t('about.currencyTitle') }}</h4>
              <p class="text-gray-700">{{ $t('about.currency') }}</p>
            </div>
            <div class="text-center">
              <h4 class="font-semibold text-gray-900 mb-2">{{ $t('about.airportsTitle') }}</h4>
              <p class="text-gray-700">{{ $t('about.airports') }}</p>
            </div>
          </div>
          <div class="text-center mt-8">
            <p class="text-gray-700 text-lg font-medium">
              {{ $t('about.finalMessage') }}
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// Nuxt 3 setup - add any reactive data or methods here if needed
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
    }, 100)
  }
})
</script>

<style scoped>
/* Add any additional custom styles if needed */
</style>