<template>
  <div class="bg-gray-600 py-12 md:py-36">
    <div class="flex flex-col md:flex-row bg-white max-w-6xl mx-auto gap-2">
      <!-- Left side - Form -->
      <div class="w-full md:w-1/2 md:pr-0 px-6 py-10 md:px-10 md:py-0">
        <div class="h-full flex flex-col justify-center">
          <h1 class="text-2xl md:text-3xl font-bold italic mb-6 md:mb-8 text-gray-800 fontania">
            {{ $t('contact.intro') }}
          </h1>
          
          <form @submit.prevent="submitForm" class="space-y-6 w-full">
            <!-- Name -->
            <div>
              <input 
                v-model="form.name"
                type="text" 
                :placeholder= "$t('contact.name')"
                required
                class="w-full border border-t-black border-gray-300 p-3 md:p-4 focus:outline-none focus:border-gray-500 transition-colors"
              />
            </div>

            <!-- Email -->
            <div>
              <input 
                v-model="form.email"
                type="email" 
                :placeholder= "$t('contact.email')"
                required
                class="w-full border border-t-black border-gray-300 p-3 md:p-4 focus:outline-none focus:border-gray-500 transition-colors"
              />
            </div>

            <!-- Phone -->
            <div>
              <input 
                v-model="form.phone"
                type="tel" 
                :placeholder= "$t('contact.phon')"
                class="w-full border border-t-black border-gray-300 p-3 md:p-4 focus:outline-none focus:border-gray-500 transition-colors"
              />
            </div>

            <!-- Subject -->
            <div>
              <input 
                v-model="form.subject"
                type="text" 
                :placeholder= "$t('contact.subject')"
                required
                class="w-full border border-t-black border-gray-300 p-3 md:p-4 focus:outline-none focus:border-gray-500 transition-colors"
              />
            </div>

            <!-- Message -->
            <div>
              <textarea 
                v-model="form.message"
                :placeholder= "$t('contact.message')"
                rows="5"
                required
                class="w-full border border-t-black border-gray-300 p-3 md:p-4 focus:outline-none focus:border-gray-500 transition-colors resize-none"
              ></textarea>
            </div>

            <!-- Submit Button -->
            <div>
              <button 
                type="submit"
                :disabled="isSubmitting"
                class="bg-gray-900 text-white py-2 md:py-3 px-6 md:px-8 font-medium rounded-full hover:bg-gray-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
              >
                {{ isSubmitting ? 'SENDING...' : 'SUBMIT' }}
              </button>
            </div>

            <!-- Success/Error Messages -->
            <div v-if="showSuccess" class="bg-green-500 text-white p-4 rounded-lg">
              ✅ Thank you! Your message has been sent successfully.
            </div>
            
            <div v-if="showError" class="bg-red-500 text-white p-4 rounded-lg">
              ❌ Sorry, there was an error. Please try again.
            </div>
          </form>
        </div>
      </div>
      
      <!-- Right side - Image, hidden on mobile -->
      <div class="hidden md:block w-full md:w-1/2 md:pl-0">
        <NuxtImg 
          src="https://res.cloudinary.com/dflnckrc2/image/upload/v1769272188/WhatsApp_Image_2026-01-22_at_13.21.2_unr89d.jpg"
          alt="Woman taking selfie at ocean cliff" 
          class="w-full h-full object-cover"
          loading="lazy"
          preset="hero"
          quality="85"
          format="webp"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const route = useRoute()

// Form data
const form = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

// Form state
const isSubmitting = ref(false)
const showSuccess = ref(false)
const showError = ref(false)

// Your email where you want to receive messages
const RECIPIENT_EMAIL = 'info@adorecomores.com'

// Récupérer le subject depuis l'URL au chargement
onMounted(() => {
  if (route.query.subject) {
    form.value.subject = route.query.subject
  }
})

// Submit form function using mailto
const submitForm = async () => {
  isSubmitting.value = true
  showSuccess.value = false
  showError.value = false

  try {
    // Create email body
    const emailBody = `
Name: ${form.value.name}
Email: ${form.value.email}
Phone: ${form.value.phone || 'Not provided'}
Subject: ${form.value.subject}

Message:
${form.value.message}

---
Sent from your website contact form
Date: ${new Date().toLocaleString()}
    `.trim()

    // Create mailto link
    const mailtoLink = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent('Contact Form: ' + form.value.subject)}&body=${encodeURIComponent(emailBody)}`
    
    // Open email client
    window.location.href = mailtoLink
    
    // Show success message
    showSuccess.value = true
    resetForm()
    
  } catch (error) {
    console.error('Error:', error)
    showError.value = true
  } finally {
    isSubmitting.value = false
  }
}

// Reset form
const resetForm = () => {
  form.value = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  }
}
</script>

<style scoped>
.fontania {
  font-family: Fontania, serif;
}

/* Add smooth focus transitions */
input:focus, textarea:focus {
  box-shadow: 0 0 0 3px rgba(75, 85, 99, 0.1);
}

/* Button hover effects */
button:hover:not(:disabled) {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
</style>