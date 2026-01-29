import fs from 'fs'

// Images for each tour (in order)
const tourImages = [
  // Legends of the North
  [
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304843/Grande-Comore_44__compressed_grfnjb.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304871/IMG_0557_compressed_t6rmoh.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304876/IMG_0571_compressed_j92mu2.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304868/IMG_0532_compressed_kivfy8.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304865/IMG_0494_compressed_mvc8ug.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304863/IMG_0424_compressed_f4ljou.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304857/IMG_0411_compressed_s68m6t.webp"
  ],
  // Southern Cross - Already has images
  [
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305508/IMG_1140_compressed_lif8vq.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305509/IMG_1082_compressed_a3n4ry.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305509/IMG_1150_compressed_ikdhh2.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305512/IMG_1146_compressed_y1kvyk.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305512/IMG_1162_compressed_r8hrv4.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305516/IMG_1183_compressed_awfbop.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305522/IMG_1199_compressed_x0jaj2.webp"
  ],
  // Flavors of the Comoros
  [
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305008/Moheli_Laka-Mangroves_sunset-sony-TravelStyle_2_compressed_voqmpn.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305004/Moheli_51__compressed_zfc7wh.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305002/Moheli_47__compressed_ybgnlk.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304991/Moheli_7__compressed_fftfcy.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304983/Moheli_1__compressed_i6kpe8.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304985/Moheli_4__compressed_wnldqv.webp"
  ],
  // Sultans' Capitals
  [
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751303904/Anjouan_ongoni-waterfall-sony-TravelStyle_1_compressed_uiavki.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751303903/DJI_0183_websize_1__compressed_ud5sb4.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751303901/DJI_0108_websize_compressed_lvclcr.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751303901/DJI_0098_websize_compressed_aon68x.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751303900/DJI_0095_websize_1__compressed_kxpo8c.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751303898/Anjouan_Mutsamudu-Medina_Stairs_landscape_citadel_city-Sony-TravelStyle_28_compressed_s4njib.webp",
    "https://res.cloudinary.com/duu1gc5sf/image/upload/v1751303899/Anjouan-OngoniRuins-Drone-TravelStyle_1_compressed_lbhd4a.webp"
  ],
  // Sultans and Colonists
  [
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305320/IMG_0929_compressed_q5hbrc.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305318/IMG_0928_compressed_cijroq.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305311/IMG_0896_compressed_rlshen.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305310/IMG_0892_compressed_skavox.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305300/IMG_0862_compressed_jsjj0u.webp'
  ],
  // Essential Iconi
  [
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304346/Ngazidja-Koimbe_SaltLake_Mangroves-Drone-TravelStyle_1_compressed_w1oo0a.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304341/Ngazidja_Koimbe-Palace_Ruins-TravelStyle_compressed_edhhqb.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304339/IMG_1155_compressed_hqsh4d.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304337/IMG_1105_compressed_lugnbu.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304319/4B0A6774_websize_compressed_xz6q4v.webp'
  ],
  // Soul of Moroni
  [
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304330/IMG_1097_compressed_omj0mq.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304336/IMG_1125_compressed_tkyqdp.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304337/IMG_1105_compressed_lugnbu.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304318/4B0A6696_websize_compressed_lfw4p3.webp'
  ],
  // Dolphin Watching & Snorkeling
  [
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304056/Ngazidja_water-dolphins_14_compressed_omdtb5.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304054/Ngazidja_water-dolphins_12_compressed_essehi.webp'
  ],
  // Expedition Karthala; Sport
  [
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304621/20210825_070745_compressed_qayrqk.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304622/Grande-Comore_1__compressed_fvpw8m.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304623/Grande-Comore_3__compressed_fc9xrf.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304625/Grande-Comore_14__compressed_uhcuev.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304629/Grande-Comore_15__compressed_ipxtlp.webp'
  ],
  // Expedition Karthala; Express
  [
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304630/Grande-Comore_18__compressed_n8azz5.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304633/Grande-Comore_22__compressed_vpm3tu.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304639/Ngazidja_Karthala-Camping_Cooking_Tent_Landscape_Night-TravelStyle_4_compressed_bxlgdv.webp'
  ],
  // Expedition Karthala; Iron Man
  [
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304639/Ngazidja_Karthala-Camping_Cooking_Tent_Landscape_Night-TravelStyle_12_compressed_pbcbvi.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304641/Ngazidja_Karthala-Camping_Cooking_Tent_Landscape_Night-TravelStyle_16_compressed_ie0ary.webp'
  ],
  // Expedition Karthala; Discovery
  [
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304641/Ngazidja_Karthala-Camping_Cooking_Tent_Landscape_Night-TravelStyle_16_compressed_ie0ary.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304165/IMG_0500_compressed_spg9fd.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304171/IMG_0670_compressed_aniido.webp'
  ],
  // Expedition Karthala; Exploration
  [
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304992/Moheli_10__compressed_splqml.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304991/Moheli_7__compressed_fftfcy.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751305002/Moheli_47__compressed_ybgnlk.webp'
  ],
  // Expedition Karthala; Grand Tour
  [
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304878/IMG_0580_compressed_oj7gfe.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304871/IMG_0557_compressed_t6rmoh.webp',
    'https://res.cloudinary.com/duu1gc5sf/image/upload/v1751304886/Ngazidja_Mitsamiouli-Maloudja_bungalows_palm_bats_beach-sony-TravelStyle_1_compressed_tz3fgf.webp'
  ]
]

// Read English JSON
const enData = JSON.parse(fs.readFileSync('./i18n/locales/en.json', 'utf8'))

// Add images to tours
enData.excursions.tours.forEach((tour, index) => {
  if (index < tourImages.length) {
    tour.images = tourImages[index]
  }
})

// Write back to file
fs.writeFileSync('./i18n/locales/en.json', JSON.stringify(enData, null, 2))

// Read French JSON
const frData = JSON.parse(fs.readFileSync('./i18n/locales/fr.json', 'utf8'))

// Add images to tours (same images for both languages)
frData.excursions.tours.forEach((tour, index) => {
  if (index < tourImages.length) {
    tour.images = tourImages[index]
  }
})

// Write back to file
fs.writeFileSync('./i18n/locales/fr.json', JSON.stringify(frData, null, 2))

console.log('Images added to all tours in both languages!')