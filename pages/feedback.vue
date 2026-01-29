<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Hero Section -->
    <div class="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-5xl font-bold mb-6 fontania">
          {{ $t('feedback.feedback') }}
        </h1>
        <p class="text-xl text-blue-100 max-w-3xl mx-auto">
          {{ $t('feedback.detailsFeedback') }}
        </p>
      </div>
    </div>

    <!-- Navigation Tabs -->
    <div class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-center space-x-8">
          <button 
            @click="activeTab = 'reviews'"
            :class="[
              'py-4 px-6 font-medium border-b-2 transition-colors duration-200',
              activeTab === 'reviews' 
                ? 'border-blue-600 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            ]"
          >
            {{ $t('feedback.GUEST_REVIEW') }}
          </button>
          <button 
            @click="activeTab = 'feedback'"
            :class="[
              'py-4 px-6 font-medium border-b-2 transition-colors duration-200',
              activeTab === 'feedback' 
                ? 'border-blue-600 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            ]"
          >
            {{ $t('feedback.share') }}
          </button>
        </div>
      </div>
    </div>

    <!-- Reviews Section -->
    <div v-if="activeTab === 'reviews'" class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">{{ $t('feedback.guests_say') }}</h2>
          <p class="text-lg text-gray-600 max-w-3xl mx-auto">
            {{ $t('feedback.details_guest_say') }}
          </p>
        </div>

        <!-- Reviews Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="review in reviews" 
            :key="review.id"
            class="bg-white rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            <!-- Avatar and Rating -->
            <div class="flex items-center mb-4">
              <div :class="[
                'w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4',
                getAvatarColor(review.id)
              ]">
                {{ review.name.charAt(0) }}
              </div>
              <div>
                <h3 class="font-bold text-gray-900">{{ review.name }}</h3>
                <p class="text-sm text-gray-500">{{ review.source }}</p>
                <div class="text-yellow-400 text-sm">★★★★★</div>
              </div>
            </div>
            
            <!-- Review Text -->
            <div class="bg-gray-50 rounded-lg p-4">
              <p class="text-gray-700 leading-relaxed">{{ review.text }}</p>
            </div>
          </div>
        </div>

        <!-- Call to Action -->
        <div class="text-center mt-12">
          <button 
            @click="activeTab = 'feedback'"
            class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            {{ $t('feedback.button') }}
          </button>
        </div>
      </div>
    </div>

    <!-- Feedback Form Section -->
    <div v-if="activeTab === 'feedback'" class="py-16">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <!-- Header -->
          <div class="text-center mb-8 md:mb-12">
            <h2 class="text-3xl font-bold text-gray-900 mb-4 fontania">
              {{ $t('formulaireComs.titre') }}
            </h2>
            <p class="text-gray-600 text-lg">
              {{ $t('formulaireComs.details') }}
            </p>
          </div>

          <form @submit.prevent="submitForm" class="space-y-8">
        <!-- Basic Information Section -->
        <div class="border-b border-gray-200 pb-8">
          <h2 class="text-xl font-semibold text-gray-800 mb-6 fontania">{{ $t('formulaireComs.basic') }}</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Client Name -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                {{ $t('formulaireComs.clientName') }} <span class="text-red-500">*</span>
              </label>
              <input 
                v-model="form.clientName"
                type="text" 
                required
                class="w-full border border-gray-300 p-3 focus:outline-none focus:border-gray-500 transition-colors"
                placeholder="Name "
              />
            </div>

            <!-- Tour Name and Date -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                {{ $t('formulaireComs.tourName') }}<span class="text-red-500">*</span>
              </label>
              <input 
                v-model="form.tourNameDate"
                type="text" 
                required
                class="w-full border border-gray-300 p-3 focus:outline-none focus:border-gray-500 transition-colors"
                placeholder="e.g., Karthala Volcano Trek - March 15, 2025"
              />
            </div>

            <!-- Guide Name -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">{{ $t('formulaireComs.GuideName') }} </label>
              <input 
                v-model="form.guideName"
                type="text" 
                class="w-full border border-gray-300 p-3 focus:outline-none focus:border-gray-500 transition-colors"
                placeholder="Guide's name"
              />
            </div>

            <!-- Booking Reference -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">{{ $t('formulaireComs.ref') }} </label>
              <input 
                v-model="form.bookingReference"
                type="text" 
                class="w-full border border-gray-300 p-3 focus:outline-none focus:border-gray-500 transition-colors"
                placeholder="Reference"
              />
            </div>
          </div>
        </div>

        <!-- Ratings Section -->
        <div class="border-b border-gray-200 pb-8">
          <h2 class="text-xl font-semibold text-gray-800 mb-6 fontania">{{ $t('formulaireComs.experienceRate') }} </h2>
          <p class="text-sm text-gray-600 mb-8">{{ $t('formulaireComs.detailsRate') }}</p>
          
          <div class="space-y-6">
            <!-- Rating Item Component -->
            <div v-for="aspect in ratingAspects" :key="aspect.key" class="bg-gray-50 p-4 rounded-lg">
              <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div class="flex-1">
                  <h3 class="font-medium text-gray-800 mb-2">
                    {{ aspect.label }}
                    <span v-if="aspect.key === 'overallExperience'" class="text-red-500">*</span>
                  </h3>
                  
                  <!-- Rating Radio Buttons -->
                  <div class="flex gap-4 mb-3">
                    <label v-for="rating in [1,2,3,4,5]" :key="rating" class="flex items-center cursor-pointer">
                      <input 
                        :name="`rating_${aspect.key}`"
                        v-model="form.ratings[aspect.key].rating"
                        type="radio" 
                        :value="rating"
                        :required="aspect.key === 'overallExperience'"
                        class="mr-1"
                      />
                      <span class="text-sm">{{ rating }}</span>
                    </label>
                  </div>
                </div>
                
                <!-- Optional Comments -->
                <div class="flex-1">
                  <textarea 
                    v-model="form.ratings[aspect.key].comment"
                    :placeholder="`Comments ${aspect.label.toLowerCase()}...`"
                    rows="2"
                    class="w-full border border-gray-300 p-2 text-sm focus:outline-none focus:border-gray-500 transition-colors resize-none"
                  ></textarea>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Additional Feedback Section -->
        <div class="space-y-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-6 fontania">{{ $t('formulaireComs.additional_feedback') }}</h2>
          
          <!-- What did you enjoy most -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              {{ $t('formulaireComs.question1') }}
            </label>
            <textarea 
              v-model="form.enjoyedMost"
              :placeholder="$t('formulaireComs.question1')"
              rows="4"
              class="w-full border border-gray-300 p-3 focus:outline-none focus:border-gray-500 transition-colors resize-none"
            ></textarea>
          </div>

          <!-- Areas for improvement -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              {{ $t('formulaireComs.question2') }}
            </label>
            <textarea 
              v-model="form.improvements"
              :placeholder="$t('formulaireComs.question2')"
              rows="4"
              class="w-full border border-gray-300 p-3 focus:outline-none focus:border-gray-500 transition-colors resize-none"
            ></textarea>
          </div>

          <!-- How did you hear about us -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              {{ $t('formulaireComs.question3') }}
            </label>
            <textarea 
              v-model="form.howDidYouHear"
              :placeholder="$t('formulaireComs.question3')"
              rows="4"
              class="w-full border border-gray-300 p-3 focus:outline-none focus:border-gray-500 transition-colors resize-none"
            ></textarea>
          </div>

          <!-- Would you travel again -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              {{ $t('formulaireComs.question4') }}
            </label>
            <textarea 
              v-model="form.travelAgain"
              :placeholder="$t('formulaireComs.question4')"
              rows="4"
              class="w-full border border-gray-300 p-3 focus:outline-none focus:border-gray-500 transition-colors resize-none"
            ></textarea>
          </div>

          <!-- General Comments -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              {{ $t('formulaireComs.question5') }}
            </label>
            <textarea 
              v-model="form.generalComments"
              :placeholder="$t('formulaireComs.question5')"
              rows="4"
              class="w-full border border-gray-300 p-3 focus:outline-none focus:border-gray-500 transition-colors resize-none"
            ></textarea>
          </div>
        </div>

        <!-- Submit Button -->
        <div class="text-center pt-8">
          <button 
            type="submit"
            :disabled="isSubmitting"
            class="bg-gray-900 text-white py-3 px-8 font-medium rounded-full hover:bg-gray-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
          >
            {{ $t('formulaireComs.button') }}
          </button>
        </div>

        <!-- Success/Error Messages -->
        <div v-if="showSuccess" class="bg-green-500 text-white p-4 rounded-lg text-center">
          ✅ Thank you! Your feedback has been sent successfully. We truly appreciate your time and insights.
        </div>
        
        <div v-if="showError" class="bg-red-500 text-white p-4 rounded-lg text-center">
          ❌ Sorry, there was an error sending your feedback. Please try again or contact us directly at info@adorecomores.com
        </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Tab state
