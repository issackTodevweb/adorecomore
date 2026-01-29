<template>
    <div class="packages-page">
        <!-- Hero Section -->
        <section class="relative h-[500px] md:h-[600px] w-full overflow-hidden">
            <div class="absolute inset-0 w-full h-full">
                <div v-for="(image, index) in heroImages" :key="`hero-${index}`"
                    class="absolute inset-0 w-full h-full transition-opacity duration-700"
                    :class="{ 'opacity-0': currentHeroIndex !== index, 'opacity-100': currentHeroIndex === index }">
                    <NuxtImg :src="String(image)" alt="Adore Comores Tours" class="absolute inset-0 w-full h-full object-cover" :loading="index === 0 ? 'eager' : 'lazy'" preset="hero" quality="85" format="webp" />
                </div>
            </div>
            <div class="absolute inset-0 flex flex-col justify-center items-center text-white text-center z-10 px-4">
                <div class="bg-black w-full py-2 opacity-80">
                    <h1 class="text-4xl md:text-6xl font-bold mb-4">{{ $t('packages.heroTitle') }}</h1>
                    <p class="fontania text-3xl md:text-5xl italic font-light">{{ $t('packages.heroSubtitle') }}</p>
                </div>
            </div>

            <div class="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
                <button v-for="(_, index) in heroImages" :key="`hero-dot-${index}`" @click="currentHeroIndex = index"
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

        <!-- Intro Section -->
        <section class="bg-stone-50 py-12 px-4">
            <div class="max-w-5xl mx-auto text-center">
                <h2 class="text-3xl md:text-4xl font-bold mb-6 text-gray-900">{{ $t('packages.introTitle') }}</h2>
                <p class="text-gray-800 mb-3">{{ $t('packages.introP1') }}</p>
                <p class="text-gray-800 mb-3">{{ $t('packages.introP2') }}</p>
                <p class="text-gray-800 mb-3">{{ $t('packages.introP3') }}</p>
                <p class="text-gray-800 mb-3">{{ $t('packages.introP5') }}</p>
                <p class="text-gray-800 font-medium">{{ $t('packages.introP4') }}</p>
            </div>
        </section>

        <!-- Packages List -->
        <section class="py-10 px-4 max-w-7xl mx-auto">
            <div class="space-y-16">
                <div v-for="(pkg, packIndex) in packages" :key="`package-${packIndex}`"
                    :id="`package-${packIndex}`"
                    class="package-section bg-stone-50 rounded-lg p-5 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h3 class="text-2xl md:text-3xl font-bold mb-2 text-center">{{ safeDisplay(pkg.title) }}</h3>
                        <div class="flex justify-center text-yellow-400 mb-4">
                            <span>{{ '★'.repeat(4) }}</span>
                        </div>
                        <div class="flex items-baseline mb-6">
                            <span class="text-4xl font-bold">{{ safeDisplay(pkg.price) }}</span>
                            <span class="text-xl ml-1">€</span>
                            <div class="ml-3 text-sm text-gray-600">
                                <div>{{ $t('packages.perPerson') }}</div>
                                <div class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm mt-1">
                                    {{ safeDisplay(pkg.duration) }}
                                </div>
                            </div>
                        </div>
                        <div class="text-gray-800 space-y-4">
                            <p v-html="safeDisplay(pkg.description)"></p>

                            <p v-if="pkg.highlights && pkg.highlights.length" class="font-medium">
                                {{ $t('excursions.highlights') }}</p>
                            <ul v-if="pkg.highlights && pkg.highlights.length"
                                class="list-disc pl-6 space-y-1">
                                <li v-for="(highlight, hIndex) in pkg.highlights"
                                    :key="`highlight-${packIndex}-${hIndex}`">{{ safeDisplay(highlight) }}</li>
                            </ul>
                        </div>
                        
                        <!-- Boutons d'action pour chaque package -->
                        <div class="mt-6 flex flex-col sm:flex-row gap-4 justify-center">

                            <!-- Bouton Details PDF -->
                            <a
                                v-if="pkg.liens && pkg.liens.length > 0"
                                :href="`/pdf/${safeDisplay(pkg.liens[0])}`"
                                target="_blank"
                                class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 shadow-md hover:shadow-lg text-center">
                                {{ $t('Details') }}
                            </a>

                            <!-- Bouton Réserver -->
                            <NuxtLink
                                :to="`/contact?subject=${encodeURIComponent('Réservation: ' + safeDisplay(pkg.title))}`"
                                class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 shadow-md hover:shadow-lg text-center">
                                {{ $t('packages.bookNow') }}
                            </NuxtLink>

                        </div>

                    </div>

                    <!-- Image Carousel -->
                    <div class="relative rounded-xl overflow-hidden h-[300px] shadow-md group">
                        <div class="h-full">
                            <div v-if="pkg.images && pkg.images.length > 0" class="relative w-full h-full">
                                <NuxtImg :src="safeDisplay(pkg.images[currentPackageImageIndex[packIndex] || 0])"
                                    :alt="safeDisplay(pkg.title)"
                                    class="w-full h-full object-cover transition-opacity duration-500" loading="lazy"
                                    preset="card" quality="80" format="webp" />
                                <div v-if="pkg.images.length > 1"
                                    class="absolute inset-0 flex items-center justify-between p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                    <button @click="prevPackageSlide(packIndex)"
                                        class="bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-1 rounded-full z-10">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                            stroke="currentColor" class="w-5 h-5">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M15 19l-7-7 7-7"></path>
                                        </svg>
                                    </button>
                                    <button @click="nextPackageSlide(packIndex)"
                                        class="bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-1 rounded-full z-10">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                            stroke="currentColor" class="w-5 h-5">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M9 5l7 7-7 7"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div v-if="pkg.images.length > 1"
                                    class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
                                    <button v-for="(_, dotIndex) in pkg.images"
                                        :key="`dot-${packIndex}-${dotIndex}`"
                                        @click="setCurrentPackageImage(packIndex, dotIndex)"
                                        class="w-3 h-3 rounded-full bg-white transition-opacity duration-300"
                                        :class="{ 'opacity-50': (currentPackageImageIndex[packIndex] || 0) !== dotIndex, 'opacity-100': (currentPackageImageIndex[packIndex] || 0) === dotIndex }"></button>
                                </div>
                                <div v-if="pkg.images.length > 1"
                                    class="absolute top-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm font-medium">
                                    {{ (currentPackageImageIndex[packIndex] || 0) + 1 }} / {{ pkg.images.length }}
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
                                    <span class="text-sm">No image available</span>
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
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { useI18n } from '#imports';
import { getTranslatedArray } from '~/utils/i18n-helpers.js';

