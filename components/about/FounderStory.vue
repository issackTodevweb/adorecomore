<template>
    <section class="relative py-24 overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <!-- Left Side Image -->
          <div class="lg:col-span-5 relative">
            <div class="group rounded-2xl p-0.5 bg-gradient-to-r from-blue-500 to-blue-300 shadow-xl overflow-hidden transform transition-all duration-500 hover:scale-[1.02]">
              <div class="rounded-2xl overflow-hidden h-[28rem]">
                <NuxtImg 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBw3sUs5YS0RaDv-HrPGzDLCO9ff0tGQFlHjkflSUkSE78Az_V1jI9Rorv94obq3R04fc&usqp=CAU" 
                  alt="Jon Hildebrandt, Founder of Adore Comores" 
                  class="w-full h-full object-cover"
                  loading="lazy"
                  preset="card"
                  quality="80"
                  format="webp"
                />
              </div>
            </div>
            <div class="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl max-w-xs">
              <p class="text-lg font-semibold text-blue-800 italic">
                "To be a blessing to the country and to everyone we encounter."
              </p>
              <div class="mt-4 flex space-x-2">
                <div class="w-2 h-2 rounded-full bg-blue-400"></div>
                <div class="w-2 h-2 rounded-full bg-blue-500"></div>
                <div class="w-2 h-2 rounded-full bg-blue-600"></div>
              </div>
            </div>
          </div>
          
          <!-- Right Side Content -->
          <div class="lg:col-span-7">
            <span class="py-1 px-4 rounded-full bg-blue-500/10 text-blue-600 text-xs font-medium tracking-widest uppercase inline-block mb-4 backdrop-blur-sm border border-blue-400/20">An Inspiring Personal Story</span>
            <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-8">The Journey Behind Adore Comores</h2>
            
            <div class="space-y-6 text-gray-600">
              <p class="text-lg">
                Adore Comores was founded in 2020 by Jon Hildebrandt: an American, born in Kenya, who has lived most of his life in East Africa. He came to Comoros in 2014 to work as a pilot, living on the island of Anjouan. In 2016 he moved to Mohéli, where he managed Mohéli Laka Lodge for 4 years, helping to improve the visibility of Comoros and the customer experience at the Lodge.
              </p>
              
              <p class="text-lg">
                Passionate to make a difference, in 2020 Jon moved to Grande Comore to establish Adore Comores - a company with a heartfelt mission: to be a blessing to the people of Comoros and to her visitors by building a thriving and sustainable ecotourism offering.
              </p>
              
              <p class="text-lg">
                Driven by purpose, he moved to Grande Comore to establish Adore Comores—a company with a heartful mission: To be a blessing to the country and to everyone we encounter.
              </p>
              
              <p class="text-lg">
                "Jon brought together a team of passionate and talented locals, along with experienced international professionals, who share his love for the islands and his commitment to making them shine, while preserving what makes them so special. Together, WE ADORE COMORES!"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </template>
  