const activeTab = ref('reviews')

// Reviews data from PDF
const reviews = ref([
  {
    id: 1,
    name: 'Kateryna Balash',
    source: 'Verified Guest',
    rating: 5,
    text: $t('feedback.coms1')
  },
  {
    id: 2,
    name: 'David De Leon',
    source: 'Verified Guest',
    rating: 5,
    text: $t('feedback.coms2')
  },
  {
    id: 3,
    name: 'Elke Beyer',
    source: 'Verified Guest',
    rating: 5,
    text: $t('feedback.coms3')
  },
  {
    id: 4,
    name: 'Ian',
    source: 'Returning Guest',
    rating: 5,
    text: $t('feedback.coms4')
  },
  {
    id: 5,
    name: 'Patrick Phaff',
    source: 'Verified Guest',
    rating: 5,
    text: $t('feedback.coms5')
  },
  {
    id: 6,
    name: 'Kate Eshelby',
    source: 'Verified Guest',
    rating: 5,
    text: $t('feedback.coms6')
  },
  {
    id: 7,
    name: 'Alexander Hohn',
    source: 'Verified Guest',
    rating: 5,
    text: $t('feedback.coms7')
  },
  {
    id: 8,
    name: 'Koichi Takaura',
    source: 'Verified Guest',
    rating: 5,
    text: $t('feedback.coms8')
  },
  {
    id: 9,
    name: 'Virgo',
    source: 'Verified Guest',
    rating: 5,
    text: $t('feedback.coms9')
  }
])

