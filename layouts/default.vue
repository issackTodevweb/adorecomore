<template>
  <div>
    <TheHeader />
    <main class="pt-20">
      <slot />

      <!-- Si on est sur /adore-express, on met le bouton spécifique -->
      <WhatsappAdoreExpress v-if="route.path === '/adore-express'" />
      
      <!-- Sinon, on affiche le bouton WhatsApp standard -->
      <WhatsAppButton v-else />
    </main>
    <TheFooter />
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>
