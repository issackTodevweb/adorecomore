# Internationalization (i18n) Guide for Adore Comores

This guide will help you make any component or page bilingual (English/French) on the website.

## 🚀 Quick Setup (Already Done)

The i18n system is already configured with:
- ✅ `@nuxtjs/i18n` module installed
- ✅ English (`en.json`) and French (`fr.json`) language files
- ✅ Language switcher component created
- ✅ Default language set to English

## 📁 File Structure

```
├── locales/
│   ├── en.json          # English translations
│   ├── fr.json          # French translations
├── components/
│   ├── LanguageSwitcher.vue  # Language switcher component
```

## 🔧 How to Make ANY Component Bilingual

### Step 1: Add Translations to Language Files

For each component you want to translate, add a section to both language files:

**`locales/en.json`:**
```json
{
  "common": {
    "language": "Language",
    "english": "English",
    "french": "Français"
  },
  "componentName": {
    "title": "Your English Title",
    "subtitle": "Your English Subtitle",
    "description": "Your English description text...",
    "buttonText": "Click Here"
  }
}
```

**`locales/fr.json`:**
```json
{
  "common": {
    "language": "Langue",
    "english": "English",
    "french": "Français"
  },
  "componentName": {
    "title": "Votre Titre Français",
    "subtitle": "Votre Sous-titre Français", 
    "description": "Votre texte de description en français...",
    "buttonText": "Cliquez Ici"
  }
}
```

### Step 2: Replace Text in Your Vue Component

**BEFORE (English only):**
```vue
<template>
  <div>
    <h1>Your English Title</h1>
    <h2>Your English Subtitle</h2>
    <p>Your English description text...</p>
    <button>Click Here</button>
  </div>
</template>
```

**AFTER (Bilingual):**
```vue
<template>
  <div>
    <h1>{{ $t('componentName.title') }}</h1>
    <h2>{{ $t('componentName.subtitle') }}</h2>
    <p>{{ $t('componentName.description') }}</p>
    <button>{{ $t('componentName.buttonText') }}</button>
  </div>
</template>
```

## 📝 Translation Key Naming Convention

Use descriptive, hierarchical key names:

```json
{
  "navigation": {
    "home": "Home",
    "about": "About",
    "services": "Services",
    "contact": "Contact"
  },
  "homepage": {
    "hero": {
      "title": "Welcome to Adore Comores",
      "subtitle": "Discover Paradise",
      "ctaButton": "Explore Now"
    },
    "features": {
      "title": "Our Features",
      "feature1": "Expert Guides",
      "feature2": "Local Experience"
    }
  },
  "aboutPage": {
    "mission": "Our Mission",
    "vision": "Our Vision",
    "team": "Our Team"
  }
}
```

## 🌐 Adding the Language Switcher

### Option 1: Add to Navbar/Header Component

```vue
<template>
  <nav>
    <!-- Your existing navbar content -->
    <div class="flex items-center gap-4">
      <!-- Other nav items -->
      <LanguageSwitcher />
    </div>
  </nav>
</template>
```

### Option 2: Add to Any Component

```vue
<template>
  <div>
    <!-- Your component content -->
    <LanguageSwitcher />
  </div>
</template>
```

## 📚 Common Translation Examples

### Navigation Menu
```json
// en.json
"navigation": {
  "home": "Home",
  "about": "About Us", 
  "services": "Services",
  "excursions": "Excursions",
  "contact": "Contact",
  "booking": "Book Now"
}

// fr.json
"navigation": {
  "home": "Accueil",
  "about": "À Propos",
  "services": "Services", 
  "excursions": "Excursions",
  "contact": "Contact",
  "booking": "Réserver"
}
```

### Call-to-Action Buttons
```json
// en.json
"buttons": {
  "learnMore": "Learn More",
  "bookNow": "Book Now",
  "contact": "Contact Us",
  "viewAll": "View All",
  "readMore": "Read More"
}

// fr.json  
"buttons": {
  "learnMore": "En Savoir Plus",
  "bookNow": "Réserver Maintenant",
  "contact": "Nous Contacter", 
  "viewAll": "Voir Tout",
  "readMore": "Lire Plus"
}
```

### Forms
```json
// en.json
"forms": {
  "name": "Name",
  "email": "Email",
  "message": "Message",
  "send": "Send Message",
  "required": "This field is required"
}

// fr.json
"forms": {
  "name": "Nom",
  "email": "Email", 
  "message": "Message",
  "send": "Envoyer le Message",
  "required": "Ce champ est obligatoire"
}
```

## 🎯 Step-by-Step Process for Each Component

### 1. Identify Translatable Content
Look for:
- Titles and headings (`<h1>`, `<h2>`, etc.)
- Paragraphs and descriptions (`<p>`)
- Button text (`<button>`)
- Form labels and placeholders
- Navigation items
- Alert messages

### 2. Create Translation Keys
- Use descriptive names: `hero.title` instead of `text1`
- Group related items: `services.title`, `services.subtitle`
- Keep keys consistent across components

### 3. Add to Language Files
- Add the same keys to both `en.json` and `fr.json`
- Ensure French translations are accurate
- Maintain the same JSON structure in both files

### 4. Update Vue Component
- Replace hardcoded text with `{{ $t('key.name') }}`
- Test that both languages display correctly

### 5. Test the Translation
- Add the language switcher to your page
- Switch between languages to verify translations work
- Check that layout doesn't break with longer/shorter text

## 🔍 Advanced Usage

### Pluralization
```vue
<!-- Component -->
<p>{{ $t('products.count', { count: productCount }, productCount) }}</p>

<!-- Language files -->
// en.json
"products": {
  "count": "no products | one product | {count} products"
}

// fr.json  
"products": {
  "count": "aucun produit | un produit | {count} produits"
}
```

### Variables in Translations
```vue
<!-- Component -->
<p>{{ $t('welcome.user', { name: userName }) }}</p>

<!-- Language files -->
// en.json
"welcome": {
  "user": "Welcome, {name}!"
}

// fr.json
"welcome": {
  "user": "Bienvenue, {name}!"  
}
```

## 🚀 Quick Start Checklist

For each component you want to make bilingual:

- [ ] Identify all text that needs translation
- [ ] Choose a logical section name (e.g., `homepage`, `services`, `contact`)
- [ ] Add translations to both `locales/en.json` and `locales/fr.json`
- [ ] Replace hardcoded text with `{{ $t('section.key') }}`
- [ ] Test language switching works correctly
- [ ] Add language switcher to the page if needed

## 📞 Need Help?

If you encounter issues:
1. Check that the translation key exists in both language files
2. Ensure the key path is correct (`section.subsection.key`)
3. Verify the language switcher component is imported where needed
4. Make sure the i18n module is properly configured in `nuxt.config.ts`

---

**Ready to make your components bilingual!** 🌍✨