// Avatar color function
const getAvatarColor = (id) => {
  const colors = [
    'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-red-500',
    'bg-indigo-500', 'bg-pink-500', 'bg-teal-500', 'bg-yellow-500'
  ]
  return colors[(id - 1) % colors.length]
}

// Rating aspects configuration
const ratingAspects = [
  { key: 'bookingResponse', label: $t('formulaireComs.booking')},
  { key: 'clarityOfInfo', label: $t('formulaireComs.clarity') },
  { key: 'tourItinerary', label: $t('formulaireComs.tour')},
  { key: 'duration', label: $t('formulaireComs.duration') },
  { key: 'guideKnowledge', label: $t('formulaireComs.tourGuide') },
  { key: 'helpfulness', label: $t('formulaireComs.Helpfulness') },
  { key: 'timeKeeping', label: $t('formulaireComs.time') },
  { key: 'transportComfort', label: $t('formulaireComs.transport') },
  { key: 'cleanliness', label: $t('formulaireComs.Cleanliness') },
  { key: 'safety', label: $t('formulaireComs.safety') },
  { key: 'accommodationService', label: $t('formulaireComs.accomodation') },
  { key: 'valueForMoney', label: $t('formulaireComs.money') },
  { key: 'overallExperience', label: $t('formulaireComs.overal') }
]

// Initialize ratings object
const initializeRatings = () => {
  const ratings = {}
  ratingAspects.forEach(aspect => {
    ratings[aspect.key] = {
      rating: '',
      comment: ''
    }
  })
  return ratings
}