const { t, tm } = useI18n();
const route = useRoute();

const packages = computed(() => {
    return getTranslatedArray(tm, 'packages.packages');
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
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305004/Moheli_51__compressed_zfc7wh.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305008/Moheli_Laka-Mangroves_sunset-sony-TravelStyle_2_compressed_voqmpn.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305008/Moheli_Laka-Mangroves_sunset-sony-TravelStyle_2_compressed_voqmpn.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304985/Moheli_4__compressed_wnldqv.webp'
];

const currentPackageImageIndex = ref({});
const currentHeroIndex = ref(0);
const showMoreDetails = ref({});

const toggleDetails = (packIndex) => {
    showMoreDetails.value[packIndex] = !showMoreDetails.value[packIndex];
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

const nextPackageSlide = (packageIndex) => {
    const images = packages.value[packageIndex]?.images || [];
    if (images.length > 0) {
        const currentIndex = currentPackageImageIndex.value[packageIndex] || 0;
        currentPackageImageIndex.value[packageIndex] = (currentIndex + 1) % images.length;
    }
};

const prevPackageSlide = (packageIndex) => {
    const images = packages.value[packageIndex]?.images || [];
    if (images.length > 0) {
        const currentIndex = currentPackageImageIndex.value[packageIndex] || 0;
        currentPackageImageIndex.value[packageIndex] = (currentIndex - 1 + images.length) % images.length;
    }
};

const setCurrentPackageImage = (packageIndex, imageIndex) => {
    currentPackageImageIndex.value[packageIndex] = imageIndex;
};

const scrollToSectionByIndex = () => {
    const hash = route.hash;
    if (hash) {
        const index = hash.substring(1);
        const targetId = `package-${index}`;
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
    if (packages.value.length > 0) {
        packages.value.forEach((_, index) => {
            currentPackageImageIndex.value[index] = 0;
            showMoreDetails.value[index] = false;
        });
    }
    heroCarouselInterval = setInterval(nextHeroSlide, 5000);
    const allPackageImages = packages.value.flatMap(pkg => pkg.images || []);
    [...heroImages, ...allPackageImages].forEach(src => {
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
    title: 'Packages - Complete Travel Experiences',
    meta: [
        {
            name: 'description',
            content: 'Discover our collection of complete travel packages for exploring the Comoros archipelago'
        }
    ]
});
</script>

<style scoped>
.fontania{
    font-family: Fontania;
}

.package-section {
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
    .packages-page .space-y-16>div {
        padding: 1rem;
    }

    .packages-page h3 {
        font-size: 1.5rem;
    }
}
</style>