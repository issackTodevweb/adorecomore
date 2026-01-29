<template>
  <div style="font-family: monospace; padding: 2rem;">
    <h1>i18n Test Page</h1>
    <hr>

    <h2>Simple String Test:</h2>
    <p>Key: 'excursions.heroTitle'</p>
    <p>Result: <strong>{{ $t('excursions.heroTitle') }}</strong></p>
    <hr>

    <h2>Complex Array Test:</h2>
    <p>Key: 'excursions.tours'</p>
    <p>Result Type: <strong>{{ Array.isArray(tours) ? 'Array' : typeof tours }}</strong></p>
    <p>Number of Tours Found: <strong>{{ Array.isArray(tours) ? tours.length : 'N/A' }}</strong></p>
    <h3>Raw Output:</h3>
    <pre style="background-color: #eee; padding: 1rem; border-radius: 5px;">{{ tours }}</pre>
  </div>
</template>

<script setup>
import { useI18n } from '#imports';
import { computed } from 'vue';

const { t } = useI18n();

const tours = computed(() => {
  return t('excursions.tours', [], { returnObjects: true });
});
</script>