<!-- components/PhotoGallery.vue -->
<template>
  <div>
    <!-- SECTION 1: PHOTOS FROM TRAVELLERS -->
    <section class="py-12 px-4 max-w-7xl mx-auto">
      <!-- Heading -->
      <div class="text-center mb-10">
        <h2 class="text-4xl md:text-5xl font-bold mb-4">{{ $t('FeaturedPhotos.PhotoTravellers') }}</h2>
        <p class="text-gray-700 max-w-3xl mx-auto">
        {{ $t('FeaturedPhotos.detailsPT') }}
        </p>
      </div>

      <!-- Photo Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <!-- First column - 2 images -->
        <div>
          <NuxtImg 
            :src="displayedTravellerImages[0]" 
            alt="exploring Comoros-by adore comores" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>
        <div class="md:col-start-1 md:row-start-2">
          <NuxtImg 
            :src="displayedTravellerImages[1]" 
            alt="exploring Comoros-by adore comores" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>

        <!-- Second column - 1 image spanning 2 rows -->
        <div class="row-span-2 hidden md:block">
          <NuxtImg 
            :src="displayedTravellerImages[2]" 
            alt="exploring Comoros-by adore comores" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>

        <!-- Third column - 2 images -->
        <div class="md:col-start-3">
          <NuxtImg 
            :src="displayedTravellerImages[3]" 
            alt="exploring Comoros-by adore comores" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>
        <div class="md:col-start-3 md:row-start-2">
          <NuxtImg 
            :src="displayedTravellerImages[4]" 
            alt="exploring Comoros-by adore comores" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>

        <!-- Fourth column - 1 image spanning 2 rows -->
        <div class="row-span-2 hidden md:block">
          <NuxtImg 
            :src="displayedTravellerImages[5]" 
            alt="exploring Comoros-by adore comores" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>
      </div>

      <!-- Mobile-only extra photos -->
      <div class="grid grid-cols-2 gap-4 md:hidden mt-4">
        <div>
          <NuxtImg 
            :src="displayedTravellerImages[2]" 
            alt="exploring Comoros-by adore comores" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>
        <div>
          <NuxtImg 
            :src="displayedTravellerImages[5]" 
            alt="exploring Comoros-by adore comores" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>
      </div>

      <!-- Additional photos grid -->
      <div v-if="showMoreTravellerPhotos && additionalTravellerPhotos.length > 0" class="mt-8">
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div v-for="(photo, index) in additionalTravellerPhotos" :key="`additional-traveller-${index}`">
            <NuxtImg 
              :src="String(photo)" 
              alt="exploring Comoros-by adore comores" 
              class="w-full h-64 object-cover rounded-lg transition-transform duration-300 hover:scale-105"
              loading="lazy"
              preset="card"
              quality="80"
              format="webp"
            />
          </div>
        </div>
      </div>

      <!-- Loading indicator -->
      <div v-if="isLoadingTravellers" class="text-center mt-8">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <p class="text-gray-600 mt-2">Loading more photos...</p>
      </div>

      <!-- More Pictures Button -->
      <div class="text-center mt-10">
        <button 
          @click="loadMorePhotos('travellers')"
          :disabled="isLoadingTravellers || !hasMoreTravellerPhotos"
          class="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 px-8 rounded-full font-medium transition-colors duration-300"
        >
          {{ $t('FeaturedPhotos.morePicture') }}
        </button>
      </div>
    </section>

    <!-- SECTION 2: PHOTOS FROM US -->
    <section class="py-12 px-4 max-w-7xl mx-auto">
      <!-- Heading -->
      <div class="text-center mb-10">
        <h2 class="text-4xl md:text-5xl font-bold mb-4">{{ $t('FeaturedPhotos.PhotoUse') }}</h2>
        <p class="text-gray-700 max-w-3xl mx-auto">
        {{ $t('FeaturedPhotos.detailsPU') }}
        </p>
      </div>

      <!-- Photo Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <!-- First column - 2 images -->
        <div>
          <NuxtImg 
            :src="displayedTeamImages[0]" 
            alt="Adore Comores team photos" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>
        <div class="md:col-start-1 md:row-start-2">
          <NuxtImg 
            :src="displayedTeamImages[1]" 
            alt="Adore Comores team photos" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>

        <!-- Second column - 1 image spanning 2 rows -->
        <div class="row-span-2 hidden md:block">
          <NuxtImg 
            :src="displayedTeamImages[2]" 
            alt="Adore Comores team photos" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>

        <!-- Third column - 2 images -->
        <div class="md:col-start-3">
          <NuxtImg 
            :src="displayedTeamImages[3]" 
            alt="Adore Comores team photos" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>
        <div class="md:col-start-3 md:row-start-2">
          <NuxtImg 
            :src="displayedTeamImages[4]" 
            alt="Adore Comores team photos" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>

        <!-- Fourth column - 1 image spanning 2 rows -->
        <div class="row-span-2 hidden md:block">
          <NuxtImg 
            :src="displayedTeamImages[5]" 
            alt="Adore Comores team photos" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>
      </div>

      <!-- Mobile-only extra photos -->
      <div class="grid grid-cols-2 gap-4 md:hidden mt-4">
        <div>
          <NuxtImg 
            :src="displayedTeamImages[2]" 
            alt="Adore Comores team photos" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>
        <div>
          <NuxtImg 
            :src="displayedTeamImages[5]" 
            alt="Adore Comores team photos" 
            class="w-full h-full object-cover rounded-lg"
            loading="lazy"
            preset="card"
            quality="80"
            format="webp"
          />
        </div>
      </div>

      <!-- Additional photos grid -->
      <div v-if="showMoreTeamPhotos && additionalTeamPhotos.length > 0" class="mt-8">
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div v-for="(photo, index) in additionalTeamPhotos" :key="`additional-team-${index}`">
            <NuxtImg 
              :src="String(photo)" 
              alt="Adore Comores team photos" 
              class="w-full h-64 object-cover rounded-lg transition-transform duration-300 hover:scale-105"
              loading="lazy"
              preset="card"
              quality="80"
              format="webp"
            />
          </div>
        </div>
      </div>

      <!-- Loading indicator -->
      <div v-if="isLoadingTeam" class="text-center mt-8">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <p class="text-gray-600 mt-2">Loading more photos...</p>
      </div>

      <!-- More Pictures Button -->
      <div class="text-center mt-10">
        <button 
          @click="loadMorePhotos('team')"
          :disabled="isLoadingTeam || !hasMoreTeamPhotos"
          class="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 px-8 rounded-full font-medium transition-colors duration-300"
        >
          {{ $t('FeaturedPhotos.morePicture') }}
        </button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// TRAVELLER PHOTOS
