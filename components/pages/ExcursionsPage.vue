<template>
    <div class="excursions-page">
        <section class="relative h-[500px] md:h-[600px] w-full overflow-hidden">
            <div class="absolute inset-0 w-full h-full">
                <div v-for="(image, index) in heroImages" :key="`hero-${index}`"
                    class="absolute inset-0 w-full h-full transition-opacity duration-700"
                    :class="{ 'opacity-0': currentHeroIndex !== index, 'opacity-100': currentHeroIndex === index }">
                    <NuxtImg :src="String(image)" alt="Adore Comores Tours" class="absolute inset-0 w-full h-full object-cover"
                        :loading="index === 0 ? 'eager' : 'lazy'" preset="hero" quality="85" format="webp" />
                </div>
            </div>
            <div class="absolute inset-0 flex flex-col justify-center items-center text-white text-center z-10 px-4">
                <div class="bg-black w-full py-2 opacity-80">
                    <h1 class="text-4xl md:text-6xl font-bold mb-4">{{ $t('excursions.heroTitle') }}</h1>
                    <p class="fontania text-3xl md:text-5xl italic font-light">{{ $t('excursions.heroSubtitle') }}</p>
                </div>
            </div>

            <div class="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
                <button v-for="(_, index) in heroImages" :key="`hero-dot-${index}`" @click="setCurrentHeroImage(index)"
                    class="w-3 h-3 rounded-full bg-white transition-opacity duration-300"
                    :class="{ 'opacity-50': currentHeroIndex !== index, 'opacity-100': currentHeroIndex === index }"></button>
            </div>

            <button @click="prevHeroSlide"
                class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-2 rounded-full z-20">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                    class="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                </svg>
            </button>
            <button @click="nextHeroSlide"
                class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-2 rounded-full z-20">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                    class="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
            </button>
        </section>

        <section class="bg-stone-50 py-12 px-4">
            <div class="max-w-5xl mx-auto text-center">
                <h2 class="text-3xl md:text-4xl font-bold mb-6 text-gray-900">{{ $t('excursions.introTitle') }}</h2>
                <p class="text-gray-800 mb-3">{{ $t('excursions.introP1') }}</p>
                <p class="text-gray-800 mb-3">{{ $t('excursions.introP2') }}</p>
                <p class="text-gray-800 mb-3">{{ $t('excursions.introP3') }}</p>
                <p class="text-gray-800 font-medium">{{ $t('excursions.introP4') }}</p>
            </div>
        </section>

        <section class="py-10 px-4 max-w-7xl mx-auto">
            <div class="space-y-16">
                <div v-for="(excursion, excIndex) in tours" :key="`excursion-${excIndex}`"
                    :id="`excursion-${excIndex}`"
                    class="excursion-section bg-stone-50 rounded-lg p-5 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h3 class="text-2xl md:text-3xl font-bold mb-2 text-center">{{ safeDisplay(excursion.title) }}</h3>
                        <div class="flex justify-center text-yellow-400 mb-4">
                            <span>{{ '★'.repeat(4) }}</span>
                        </div>
                        <div class="flex items-baseline mb-6">
                            <span class="text-4xl font-bold">{{ safeDisplay(excursion.price) }}</span>
                            <span class="text-xl ml-1">€</span>
                            <div class="ml-3 text-sm text-gray-600">
                                <div>{{ $t('excursions.perPerson') }}</div>
                                <div>{{ $t('excursions.minPax') }} {{ safeDisplay(excursion.minPax) }} {{ $t('excursions.pax') }}
                                </div>
                            </div>
                        </div>
                        <div class="text-gray-800 space-y-4">
                            <p v-html="safeDisplay(excursion.description)"></p>
                            <p v-if="excursion.highlights && excursion.highlights.length" class="font-medium">
                                {{ $t('excursions.highlights') }}</p>
                            <ul v-if="excursion.highlights && excursion.highlights.length"
                                class="list-disc pl-6 space-y-1">
                                <li v-for="(highlight, hIndex) in excursion.highlights"
                                    :key="`highlight-${excIndex}-${hIndex}`">{{ safeDisplay(highlight) }}</li>
                            </ul>
                            <div v-for="(detail, dIndex) in excursion.details" :key="`detail-${excIndex}-${dIndex}`">
                                <p>{{ safeDisplay(detail) }}</p>
                            </div>
                        </div>
                        
                        <!-- Boutons d'action - Masquer le bouton Details pour les index 0 et 1 -->
                        <div class="mt-6 flex flex-col sm:flex-row gap-20 justify-center">

                            <NuxtLink :to="`/contact?subject=${encodeURIComponent('Réservation Excursion: ' + safeDisplay(excursion.title))}`"
                                :class="excIndex === 0 || excIndex === 1 ? 'w-full sm:w-auto' : ''"
                                class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 shadow-md hover:shadow-lg text-center">
                                {{ $t('excursions.bookNow') }}
                            </NuxtLink>
                        </div>

                    </div>

                    <div class="relative rounded-xl overflow-hidden h-[300px] shadow-md group">
                        <div class="h-full">
                            <div v-if="excursion.images && excursion.images.length > 0" class="relative w-full h-full">
                                <NuxtImg :src="safeDisplay(excursion.images[currentExcursionImageIndex[excIndex] || 0])"
                                    :alt="safeDisplay(excursion.title)"
                                    class="w-full h-full object-cover transition-opacity duration-500" loading="lazy"
                                    preset="card" quality="80" format="webp" />
                                <div v-if="excursion.images.length > 1"
                                    class="absolute inset-0 flex items-center justify-between p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                    <button @click="prevExcursionSlide(excIndex)"
                                        class="bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-1 rounded-full z-10">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                            stroke="currentColor" class="w-5 h-5">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M15 19l-7-7 7-7"></path>
                                        </svg>
                                    </button>
                                    <button @click="nextExcursionSlide(excIndex)"
                                        class="bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-1 rounded-full z-10">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                            stroke="currentColor" class="w-5 h-5">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M9 5l7 7-7 7"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div v-if="excursion.images.length > 1"
                                    class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
                                    <button v-for="(_, dotIndex) in excursion.images"
                                        :key="`dot-${excIndex}-${dotIndex}`"
                                        @click="setCurrentExcursionImage(excIndex, dotIndex)"
                                        class="w-3 h-3 rounded-full bg-white transition-opacity duration-300"
                                        :class="{ 'opacity-50': (currentExcursionImageIndex[excIndex] || 0) !== dotIndex, 'opacity-100': (currentExcursionImageIndex[excIndex] || 0) === dotIndex }"></button>
                                </div>
                                <div v-if="excursion.images.length > 1"
                                    class="absolute top-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm font-medium">
                                    {{ (currentExcursionImageIndex[excIndex] || 0) + 1 }} / {{ excursion.images.length }}
                                </div>
                            </div>
                            <div v-else class="w-full h-full bg-gray-300 flex items-center justify-center">
                                <div class="text-center text-gray-500">
                                    <svg class="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z">
                                        </path>
                                    </svg>
                                    <span class="text-sm">{{ $t('excursions.noImage') }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue';
import { useI18n } from '#imports';
import { getTranslatedArray } from '~/utils/i18n-helpers.js';

const { t, tm } = useI18n();
const route = useRoute();

const tours = computed(() => {
    return getTranslatedArray(tm, 'excursions.tours');
});

const safeDisplay = (value) => {
    if (typeof value === 'string') return value;
    if (typeof value === 'number') return value.toString();
    if (value && typeof value === 'object') {
        if (value.hasOwnProperty('s')) return value.s;
        if (value.hasOwnProperty('b')) return value.b;
        return '[Translation Error]';
    }
    return value || '';
};

const heroImages = [
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305509/IMG_1150_compressed_ikdhh2.webp',
    "https://res.cloudinary.com/dflnckrc2/image/upload/v1768888856/DJI_0017_websize_bbvhzk.jpg",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304623/Grande-Comore_3__compressed_fc9xrf.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304843/Grande-Comore_44__compressed_grfnjb.webp"

];

const currentExcursionImageIndex = ref({});
const currentHeroIndex = ref(0);
const showMoreDetails = ref({});

const toggleDetails = (excIndex) => {
    showMoreDetails.value[excIndex] = !showMoreDetails.value[excIndex];
};

const nextHeroSlide = () => {
    currentHeroIndex.value = (currentHeroIndex.value + 1) % heroImages.length;
};

const prevHeroSlide = () => {
    currentHeroIndex.value = (currentHeroIndex.value - 1 + heroImages.length) % heroImages.length;
};

const setCurrentHeroImage = (index) => {
    currentHeroIndex.value = index;
};

const nextExcursionSlide = (excursionIndex) => {
    const images = tours.value[excursionIndex]?.images || [];
    if (images.length > 0) {
        const currentIndex = currentExcursionImageIndex.value[excursionIndex] || 0;
        currentExcursionImageIndex.value[excursionIndex] = (currentIndex + 1) % images.length;
    }
};

const prevExcursionSlide = (excursionIndex) => {
    const images = tours.value[excursionIndex]?.images || [];
    if (images.length > 0) {
        const currentIndex = currentExcursionImageIndex.value[excursionIndex] || 0;
        currentExcursionImageIndex.value[excursionIndex] = (currentIndex - 1 + images.length) % images.length;
    }
};

const setCurrentExcursionImage = (excursionIndex, imageIndex) => {
    currentExcursionImageIndex.value[excursionIndex] = imageIndex;
};

const scrollToSectionByIndex = () => {
    const hash = route.hash;
    if (hash) {
        const index = hash.substring(1);
        const targetId = `excursion-${index}`;
        setTimeout(() => {
            const element = document.getElementById(targetId);
            if (element) {
                const headerOffset = 100;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }, 600);
    }
};

let heroCarouselInterval;

onMounted(() => {
    if (tours.value.length > 0) {
        tours.value.forEach((_, index) => {
            currentExcursionImageIndex.value[index] = 0;
            showMoreDetails.value[index] = false;
        });
    }
    heroCarouselInterval = setInterval(nextHeroSlide, 5000);
    const allExcursionImages = tours.value.flatMap(tour => tour.images || []);
    [...heroImages, ...allExcursionImages].forEach(src => {
        if (src) {
            const img = new Image();
            img.src = src;
        }
    });
    scrollToSectionByIndex();
});

watch(() => route.hash, () => {
    scrollToSectionByIndex();
});

onUnmounted(() => {
    clearInterval(heroCarouselInterval);
});

useHead({
    title: 'Excursions - Discover Amazing Tours',
    meta: [
        {
            name: 'description',
            content: 'Explore our collection of amazing excursions and tours'
        }
    ]
});
</script>

<style scoped>
.fontania {
    font-family: Fontania;
}

.excursion-section {
    scroll-margin-top: 120px;
}

.opacity-0 {
    opacity: 0;
    pointer-events: none;
}

.opacity-100 {
    opacity: 1;
    pointer-events: auto;
}

img {
    object-fit: cover;
    width: 100%;
    height: 100%;
}

.details-fade-enter-active,
.details-fade-leave-active {
    transition: all 0.3s ease;
}

.details-fade-enter-from {
    opacity: 0;
    transform: translateY(-10px);
}

.details-fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}

@media (max-width: 640px) {
    .excursions-page .space-y-16>div {
        padding: 1rem;
    }

    .excursions-page h3 {
        font-size: 1.5rem;
    }
}
</style>