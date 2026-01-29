<!-- pages/testimonials.vue -->
<template>
    <div>
      <UContainer>
        <UBreadcrumb
          :items="[
            { label: 'Home', to: '/' },
            { label: 'Testimonials', to: '/testimonials' }
          ]"
          class="my-4"
        />
        
        <UDivider />
        
        <TestimonialsSection />
        
        <USpacer size="xl" />
        
        <!-- Additional testimonial display in grid format -->
        <UHeading>More Traveler Stories</UHeading>
        
        <USpacer />
        
        <USelect
          v-model="selectedDestination"
          :options="destinationOptions"
          placeholder="Filter by destination"
          class="max-w-xs"
        />
        
        <USpacer />
        
        <UGrid :cols="[1, 2, 3]">
          <TestimonialCard
            v-for="testimonial in filteredTestimonials"
            :key="testimonial.id"
            :name="testimonial.name"
            :location="testimonial.location"
            :rating="testimonial.rating"
            :text="testimonial.text"
            :image="testimonial.image"
            :destination="testimonial.destination"
          />
        </UGrid>
        
        <USpacer size="xl" />
        
        <!-- Leave a testimonial section -->
        <UCard>
          <template #header>
            <UHeading level="3">Share Your Experience</UHeading>
          </template>
          
          <UForm :state="formState" @submit="onSubmit">
            <UFormGroup label="Your Name" name="name">
              <UInput v-model="formState.name" placeholder="Enter your name" />
            </UFormGroup>
            
            <UFormGroup label="Your Email" name="email">
              <UInput v-model="formState.email" type="email" placeholder="Enter your email" />
            </UFormGroup>
            
            <UFormGroup label="Destination" name="destination">
              <USelect
                v-model="formState.destination"
                :options="destinationOptions"
                placeholder="Select your destination"
              />
            </UFormGroup>
            
            <UFormGroup label="Rating" name="rating">
              <URating v-model="formState.rating" />
            </UFormGroup>
            
            <UFormGroup label="Your Experience" name="text">
              <UTextarea
                v-model="formState.text"
                placeholder="Share your travel experience with us"
                :rows="5"
              />
            </UFormGroup>
            
            <UButton
              type="submit"
              color="primary"
              label="Submit Your Testimonial"
              block
            />
          </UForm>
        </UCard>
      </UContainer>
    </div>
  </template>
  
  <script setup>
  import { ref, computed } from 'vue'
  
  // Form state
  const formState = ref({
    name: '',
    email: '',
    destination: '',
    rating: 5,
    text: ''
  })
  
  // Sample testimonials data (in a real app, this would come from an API)
  const allTestimonials = ref([
    {
      id: 1,
      name: 'Sarah Johnson',
      location: 'New York, USA',
      rating: 5,
      text: 'Our family trip to the Comoros Islands exceeded all expectations. The personalized itinerary perfectly balanced adventure and relaxation. Our guide was knowledgeable and friendly, making us feel at home in this paradise.',
      image: '/api/placeholder/100/100',
      destination: 'Comoros Islands'
    },
    {
      id: 2,
      name: 'David Chen',
      location: 'Toronto, Canada',
      rating: 5,
      text: 'From swimming with sea turtles to exploring local villages, every day was a new adventure. The accommodations were fantastic and the local cuisine was amazing. Will definitely book with them again!',
      image: '/api/placeholder/100/100',
      destination: 'Mohéli Marine Park'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      location: 'Madrid, Spain',
      rating: 4,
      text: 'The hiking tour to Mount Karthala was the highlight of our trip. Despite some weather challenges, our guide ensured we had an unforgettable experience. The views from the top were absolutely breathtaking.',
      image: '/api/placeholder/100/100',
      destination: 'Grande Comore'
    },
    // Add more testimonials here
  ])
  
  // Destination filter options
  const destinations = [
    'All Destinations',
    'Comoros Islands',
    'Grande Comore',
    'Mohéli Marine Park',
    'Anjouan Island',
    'Island Hopping Tour',
    'Beach Retreat Package'
  ]
  
  const destinationOptions = destinations.map(destination => ({
    label: destination,
    value: destination === 'All Destinations' ? '' : destination
  }))
  
  const selectedDestination = ref('')
  
  // Filter testimonials based on selected destination
  const filteredTestimonials = computed(() => {
    if (!selectedDestination.value) {
      return allTestimonials.value
    }
    
    return allTestimonials.value.filter(
      testimonial => testimonial.destination === selectedDestination.value
    )
  })
  
  // Form submission
  const onSubmit = () => {
    // In a real app, you would send this to your backend
    console.log('Testimonial submitted:', formState.value)
    
    // Show success message
    useToast().add({
      title: 'Thank you!',
      description: 'Your testimonial has been submitted for review.',
      color: 'green'
    })
    
    // Reset form
    formState.value = {
      name: '',
      email: '',
      destination: '',
      rating: 5,
      text: ''
    }
  }
  </script>