const allTravellerPhotos = ref([
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305533/IMG_1228_compressed_fevlgp.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305531/IMG_1207_compressed_r5g324.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305522/IMG_1199_compressed_x0jaj2.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305519/IMG_1185_compressed_egrcbc.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305512/IMG_1162_compressed_r8hrv4.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305512/IMG_1146_compressed_y1kvyk.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305509/IMG_1150_compressed_ikdhh2.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305543/IMG_1238_compressed_mxvvzi.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305544/IMG_1264_compressed_xxac4n.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305546/IMG_1317_compressed_rpljv5.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305547/IMG_1323_compressed_wuo7fc.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305509/IMG_1082_compressed_a3n4ry.webp",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769255148/Anjouan_20.jpg_sr4t1j.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769255151/Grande-Comore_43.jpg_nrgt34.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769255152/Grande-Comore_18.jpg_phs4bf.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769255153/Grande-Comore_15.jpg_kcatjl.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769255153/Grande-Comore_25.jpg_tzjmsy.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769255154/Moheli_16.jpg_p4oelb.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769255158/Grande-Comore_57.jpg_1_e2ltpp.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769255159/Moheli_31.jpg_gerpyq.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769255159/Moheli_20.jpg_thbpk5.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769255166/20210804_113221.jpg_mlcri2.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769255185/IMG_0486.JPG_hzuhcx.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769255185/DSC_4814.JPG_dzyyny.jpg"
])