// Form data
const form = ref({
  clientName: '',
  tourNameDate: '',
  guideName: '',
  bookingReference: '',
  ratings: initializeRatings(),
  enjoyedMost: '',
  improvements: '',
  howDidYouHear: '',
  travelAgain: '',
  generalComments: ''
})

// Form state
const isSubmitting = ref(false)
const showSuccess = ref(false)
const showError = ref(false)

// Email configuration
const RECIPIENT_EMAIL = 'info@adorecomores.com'

// Validate required fields
const validateForm = () => {
  if (!form.value.clientName.trim()) {
    alert('Please enter your name')
    return false
  }
  
  if (!form.value.tourNameDate.trim()) {
    alert('Please enter the tour name and date')
    return false
  }
  
  if (!form.value.ratings.overallExperience.rating) {
    alert('Please provide an overall experience rating')
    return false
  }
  
  return true
}

// Format ratings for email
const formatRatings = () => {
  let ratingsText = ''
  ratingAspects.forEach(aspect => {
    const rating = form.value.ratings[aspect.key]
    if (rating.rating) {
      ratingsText += `${aspect.label}: ${rating.rating}/5`
      if (rating.comment) {
        ratingsText += ` - ${rating.comment}`
      }
      ratingsText += '\n'
    }
  })
  return ratingsText
}

// Submit form function using mailto
const submitForm = async () => {
  if (!validateForm()) {
    return
  }

  isSubmitting.value = true
  showSuccess.value = false
  showError.value = false

  try {
    // Create comprehensive email body
    const emailBody = `
CUSTOMER FEEDBACK - ADORE COMORES

BASIC INFORMATION:
===================
Client Name: ${form.value.clientName}
Tour Name and Date: ${form.value.tourNameDate}
Guide Name: ${form.value.guideName || 'Not provided'}
Booking Reference: ${form.value.bookingReference || 'Not provided'}

RATINGS:
========
${formatRatings()}

ADDITIONAL FEEDBACK:
===================

What did you enjoy most about your trip?
${form.value.enjoyedMost || 'No response provided'}

In what areas can we improve our services?
${form.value.improvements || 'No response provided'}

How did you first hear about Adore Comores and why did you choose to travel with us?
${form.value.howDidYouHear || 'No response provided'}

Would you travel again with Adore Comores in the future and recommend us to other people?
${form.value.travelAgain || 'No response provided'}

General Comments:
${form.value.generalComments || 'No additional comments'}

---
Feedback submitted on: ${new Date().toLocaleString()}
Submitted via: Adore Comores Website Feedback Form
    `.trim()

    // Create mailto link
    const mailtoLink = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent('Customer Feedback - ' + form.value.clientName)}&body=${encodeURIComponent(emailBody)}`
    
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
    clientName: '',
    tourNameDate: '',
    guideName: '',
    bookingReference: '',
    ratings: initializeRatings(),
    enjoyedMost: '',
    improvements: '',
    howDidYouHear: '',
    travelAgain: '',
    generalComments: ''
  }
}

// Meta tags for SEO
useHead({
  title: 'Customer Feedback - Adore Comores',
  meta: [
    {
      name: 'description',
      content: 'Share your feedback about your experience with Adore Comores. Your insights help us improve our tours and services in the beautiful Comoros Islands.'
    }
  ]
})
</script>

<style scoped>
.fontania {
  font-family: Fontania, serif;
}

/* Enhanced focus styles */
input:focus, textarea:focus {
  box-shadow: 0 0 0 3px rgba(75, 85, 99, 0.1);
}

/* Radio button styling */
input[type="radio"] {
  width: 16px;
  height: 16px;
  accent-color: #374151;
}

/* Button hover effects */
button:hover:not(:disabled) {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* Responsive rating layout */
@media (max-width: 768px) {
  .rating-item {
    flex-direction: column;
  }
}

/* Smooth transitions */
* {
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
</style>
