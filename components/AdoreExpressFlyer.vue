<template>
  <div class="adore-express-flyer">
    <!-- Page 1 - Presentation -->
    <section class="flyer-page page-1 relative overflow-hidden min-h-screen">
      <!-- Two background images -->
      <div class="absolute inset-0">
        <!-- First background image -->
        <div class="absolute inset-0 h-1/2">
          <NuxtImg 
            src="https://res.cloudinary.com/duu1gc5sf/image/upload/v1754781342/1_mbjyyw.png" 
            alt="Ocean background" 
            class="w-full h-full object-cover"
            loading="eager"
          />
        </div>
        <!-- Second background image -->
        <div class="absolute bottom-0 h-1/2 w-full">
          <NuxtImg 
            src="https://res.cloudinary.com/duu1gc5sf/image/upload/v1754781342/1_mbjyyw.png" 
            alt="Boat background" 
            class="w-full h-full object-cover"
            loading="eager"
          />
        </div>
      </div>
      
      <!-- Content overlay -->
      <div class="relative z-10 h-full min-h-screen flex flex-col">
        <!-- Header with logo -->
        <div class="flex justify-center md:justify-end p-4 md:p-6">
          <div class="bg-white/90 backdrop-blur-sm rounded-lg p-3 md:p-4 max-w-sm md:max-w-md">
            <div class="flex items-center justify-center mb-2">
              <img src="https://res.cloudinary.com/dflnckrc2/image/upload/v1769583323/WhatsApp_Image_2026-01-27_at_22.08.03_cmimzv.jpg" alt="Adore Comores Logo" class="h-24 md:h-28 w-auto" loading="eager" />
            </div>
          </div>
        </div>
        
        <!-- Main content area with space for background images -->
        <div class="flex-1"></div>
        
        <!-- Translucent whitish section with text in bottom right -->
        <div class="flex justify-center md:justify-end p-4 md:p-6 mb-0">
          <div class="bg-white/80 backdrop-blur-sm rounded-lg p-6 md:p-8 max-w-sm md:max-w-lg">
            <h1 class="text-2xl md:text-3xl font-bold text-black mb-4 md:mb-6 text-center md:text-left">{{ $t('adore_express.presentation') }}</h1>
            <p class="text-sm md:text-base text-gray-800 leading-relaxed text-center md:text-left">
             {{ $t('adore_express.details_presentation') }}
            </p>
          </div>
        </div>
        
        <!-- Section with phone numbers and "AT YOUR DISPOSAL" - dark background -->
        <div class="bg-gray-800/90 backdrop-blur-sm p-4 md:p-6">
          <div class="max-w-7xl mx-auto">
            <div class="flex flex-col lg:flex-row justify-between items-center gap-4 md:gap-6 lg:gap-8 mb-6 md:mb-8">
              <div class="text-white text-center lg:text-left">
                <h3 class="font-bold text-base md:text-lg mb-2">{{ $t('adore_express.information') }}:</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-2 md:gap-4 text-xs md:text-sm">
                  <div>Gde Comore: +269 320 72 13</div>
                  <div>Mohéli: +269 320 72 18</div>
                  <div>Anjouan: +269 320 72 19</div>
                  <div>Direction: +269 320 72 23</div>
                </div>
                
              </div>
              
              <div class="text-center text-white">
                <div class="mb-2">
                  <svg class="w-8 h-8 md:w-12 md:h-12 mx-auto text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L3 9V22H9V16H15V22H21V9L12 2Z"/>
                  </svg>
                </div>
                <p class="text-base md:text-lg font-bold italic">{{ $t('adore_express.disposal') }}</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Bottom section with white background -->
        <div class="bg-white p-4 md:p-6">
          <div class="max-w-7xl mx-auto">
            
            <!-- Three cards with background images -->
            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 mb-8">
              <!-- Our Team Card -->
              <div class="relative overflow-hidden rounded-lg h-64 md:h-72 lg:h-80">
                <div class="absolute inset-0">
                  <NuxtImg 
                    src="https://res.cloudinary.com/dflnckrc2/image/upload/v1768892510/IMG_2036_tm1pjp.jpg" 
                    alt="Team background" 
                    class="w-full h-full object-cover"
                  />
                </div>
                <div class="relative z-10 p-4 pb-0 h-full flex flex-col">
                  <div class="flex-1"></div>
                  <div class="bg-white rounded-t-lg p-3 md:p-4 pb-0 text-center h-full max-h-48 md:max-h-56 lg:max-h-72">
                    
                    <h3 class="text-xl font-black text-gray-800 mb-2">{{ $t('adore_express.Teams') }}</h3>
                    <p class="text-gray-700 text-lg font-medium">
                      {{ $t('adore_express.coms1') }}
                    </p>
                  </div>
                </div>
              </div>
              
              <!-- Our Boat Card -->
              <div class="relative overflow-hidden rounded-lg h-64 md:h-72 lg:h-80">
                <div class="absolute inset-0">
                  <NuxtImg 
                    src="https://res.cloudinary.com/dflnckrc2/image/upload/v1768892517/IMG_2256_mbq6uh.jpg" 
                    alt="Boat background" 
                    class="w-full h-full object-cover"
                  />
                </div>
                <div class="relative z-10 p-4 pb-0 h-full flex flex-col">
                  <div class="flex-1"></div>
                  <div class="bg-white rounded-t-lg p-3 md:p-4 pb-0 text-center h-full max-h-48 md:max-h-56 lg:max-h-72">
                    
                    <h3 class="text-xl font-black text-gray-800 mb-2">{{ $t('adore_express.boat') }}</h3>
                    <p class="text-gray-700 text-lg font-medium">
                      {{ $t('adore_express.coms2') }}
                    </p>
                  </div>
                </div>
              </div>
              
              <!-- Postal Service Card -->
              <div class="relative overflow-hidden rounded-lg h-64 md:h-72 lg:h-80">
                <div class="absolute inset-0">
                  <NuxtImg 
                    src="https://res.cloudinary.com/duu1gc5sf/image/upload/v1754781342/1_mbjyyw.png" 
                    alt="Postal service background" 
                    class="w-full h-full object-cover"
                  />
                </div>
                <div class="relative z-10 p-4 pb-0 h-full flex flex-col">
                  <div class="flex-1"></div>
                  <div class="bg-white rounded-t-lg p-3 md:p-4 pb-0 text-center h-full max-h-48 md:max-h-56 lg:max-h-72">
                    
                    <h3 class="text-xl font-black text-gray-800 mb-2">{{ $t('adore_express.postal_service') }}</h3>
                    <p class="text-gray-700 text-lg font-medium">
                      {{ $t('adore_express.coms3') }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Location and email at bottom -->
            <div class="text-center text-gray-800 bg-white border-t border-gray-300 pt-4">
              <div class="flex flex-col md:flex-row items-center justify-center gap-2 mb-2">
                <svg class="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 9V22H5V11L12 6L19 11V22H22V9L12 2Z"/>
                </svg>
                <span class="font-semibold text-xs md:text-sm">Moroni-Mtsangani, Moheli-Fomboni, Anjouan-Mutsamudu</span>
              </div>
              <div class="flex items-center justify-center gap-2">
                <svg class="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22S19 14.25 19 9C19 5.13 15.87 2 12 2Z"/>
                </svg>
                <span class="text-xs md:text-sm">info.express@adorecomores.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Page 2 - Rates and Schedule -->
    <section class="flyer-page page-2 relative overflow-hidden min-h-screen">
      <!-- Background image -->
      <div class="absolute inset-0">
        <NuxtImg 
          src="https://res.cloudinary.com/duu1gc5sf/image/upload/v1754781340/5_idnyc0.png" 
          alt="Background" 
          class="w-full h-full object-cover"
          loading="eager"
        />
      </div>
      
      <div class="relative z-10 p-4 md:p-6">
        <div class="max-w-6xl mx-auto">
          <!-- Rates Section -->
          <div class="mb-8 md:mb-12 flex justify-center">
            <div class="bg-gray-800/40 backdrop-blur-sm rounded-t-3xl p-4 md:p-6 max-w-4xl w-full">
              <h2 class="text-2xl md:text-3xl lg:text-4xl font-bold text-white text-center mb-4 md:mb-6">{{ $t('adore_express.comoriens') }}</h2>
              
              <!-- Comorian Rates -->
              <div class="rounded-lg p-4 mb-4">
                <!-- Header block with white background -->
                <div class="bg-white rounded-lg p-3 mb-4">
                  <div class="grid grid-cols-3 gap-2 md:gap-4">
                    <div class="font-bold text-gray-800 text-center text-xs md:text-sm">GCO ⇄ MWA  ;  ANJ ⇄ MWA</div>
                    <div class="font-bold text-gray-800 text-center text-xs md:text-sm">{{ $t('adore_express.oneWay') }}</div>
                    <div class="font-bold text-gray-800 text-center text-xs md:text-sm">{{ $t('adore_express.roundTrip') }}</div>
                  </div>
                </div>
                
                <div class="rounded-lg p-3 mb-2">
                  <div class="grid grid-cols-3 gap-2 md:gap-4 items-center">
                    <div class="flex flex-col md:flex-row items-center gap-1 md:gap-2">
                      <div class="w-2 h-2 bg-white rounded-full"></div>
                      <div class="text-center md:text-left">
                        <span class="font-bold text-white text-xs md:text-sm block">Adult</span>
                        <span class="text-xs font-bold text-white">(+ 12 years)</span>
                      </div>
                    </div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">25,000 KMF/ 50€</div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">45,000 KMF/ 90€</div>
                  </div>
                </div>
                
                <div class="rounded-lg p-3">
                  <div class="grid grid-cols-3 gap-2 md:gap-4 items-center">
                    <div class="flex flex-col md:flex-row items-center gap-1 md:gap-2">
                      <div class="w-2 h-2 bg-white rounded-full"></div>
                      <div class="text-center md:text-left">
                        <span class="font-bold text-white text-xs md:text-sm block">{{ $t('adore_express.child') }}</span>
                        <span class="text-xs font-bold text-white">(2-11 years)</span>
                      </div>
                    </div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">15,000 KMF/ 30€</div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">25,000 KMF/ 50€</div>
                  </div>
                </div>
              </div>
              
              <!-- Foreigners Rates -->
              <div class="rounded-lg p-4 mb-4">
                <!-- Header block with white background -->
                <div class="bg-white rounded-lg p-3 mb-4">
                  <div class="grid grid-cols-3 gap-2 md:gap-4">
                    <div class="font-bold text-gray-800 text-center text-xs md:text-sm">GCO ⇄ ANJ</div>
                    <div class="font-bold text-gray-800 text-center text-xs md:text-sm">{{ $t('adore_express.oneWay') }}</div>
                    <div class="font-bold text-gray-800 text-center text-xs md:text-sm">{{ $t('adore_express.roundTrip') }} TRIP</div>
                  </div>
                </div>
                
                <div class="rounded-lg p-3 mb-2">
                  <div class="grid grid-cols-3 gap-2 md:gap-4 items-center">
                    <div class="flex flex-col md:flex-row items-center gap-1 md:gap-2">
                      <div class="w-2 h-2 bg-white rounded-full"></div>
                      <div class="text-center md:text-left">
                        <span class="font-bold text-white text-xs md:text-sm block">Adult</span>
                        <span class="text-xs font-bold text-white">(+ 12 years)</span>
                      </div>
                    </div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">35,000 KMF/ 70€</div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">65,000 KMF/ 130€</div>
                  </div>
                </div>
                
                <div class="rounded-lg p-3">
                  <div class="grid grid-cols-3 gap-2 md:gap-4 items-center">
                    <div class="flex flex-col md:flex-row items-center gap-1 md:gap-2">
                      <div class="w-2 h-2 bg-white rounded-full"></div>
                      <div class="text-center md:text-left">
                        <span class="font-bold text-white text-xs md:text-sm block">{{ $t('adore_express.child') }}</span>
                        <span class="text-xs font-bold text-white">(2-11 years)</span>
                      </div>
                    </div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">25,000 KMF/ 50€</div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">45,000 KMF/ 90€</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Rates Section -->
          <div class="mb-8 md:mb-12 flex justify-center">
            <div class="bg-gray-800/40 backdrop-blur-sm rounded-t-3xl p-4 md:p-6 max-w-4xl w-full">
              <h2 class="text-2xl md:text-3xl lg:text-4xl font-bold text-white text-center mb-4 md:mb-6">{{ $t('adore_express.etrangers') }}</h2>
              
              <!-- Comorian Rates -->
              <div class="rounded-lg p-4 mb-4">
                <!-- Header block with white background -->
                <div class="bg-white rounded-lg p-3 mb-4">
                  <div class="grid grid-cols-3 gap-2 md:gap-4">
                    <div class="font-bold text-gray-800 text-center text-xs md:text-sm">GCO ⇄ MWA   ;  ANJ ⇄ MWA</div>
                    <div class="font-bold text-gray-800 text-center text-xs md:text-sm">{{ $t('adore_express.oneWay') }}</div>
                    <div class="font-bold text-gray-800 text-center text-xs md:text-sm">{{ $t('adore_express.roundTrip') }}</div>
                  </div>
                </div>
                
                <div class="rounded-lg p-3 mb-2">
                  <div class="grid grid-cols-3 gap-2 md:gap-4 items-center">
                    <div class="flex flex-col md:flex-row items-center gap-1 md:gap-2">
                      <div class="w-2 h-2 bg-white rounded-full"></div>
                      <div class="text-center md:text-left">
                        <span class="font-bold text-white text-xs md:text-sm block">Adult</span>
                        <span class="text-xs font-bold text-white">(+ 12 years)</span>
                      </div>
                    </div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">35,000 KMF/ 70€</div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">65,000 KMF/ 130€</div>
                  </div>
                </div>
                
                <div class="rounded-lg p-3">
                  <div class="grid grid-cols-3 gap-2 md:gap-4 items-center">
                    <div class="flex flex-col md:flex-row items-center gap-1 md:gap-2">
                      <div class="w-2 h-2 bg-white rounded-full"></div>
                      <div class="text-center md:text-left">
                        <span class="font-bold text-white text-xs md:text-sm block">{{ $t('adore_express.child') }}</span>
                        <span class="text-xs font-bold text-white">(2-11 years)</span>
                      </div>
                    </div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">25,000 KMF/ 50€</div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">45,000 KMF/ 90€</div>
                  </div>
                </div>
              </div>
              
              <!-- Foreigners Rates -->
              <div class="rounded-lg p-4 mb-4">
                <!-- Header block with white background -->
                <div class="bg-white rounded-lg p-3 mb-4">
                  <div class="grid grid-cols-3 gap-2 md:gap-4">
                    <div class="font-bold text-gray-800 text-center text-xs md:text-sm">GCO ⇄ ANJ</div>
                    <div class="font-bold text-gray-800 text-center text-xs md:text-sm">{{ $t('adore_express.oneWay') }}</div>
                    <div class="font-bold text-gray-800 text-center text-xs md:text-sm">{{ $t('adore_express.roundTrip') }}</div>
                  </div>
                </div>
                
                <div class="rounded-lg p-3 mb-2">
                  <div class="grid grid-cols-3 gap-2 md:gap-4 items-center">
                    <div class="flex flex-col md:flex-row items-center gap-1 md:gap-2">
                      <div class="w-2 h-2 bg-white rounded-full"></div>
                      <div class="text-center md:text-left">
                        <span class="font-bold text-white text-xs md:text-sm block">Adult</span>
                        <span class="text-xs font-bold text-white">(+ 12 years)</span>
                      </div>
                    </div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">45,000 KMF/ 90€</div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">85,000 KMF/ 170€</div>
                  </div>
                </div>
                
                <div class="rounded-lg p-3">
                  <div class="grid grid-cols-3 gap-2 md:gap-4 items-center">
                    <div class="flex flex-col md:flex-row items-center gap-1 md:gap-2">
                      <div class="w-2 h-2 bg-white rounded-full"></div>
                      <div class="text-center md:text-left">
                        <span class="font-bold text-white text-xs md:text-sm block">{{ $t('adore_express.child') }}</span>
                        <span class="text-xs font-bold text-white">(2-11 years)</span>
                      </div>
                    </div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">30,000 KMF/ 60€</div>
                    <div class="text-center font-bold text-white text-xs md:text-sm">55,000 KMF/ 110€</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

    
          
          
          <!-- Baggage Information Between Rates and Schedule -->
          <div class="mb-6 md:mb-8 flex justify-center">
            <div class="bg-white rounded-lg p-3 md:p-4 text-center max-w-4xl w-full">
              <p class="text-gray-800 text-sm md:text-base">
                <strong>{{ $t('adore_express.age') }}</strong> {{ $t('adore_express.infoAge') }}
              </p>
            </div>
          </div>
          
          <!-- Schedule Section -->
          <div class="mb-8 md:mb-12">
            <div class="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-4 md:p-6 lg:p-8">
              
              <!-- Monday/Tuesday/Saturday Schedule -->
              <div class="mb-8">
                <div class="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-4">
                  <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center">{{ $t('adore_express.shedule') }}</h2>
                </div>
                
                <div class="w-full overflow-x-auto rounded-lg border-2 border-black">
                  <table class="w-full min-w-[500px] table-fixed">
                    <thead>
                      <tr class="bg-white font-bold text-gray-800">
                        <th class="p-2 md:p-3 border-r-2 border-black text-center text-xs md:text-sm w-1/5">{{ $t('adore_express.line') }}</th>
                        <th class="p-2 md:p-3 border-r-2 border-black text-center text-xs md:text-sm w-1/5">{{ $t('adore_express.lundi') }}</th>
                        <th class="p-2 md:p-3 border-r-2 border-black text-center text-xs md:text-sm w-1/5">{{ $t('adore_express.mardi') }}</th>
                        <th class="p-2 md:p-3 border-r-2 border-black text-center text-xs md:text-sm w-1/5">{{ $t('adore_express.mercredi') }}</th>
                        <th class="p-2 md:p-3 border-r-2 border-black text-center text-xs md:text-sm w-1/5">{{ $t('adore_express.jeudi') }}</th>
                        <th class="p-2 md:p-3 border-r-2 border-black text-center text-xs md:text-sm w-1/5">{{ $t('adore_express.vendredi') }}</th>
                        <th class="p-2 md:p-3 border-r-2 border-black text-center text-xs md:text-sm w-1/5">{{ $t('adore_express.samedi') }}</th>
                        <th class="p-2 md:p-3 border-r-2 border-black text-center text-xs md:text-sm w-1/5">{{ $t('adore_express.dimanche') }}</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y-2 divide-black">
                      <tr class="text-white">
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">MWA-GCO</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">07:30</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">12:30</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">07:30</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">12:30</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">07:30</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">12:30</td>

                      </tr>
                      
                      <tr class="text-white">
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">GCO-MWA</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">10:00</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">15:00</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">10:00</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">15:00</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">10:00</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">15:00</td>
                      </tr>
                      
                      <tr class="text-white">
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">MWA-ANJ</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">12:30</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">12:30</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        
                      </tr>
                      
                      <tr class="text-white">
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">ANJ-MWA</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">08:30</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">08:30</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                      </tr>

                      <tr class="text-white">
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">ANJ-GCO</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">08:30</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">08:30</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                      </tr>

                      <tr class="text-white">
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">GCO-ANJ</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">10:00</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">10:00</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                        <td class="p-2 md:p-3 border-r-2 border-black text-center font-bold text-xs md:text-sm">_</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <!-- Wednesday - Day Off -->
              <div class="bg-white text-red-500 rounded-lg max-w-full md:max-w-1/2 lg:max-w-1/3 mx-auto p-4 md:p-6 text-center">
                <h3 class="text-lg md:text-xl lg:text-2xl font-bold">{{ $t('adore_express.day_off') }}</h3>
              </div>
            </div>
          </div>
          
        
          
          <!-- Contact Footer -->
          <div class="mt-8 md:mt-12 text-center text-white">
            <div class="flex flex-col md:flex-row items-center justify-center gap-2 mb-2">
              <svg class="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 9V22H5V11L12 6L19 11V22H22V9L12 2Z"/>
              </svg>
              <span class="font-semibold text-xs md:text-sm">Moroni-Mtsangani, Moheli-Fomboni, Anjouan-Mutsamudu</span>
            </div>
            <div class="flex items-center justify-center gap-2">
              <svg class="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22S19 14.25 19 9C19 5.13 15.87 2 12 2Z"/>
              </svg>
              <span class="text-xs md:text-sm">info.express@adorecomores.com</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// No additional script needed for this component
</script>

<style scoped>
.flyer-page {
  min-height: 100vh;
  width: 100%;
}

.page-1 {
  background: linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%);
}

@media print {
  .flyer-page {
    page-break-after: always;
  }
}

/* Enhanced responsive table styles */
@media (max-width: 640px) {
  /* Make tables even more compact on small screens */
  .table-fixed {
    min-width: 450px;
  }
  
  /* Reduce padding on very small screens */
  .table-fixed th,
  .table-fixed td {
    padding: 0.5rem;
    font-size: 0.75rem;
  }
}

@media (max-width: 480px) {
  /* For very small screens */
  .table-fixed {
    min-width: 400px;
  }
  
  .table-fixed th,
  .table-fixed td {
    padding: 0.375rem;
    font-size: 0.6875rem;
    line-height: 1.2;
  }
}

/* Ensure horizontal scrolling is smooth */
.overflow-x-auto {
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
}

.overflow-x-auto::-webkit-scrollbar {
  height: 6px;
}

.overflow-x-auto::-webkit-scrollbar-track {
  background: transparent;
}

.overflow-x-auto::-webkit-scrollbar-thumb {
  background-color: rgba(255, 255, 255, 0.3);
  border-radius: 3px;
}

.overflow-x-auto::-webkit-scrollbar-thumb:hover {
  background-color: rgba(255, 255, 255, 0.5);
}
</style>