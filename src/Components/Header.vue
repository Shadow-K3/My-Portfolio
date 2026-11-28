<template>
  <!-- ========================= -->
  <!-- HEADER (re‑renders on locale change) -->
  <!-- ========================= -->
  <header
    :class="{ 'ethical-header': isEthicalMode }"
    class="sticky top-0 left-0 z-[200] w-full max-w-full overflow-x-hidden border-b border-white/5 bg-[#081120]/90 backdrop-blur-xl font-mono"
  >
    <div
      class="mx-auto flex h-[68px] w-full max-w-[1200px] items-center justify-between px-4 sm:px-5"
    >
      <!-- ========================= -->
      <!-- LOGO -->
      <!-- ========================= -->
      <router-link
        to="/"
        :aria-label="isEthicalMode ? 'NetRanger' : 'Tchoumi Berol'"
        class="group z-[130] flex shrink-0 items-center gap-2 outline-none"
      >
        <Box
          class="logo-icon w-4 h-4"
          :class="[
            isEthicalMode ? 'text-[#00D9FF]' : 'text-teal-400',
            { 'spin-down': spinDirection === 'down', 'spin-up': spinDirection === 'up' }
          ]"
        />

        <Transition name="brand-name" mode="out-in">
          <span
            :key="isEthicalMode ? 'netranger' : 'tchoumi-berol'"
            class="inline-flex w-[90px] items-center whitespace-nowrap text-[11px] font-bold tracking-tight sm:w-[124px] sm:text-[14px]"
            :class="isEthicalMode ? 'text-[#00D9FF]' : 'text-teal-400'"
          >
            {{ isEthicalMode ? 'NetRanger' : 'Tchoumi Berol' }}
          </span>
        </Transition>
      </router-link>

      <nav
        aria-label="Portfolio section"
        class="flex shrink-0 items-center gap-0.5 rounded-full border border-slate-700/80 bg-slate-900/70 p-0.5 text-[10px] font-bold sm:text-[11px]"
      >
        <router-link
          to="/"
          :aria-current="!isEthicalMode ? 'page' : undefined"
          aria-label="Developer mode"
          class="mode-link whitespace-nowrap rounded-full px-1.5 py-1.5 transition-colors sm:px-2 lg:px-3"
          :class="
            !isEthicalMode
              ? 'is-active'
              : 'text-slate-400 hover:text-white'
          "
        >
          <span class="sm:hidden">Dev</span>
          <span class="hidden sm:inline lg:hidden">Dev Fullstack</span>
          <span class="hidden lg:inline">Développeur Fullstack</span>
        </router-link>
        <router-link
          to="/ethical-hacking"
          :aria-current="isEthicalMode ? 'page' : undefined"
          aria-label="Ethical Hacker mode"
          class="mode-link whitespace-nowrap rounded-full px-1.5 py-1.5 transition-colors sm:px-2 lg:px-3"
          :class="
            isEthicalMode
              ? 'is-active'
              : 'text-slate-400 hover:text-white'
          "
        >
          <span class="sm:hidden">Cyber</span>
          <span class="hidden sm:inline">Ethical Hacker</span>
        </router-link>
      </nav>

      <!-- ========================= -->
      <!-- DESKTOP NAV -->
      <!-- ========================= -->
      <nav v-if="!isEthicalMode" class="hidden items-center gap-6 text-[13px] lg:flex">
        <router-link
          v-for="item in navItems"
          :key="item.id"
          :to="item.path"
          exact-active-class="text-teal-400 border-teal-400/40"
          class="pb-1 border-b border-transparent nav-link text-slate-400"
        >
          <span class="mr-1 text-teal-400/50">#</span>
          {{ getNavTranslation(item.id) }}
        </router-link>

        <!-- LANG -->
        <div class="flex gap-2 pl-3 ml-3 border-l border-white/10">
          <button
            v-for="lang in languages"
            :key="lang"
            @click="selectLang(lang)"
            type="button"
            class="lang-btn text-[11px] font-bold"
            :class="
              selectedLang === lang
                ? 'text-teal-400'
                : 'text-slate-500 hover:text-white'
            "
          >
            {{ lang }}
          </button>
        </div>
      </nav>

      <div v-else class="hidden min-w-0 items-center gap-1 lg:flex">
        <button
          v-for="item in ethicalNavItems"
          :key="item.id"
          type="button"
          class="ethical-nav-link px-1.5 text-[9px]"
          :class="{ 'is-active': activeSection === item.id }"
          :aria-current="activeSection === item.id ? 'location' : undefined"
          @click="scrollToSection(item.id)"
        >
          {{ item.label }}
        </button>
        <div class="flex gap-2 pl-3 ml-1 border-l border-white/10">
          <button
            v-for="lang in languages"
            :key="lang"
            @click="selectLang(lang)"
            type="button"
            class="lang-btn text-[11px] font-bold"
            :class="
              selectedLang === lang
                ? (isEthicalMode ? 'text-[#00D9FF]' : 'text-teal-400')
                : 'text-slate-500 hover:text-white'
            "
          >
            {{ lang }}
          </button>
        </div>
      </div>

      <!-- ========================= -->
      <!-- MOBILE BUTTON -->
      <!-- ========================= -->
      <button
        @click="toggleMenu"
        type="button"
        :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
        :aria-expanded="isMenuOpen"
        :aria-controls="isMenuOpen ? 'mobile-navigation' : undefined"
        class="z-[130] shrink-0 p-2 text-slate-300 lg:hidden"
        :class="isEthicalMode && isMenuOpen ? 'text-[#00D9FF]' : ''"
      >
        <div class="relative flex flex-col justify-between w-5 h-3">
          <span
            class="burger-line"
            :class="{
              'translate-y-[5px] rotate-45': isMenuOpen
            }"
          />

          <span
            class="burger-line"
            :class="{
              'opacity-0 scale-0': isMenuOpen
            }"
          />

          <span
            class="burger-line"
            :class="{
              '-translate-y-[5px] -rotate-45': isMenuOpen
            }"
          />
        </div>
      </button>
    </div>

  </header>

  <!-- ========================= -->
  <!-- MOBILE MENU -->
  <!-- ========================= -->
  <Transition name="mobile-menu">
    <div
      v-if="isMenuOpen"
      id="mobile-navigation"
      class="fixed top-[68px] left-0 right-0 bottom-0 z-[190] flex flex-col overflow-y-auto bg-[#081120]/90 backdrop-blur-xl lg:hidden"
    >
      <!-- CENTER -->
      <div
        class="flex flex-col items-center justify-center flex-1 gap-2 py-6"
      >
        <template v-if="isEthicalMode">
          <button
            v-for="(item, index) in ethicalNavItems"
            :key="item.id"
            type="button"
            class="mobile-card flex h-[54px] w-full max-w-[300px] flex-col items-center justify-center gap-1 border border-white/5 bg-white/[0.02] text-[14px] font-bold tracking-tight"
            :class="activeSection === item.id ? 'text-[#00D9FF]' : 'text-slate-200'"
            :style="{ transitionDelay: `${index * 50}ms` }"
            @click="scrollToSection(item.id); closeMenu()"
          >
            <span class="text-[10px] font-normal text-[#00D9FF]/60">0{{ index + 1 }}.</span>
            {{ item.label }}
          </button>
        </template>
        <template v-else>
          <router-link
            v-for="(item, index) in navItems"
            :key="item.id"
            :to="item.path"
            exact-active-class="text-teal-400 border-teal-400/20 scale-[1.02]"
            class="mobile-card flex h-[74px] w-full max-w-[300px] flex-col items-center justify-center gap-1 border border-white/5 bg-white/[0.02] text-[14px] font-bold tracking-tight text-slate-200"
            :style="{ transitionDelay: `${index * 70}ms` }"
          >
            <span class="text-[10px] font-normal text-teal-400/60">0{{ index + 1 }}.</span>
            {{ getNavTranslation(item.id).toUpperCase() }}
          </router-link>
        </template>
      </div>

      <!-- LANG -->
      <div
        class="flex items-center justify-center gap-3 pb-6"
      >
        <button
          v-for="lang in languages"
          :key="lang"
          @click="selectLang(lang)"
          type="button"
          class="lang-mobile-btn flex h-[36px] min-w-[70px] items-center justify-center rounded-full border text-[11px] font-bold"
          :class="
            selectedLang === lang
              ? (isEthicalMode ? 'border-[#00D9FF] bg-[#00D9FF]/10 text-[#00D9FF]' : 'border-teal-400 bg-teal-400/10 text-teal-400')
              : 'border-white/10 text-slate-500 hover:text-white'
          "
        >
          {{ lang }}
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Box } from 'lucide-vue-next'
import * as m from '@/paraglide/messages'
import { currentLocale, switchLocale } from '@/composables/useLocale'

