<!-- components/WhatsAppButton.vue -->
<template>
  <div class="fixed bottom-6 right-6 z-50">
    <!-- Neon glow effect container -->
    <div class="absolute inset-0 rounded-full sm:rounded-xl animate-pulse-glow bg-green-500 opacity-70 blur-md"></div>
    
    <!-- WhatsApp button -->
    <a
      :href="whatsappLink"
      target="_blank"
      rel="noopener noreferrer"
      class="relative flex items-center justify-center w-14 h-14 sm:w-auto sm:h-auto sm:px-4 sm:py-3 bg-green-500 rounded-full sm:rounded-xl shadow-lg hover:bg-green-600 transition-colors duration-300 text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
      aria-label="Contact us on WhatsApp"
    >
      <!-- WhatsApp icon -->
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="w-7 h-7 sm:w-5 sm:h-5 sm:mr-2"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
        <path d="M12 0a12 12 0 100 24 12 12 0 000-24zm0 22a10 10 0 110-20 10 10 0 010 20z"/>
      </svg>
      
      <!-- Text that appears on larger screens but hides on mobile -->
      <span class="hidden sm:inline font-medium">ADORE EXPRESS WHATSAPP</span>
    </a>
  </div>
</template>

<script setup>
const phoneNumber = "+2693207223"; // Replace with your actual phone number (with country code)
const message = "Hi! I visited your website and would like information about planning a trip to Comoros with Adore Comores. 🌴"; // Customize your default message

// Create the WhatsApp link with phone number and encoded message
const whatsappLink = computed(() => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
});
</script>

<style>
/* Custom animation for the neon glow effect */
@keyframes pulse-glow {
  0% {
    opacity: 0.4;
    transform: scale(1);
  }
  50% {
    opacity: 0.7;
    transform: scale(1.15);
  }
  100% {
    opacity: 0.4;
    transform: scale(1);
  }
}

.animate-pulse-glow {
  animation: pulse-glow 2s ease-in-out infinite;
}
</style>