// TEAM PHOTOS
const allTeamPhotos = ref([
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751303904/Anjouan_ongoni-waterfall-sony-TravelStyle_1_compressed_uiavki.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751303903/DJI_0183_websize_1__compressed_ud5sb4.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751303901/DJI_0108_websize_compressed_lvclcr.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751303901/DJI_0098_websize_compressed_aon68x.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751303900/DJI_0095_websize_1__compressed_kxpo8c.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751303898/Anjouan_Mutsamudu-Medina_Stairs_landscape_citadel_city-Sony-TravelStyle_28_compressed_s4njib.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751303899/Anjouan-OngoniRuins-Drone-TravelStyle_1_compressed_lbhd4a.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305545/IMG_1254_compressed_ajwgm9.webp",
  "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305526/IMG_1205_compressed_wasvci.webp",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253850/Anjouan_12.jpg_kmfkl4.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253850/Anjouan_8.jpg_x5xa6x.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253850/Anjouan_7.jpg_vyz2yw.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253851/2010-01-02_13.12.02.jpg_z9mkp4.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253853/A62I7080.JPG_yvvrji.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253852/2015_08_MOHELI-1020092.JPG_hbinxm.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253853/bat_tnrnle.png",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253857/Grande-Comore_7.jpg_ccwqo4.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253857/Grande-Comore_10.jpg_gqyyei.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253860/DSC06802.jpg_qrb4ry.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253861/DJI_0766.jpg_udi2fi.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253863/Grande-Comore_36.jpg_1_cvgjmb.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253865/Grande-Comore_46.jpg_y9pfsn.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253868/DSC06846.jpg_oxdcnq.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253868/Grande-Comore_53.jpg_ds8b9z.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253870/Lake-Marabou1.jpg_ob67nl.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253873/16.jpg_kulj9y.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253874/Laka_Lodge_View.jpg_wnd1hl.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253874/Moheli_4.jpg_p31rt9.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253876/Moheli_33.jpg_tcfui3.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253876/Livingston_bat_1.jpg_k3rufs.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253877/Itsandra_Beach_beach.jpg_vlwsuh.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253879/Moheli_1.jpg_ixxoit.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253881/Lake_Marabou_Iconi_hill_aqeuz8.png",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253881/Lake_Marabou_Iconi_hill_aqeuz8.png",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253881/DSC_5867.JPG_pgrft1.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253885/Turtle-laying-_eggs.JPG_jj0gbr.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253886/Ngazidja_water-dolphins_19.jpg_cajpwi.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253886/Ngazidja_water-dolphins_14.jpg_xaismk.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253892/Pasc-0685.jpg_vc22dv.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253894/mbuzi_west_20141116_034_2.JPG_o5frpr.jpg",
  "https://res.cloudinary.com/dfefdjqbr/image/upload/v1769253899/Pasc-0509.jpg_h0rhrj.jpg"
])

// State for Travellers
const showMoreTravellerPhotos = ref(false)
const isLoadingTravellers = ref(false)
const currentTravellerPhotoIndex = ref(6)
const photosPerLoad = ref(6)

// State for Team
const showMoreTeamPhotos = ref(false)
const isLoadingTeam = ref(false)
const currentTeamPhotoIndex = ref(6)

// Computed - Travellers
const displayedTravellerImages = computed(() => allTravellerPhotos.value.slice(0, 6))

const additionalTravellerPhotos = computed(() => {
  if (!showMoreTravellerPhotos.value) return []
  return allTravellerPhotos.value.slice(6, currentTravellerPhotoIndex.value)
})

const hasMoreTravellerPhotos = computed(() => currentTravellerPhotoIndex.value < allTravellerPhotos.value.length)

const travellerButtonText = computed(() => {
  if (isLoadingTravellers.value) return 'LOADING...'
  if (!hasMoreTravellerPhotos.value) return 'NO MORE PHOTOS'
  return showMoreTravellerPhotos.value ? 'LOAD MORE PHOTOS' : 'MORE PICTURES'
})

// Computed - Team
const displayedTeamImages = computed(() => allTeamPhotos.value.slice(0, 6))

const additionalTeamPhotos = computed(() => {
  if (!showMoreTeamPhotos.value) return []
  return allTeamPhotos.value.slice(6, currentTeamPhotoIndex.value)
})

const hasMoreTeamPhotos = computed(() => currentTeamPhotoIndex.value < allTeamPhotos.value.length)

const teamButtonText = computed(() => {
  if (isLoadingTeam.value) return 'LOADING...'
  if (!hasMoreTeamPhotos.value) return 'NO MORE PHOTOS'
  return showMoreTeamPhotos.value ? 'LOAD MORE PHOTOS' : 'MORE PICTURES'
})

// Methods
const loadMorePhotos = async (type) => {
  if (type === 'travellers') {
    if (isLoadingTravellers.value || !hasMoreTravellerPhotos.value) return

    isLoadingTravellers.value = true
    await new Promise(resolve => setTimeout(resolve, 1000))

    if (!showMoreTravellerPhotos.value) {
      showMoreTravellerPhotos.value = true
    }

    const nextIndex = Math.min(
      currentTravellerPhotoIndex.value + photosPerLoad.value,
      allTravellerPhotos.value.length
    )
    currentTravellerPhotoIndex.value = nextIndex
    isLoadingTravellers.value = false
  } else {
    if (isLoadingTeam.value || !hasMoreTeamPhotos.value) return

    isLoadingTeam.value = true
    await new Promise(resolve => setTimeout(resolve, 1000))

    if (!showMoreTeamPhotos.value) {
      showMoreTeamPhotos.value = true
    }

    const nextIndex = Math.min(
      currentTeamPhotoIndex.value + photosPerLoad.value,
      allTeamPhotos.value.length
    )
    currentTeamPhotoIndex.value = nextIndex
    isLoadingTeam.value = false
  }
}
</script>

<style scoped>
/* Optional: Add custom hover effects */
img {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

img:hover {
  transform: scale(1.02);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

/* Loading animation enhancement */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.grid > div {
  animation: fadeIn 0.5s ease-out;
}
</style>