const route = useRoute()
const isEthicalMode = ref(route.path === '/ethical-hacking')

// =========================
// STATES
// =========================
const isMenuOpen = ref(false)
const selectedLang = ref(currentLocale.value.toUpperCase())
const languages = ['EN', 'FR']
const activeSection = ref('home')
const ethicalNavItems = computed(() => {
  const labels = currentLocale.value.toLowerCase().startsWith('fr')
    ? ['Accueil', 'Approche', 'Outils', 'Recherches', 'CTF', 'Parcours', 'Contact']
    : ['Home', 'Mindset', 'Arsenal', 'Operations', 'Arena', 'Journey', 'Contact']
  return ['home', 'mindset', 'arsenal', 'operations', 'arena', 'journey', 'contact']
    .map((id, index) => ({ id, label: labels[index] }))
})

const scrollToSection = (id) => {
  const section = document.getElementById(id)
  if (!section) return

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  window.history.replaceState(null, '', `#${id}`)
  activeSection.value = id
}

const handleEthicalSectionChange = (event) => {
  activeSection.value = event.detail.id
}

// =========================
// SCROLL DIRECTION FOR LOGO SPIN
// =========================
const spinDirection = ref(null) // 'down' or 'up'
let lastScrollY = 0
let scrollTimer = null

