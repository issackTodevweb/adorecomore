<template>
    <div>
        <!-- Show excursions only when type=excursions -->
        <PagesExcursionsPage v-if="showExcursions"
        />
        
        <!-- Show packages only when type=packages or no type specified (default) -->
        <PagesPackagesPage v-if="showPackages"
        :Id = "Id"
        />
    </div>
</template>

<script setup lang="ts">
import {computed} from 'vue'

const route = useRoute()

// Computed properties to determine what to show
const showExcursions = computed(() => {
    return route.query.type === 'excursions'
})

const showPackages = computed(() => {
    // Show packages by default if no type specified, or when explicitly set to packages
    return !route.query.type || route.query.type === 'packages'
})


</script>