const handleScroll = () => {
  const currentScrollY = window.scrollY
  const delta = currentScrollY - lastScrollY
  
  if (delta > 5) {
    // scrolling down
    if (spinDirection.value !== 'down') {
      spinDirection.value = 'down'
      // remove class after animation ends
      setTimeout(() => { spinDirection.value = null }, 600)
    }
  } else if (delta < -5) {
    // scrolling up
    if (spinDirection.value !== 'up') {
      spinDirection.value = 'up'
      setTimeout(() => { spinDirection.value = null }, 600)
    }
  }
  
  lastScrollY = currentScrollY
}

// throttle scroll events
const throttledScroll = () => {
  if (scrollTimer) return
  scrollTimer = setTimeout(() => {
    handleScroll()
    scrollTimer = null
  }, 50)
}

// =========================
// SAFE NAVIGATION TRANSLATION
// =========================
const getNavTranslation = (id) => {
  // Explicit mapping to avoid dynamic key issues
  const translations = {
    home: m.nav_home,
    projects: m.nav_projects,
    about: m.nav_about,
    contact: m.nav_contact
  }
  const translator = translations[id]
  return translator ? translator() : id
}

// =========================
// LANGUAGE SWITCHER
// =========================
const selectLang = (lang) => {
  const normalizedLang = lang.toLowerCase()
  switchLocale(normalizedLang)   // updates currentLocale and localStorage
  selectedLang.value = lang      // update local display
  closeMenu()
}

// Watch for locale changes from outside
watch(currentLocale, (newLocale) => {
  selectedLang.value = newLocale.toUpperCase()
})

// =========================
// BODY SCROLL LOCK
// =========================
const lockBodyScroll = () => {
  document.body.style.overflow = 'hidden'
}
const unlockBodyScroll = () => {
  document.body.style.overflow = ''
}

const closeMenu = () => {
  isMenuOpen.value = false
  unlockBodyScroll()
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  isMenuOpen.value ? lockBodyScroll() : unlockBodyScroll()
}

// =========================
// NAV ITEMS
// =========================
const navItems = [
  { id: 'home', path: '/' },
  { id: 'projects', path: '/projects' },
  { id: 'about', path: '/about' },
  { id: 'contact', path: '/contact' }
]

// =========================
// WATCHERS
// =========================
watch(
  () => route.path,
  (path) => {
    isEthicalMode.value = path === '/ethical-hacking'
    if (isEthicalMode.value) activeSection.value = 'home'
    closeMenu()
  }
)

// =========================
// LIFECYCLE
// =========================
onMounted(() => {
  window.addEventListener('netranger-section-change', handleEthicalSectionChange)

  // initial scroll position
  lastScrollY = window.scrollY
  window.addEventListener('scroll', throttledScroll)
})

onUnmounted(() => {
  window.removeEventListener('netranger-section-change', handleEthicalSectionChange)
  window.removeEventListener('scroll', throttledScroll)
  if (scrollTimer) clearTimeout(scrollTimer)
  unlockBodyScroll()
})
</script>

<style scoped>
/* All your existing styles remain exactly the same */
/* ========================= */
/* GLOBAL FIX */
/* ========================= */
html,
body {
  overflow-x: hidden;
}

.ethical-header {
  border-color: rgb(38 59 83 / 78%);
  background-color: rgb(11 18 32 / 96%);
}

.mode-link.is-active {
  background: rgb(45 212 191 / 15%);
  color: #5eead4;
}

.ethical-header .mode-link.is-active {
  background: rgb(0 217 255 / 12%);
  color: #00d9ff;
}

.ethical-header .ethical-subnav {
  border-color: rgb(38 59 83 / 78%);
}

.ethical-nav-link {
  flex-shrink: 0;
  border-bottom: 1px solid transparent;
  padding: 0.45rem 0.55rem;
  color: #9baec4;
  white-space: nowrap;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.ethical-nav-link:hover,
.ethical-nav-link.is-active {
  border-color: #00d9ff;
  color: #00d9ff;
}

.ethical-subnav {
  overflow-x: auto;
  scrollbar-width: none;
}

.ethical-subnav::-webkit-scrollbar {
  display: none;
}

.logo-icon {
  transition:
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1),
    color 0.4s ease;
}

.group:hover .logo-icon {
  transform: rotate(180deg) scale(1.08);
}

/* ========== SPIN ANIMATIONS FOR SCROLL ========== */
.logo-icon.spin-down {
  animation: spinClockwise 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.logo-icon.spin-up {
  animation: spinCounterClockwise 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes spinClockwise {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes spinCounterClockwise {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(-360deg); }
}

.brand-name-enter-active,
.brand-name-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.brand-name-enter-from {
  opacity: 0;
  transform: translateX(5px);
}

.brand-name-leave-to {
  opacity: 0;
  transform: translateX(-5px);
}

/* ========================= */
/* NAVIGATION */
/* ========================= */
.nav-link {
  transition:
    color 0.35s ease,
    border-color 0.35s ease,
    transform 0.35s ease;
}

.nav-link:hover {
  transform: translateY(-1px);
}

.lang-btn,
.lang-mobile-btn {
  transition:
    all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

/* ========================= */
/* BURGER */
/* ========================= */
.burger-line {
  height: 2px;
  width: 100%;
  background: currentColor;

  transition:
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.35s ease,
    background-color 0.35s ease,
    scale 0.35s ease;
}

/* ========================= */
/* MOBILE MENU */
/* ========================= */
.mobile-card {
  opacity: 1;

  transition:
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.35s ease,
    background-color 0.35s ease,
    opacity 0.45s ease;
}

.mobile-card:hover {
  transform: translateY(-2px) scale(1.01);
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition:
    opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    backdrop-filter 0.45s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-14px) scale(0.98);
}

.mobile-menu-enter-to,
.mobile-menu-leave-from {
  opacity: 1;
  transform: translateY(0) scale(1);
}

/* ========================= */
/* ACCESSIBILITY */
/* ========================= */
button:focus-visible,
a:focus-visible {
  outline: 2px solid rgb(45 212 191);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .brand-name-enter-active,
  .brand-name-leave-active {
    transition-duration: 0.01ms;
  }
}
</style>