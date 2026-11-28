<template>
  <div class="min-h-screen font-sans text-slate-300 selection:bg-teal-500/30">
    
    <div class="max-w-[1100px] mx-auto pt-16 sm:pt-20 md:pt-24 pb-8 sm:pb-12 relative z-10 px-4 sm:px-6">
      
      <div class="mb-12 sm:mb-16 md:mb-20">
        <router-link to="/" class="flex items-center gap-2 mb-6 sm:mb-8 font-mono text-xs sm:text-sm text-teal-400 transition-colors hover:text-white group">
          <span class="transition-transform group-hover:-translate-x-1"><~~</span> {{ m.projectsPage_backHome() }}
        </router-link>
        <h1 class="mb-3 sm:mb-4 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase break-words">
          <span class="text-teal-400">/</span>{{ m.projectsPage_title() }}
        </h1>
        <p class="font-mono text-base sm:text-lg italic text-slate-400">{{ m.projectsPage_subtitle() }}</p>
      </div>

      <section class="mb-16 sm:mb-20 md:mb-24">
        <h2 class="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-12 font-mono text-xl sm:text-2xl font-bold text-white uppercase">
          <span class="text-teal-400">#</span>{{ m.projectsPage_apps() }}
          <div class="h-[1px] flex-1 bg-slate-800 min-w-[40px]"></div>
        </h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <div v-for="app in completeApps" :key="app.title" class="relative flex flex-col border border-slate-800 bg-slate-900/50 hover:border-teal-400/50 group">
            <div v-if="app.secure" class="absolute z-30 flex items-center gap-2 px-2 py-1 border top-3 right-3 bg-slate-900/90 border-teal-500/50">
                <span class="text-[8px] sm:text-[9px] font-mono text-teal-400 uppercase font-bold">SECURE_CORE</span>
            </div>
            <div class="relative h-40 sm:h-48 overflow-hidden border-b border-slate-800">
              <img :src="app.image" :alt="app.title" class="object-cover w-full h-full transition-all duration-700 md:grayscale md:group-hover:grayscale-0 group-hover:scale-110" />
            </div>
            <div class="p-2 border-b border-slate-800 text-[8px] sm:text-[10px] font-mono text-slate-500 uppercase tracking-widest bg-slate-900/80 truncate">
              {{ app.tech }}
            </div>
            <div class="flex flex-col flex-grow p-4 sm:p-6">
              <h3 class="mb-2 sm:mb-3 text-lg sm:text-xl font-bold text-white transition-colors group-hover:text-teal-400 break-words">{{ app.title }}</h3>
              <p class="flex-grow mb-4 sm:mb-6 text-xs sm:text-sm leading-relaxed text-slate-400">
                {{ m[app.descKey.replace(/\./g, '_')]() }}
              </p>
              <a href="#" class="flex items-center gap-2 px-3 sm:px-4 py-2 font-mono text-[10px] sm:text-xs text-white border border-teal-400 hover:bg-teal-400/10 w-fit">
                <i data-lucide="github" class="w-3 h-3 sm:w-3.5 sm:h-3.5"></i> SOURCE_CODE <span class="text-teal-400">~~></span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section class="mb-16 sm:mb-20 md:mb-24">
        <h2 class="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-12 font-mono text-xl sm:text-2xl font-bold text-white uppercase">
          <span class="text-teal-400">#</span>{{ m.projectsPage_small() }}
          <div class="h-[1px] flex-1 bg-slate-800 min-w-[40px]"></div>
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div v-for="p in smallProjects" :key="p.title" class="p-4 sm:p-5 border border-l-2 border-slate-800 bg-slate-900/30 hover:border-teal-400/30 hover:border-l-teal-400 group">
            <div class="text-[9px] sm:text-[10px] font-mono text-teal-400/70 mb-2 uppercase truncate">{{ p.tech }}</div>
            <h3 class="mb-1 sm:mb-2 text-base sm:text-lg font-bold text-white break-words">{{ p.title }}</h3>
            <p class="mb-3 sm:mb-4 text-xs italic text-slate-400">
              {{ m[p.descKey.replace(/\./g, '_')]() }}
            </p>
            <a href="#" class="flex items-center gap-2 text-[9px] sm:text-[10px] font-mono text-slate-500 hover:text-teal-400 uppercase">
              <i data-lucide="external-link" class="w-2.5 h-2.5 sm:w-3 sm:h-3"></i> Open_Source
            </a>
          </div>
        </div>
      </section>

      <section class="relative p-5 sm:p-8 md:p-12 border border-slate-800 bg-slate-900/40 group/cv">
          <div class="relative z-10 flex flex-col items-center justify-between gap-6 sm:gap-8 md:flex-row md:gap-8">
              <div class="text-center md:text-left">
                  <h2 class="flex items-center justify-center md:justify-start gap-2 sm:gap-3 mb-2 font-mono text-xl sm:text-2xl font-bold text-white">
                    <i data-lucide="file-text" class="text-teal-400 w-5 h-5 sm:w-6 sm:h-6"></i>
                    <span class="text-teal-400">></span> {{ m.projectsPage_cv_filename() }}
                  </h2>
                  <p class="text-slate-400 text-xs sm:text-sm">{{ m.projectsPage_cv_desc() }}</p>
              </div>
              <button @click="downloadCV" class="relative px-6 sm:px-10 py-3 sm:py-4 font-mono text-white border border-teal-400 hover:bg-teal-400/10 active:scale-95 w-full sm:w-auto text-center">
                  <span v-if="!isDownloading" class="flex items-center justify-center gap-2 sm:gap-3 italic uppercase text-sm sm:text-base">
                    <i data-lucide="download" class="w-4 h-4"></i> {{ m.projectsPage_cv_btn() }}
                  </span>
                  <span v-else class="text-teal-400 uppercase text-sm sm:text-base">
                    {{ m.projectsPage_cv_loading() }} {{ downloadProgress }}%
                  </span>
                  <div :style="{ width: downloadProgress + '%' }" class="absolute bottom-0 left-0 h-[2px] bg-teal-400 transition-all duration-300"></div>
              </button>
          </div>
      </section>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import * as m from '@/paraglide/messages';
import { currentLocale } from '@/composables/useLocale';
import { createIcons, Github, ExternalLink, FileText, Download } from 'lucide';

const isDownloading = ref(false);
const downloadProgress = ref(0);

// Lucide icon refresh function
const refreshIcons = () => {
  setTimeout(() => {
    createIcons({ icons: { Github, ExternalLink, FileText, Download } });
  }, 50);
};

// Re-run icons when language changes (DOM updates)
watch(currentLocale, () => {
  refreshIcons();
});

onMounted(() => {
  refreshIcons();
});

// Helper to get dynamic translation from flattened keys
// (used in the template via bracket notation)

// Data arrays (images remain the same)
const completeApps = [
  { title: 'News Letter page', descKey: 'projectsPage.news', tech: 'VUE.js TAILWINDCSS LARAVEL', image: new URL('../assets/images/articles.png', import.meta.url).href, secure: true },
  { title: 'Coffee Shop Website', descKey: 'projectsPage.coffee', tech: 'FIGMA TAILWINDCSS JAVASCRIPT', image: new URL('../assets/images/coffee.png', import.meta.url).href, secure: true },
  { title: 'EliteStore E-commerce', descKey: 'projectsPage.elite', tech: 'FIGMA TAILWINDCSS JAVASCRIPT', image: new URL('../assets/images/EliteStore.png', import.meta.url).href, secure: true },
  { title: 'Energy Management Dashboard', descKey: 'projectsPage.energy', tech: 'FIGMA TAILWINDCSS JAVASCRIPT', image: new URL('../assets/images/Energy.png', import.meta.url).href, secure: true },
  { title: 'Modern Portfolio', descKey: 'projectsPage.port', tech: 'VUE.js THREE.JS TAILWIND', image: new URL('../assets/images/portfolio.png', import.meta.url).href, secure: true },
  { title: 'SafeWatch360', descKey: 'projectsPage.safeWatch360', tech: 'VUE.JS FLUTTER LARAVEL MAPLIBRE', image: new URL('../assets/images/safewatch360.png', import.meta.url).href }
];

const smallProjects = [
  { title: 'Facebook Clone', tech: 'HTML CSS JS', descKey: 'projectsPage.fb' },
  { title: 'Orange Cam Clone', tech: 'TAILWIND JS', descKey: 'projectsPage.orange' },
  { title: 'Instagram Mobile', tech: 'DART FLUTTER', descKey: 'projectsPage.insta' },
  { title: 'Medinova Hospital', tech: 'TAILWIND JS', descKey: 'projectsPage.medi' },
  { title: 'UBA Website Clone', tech: 'TAILWIND JS', descKey: 'projectsPage.uba' },
  { title: 'Camtel Clone', tech: 'HTML CSS JS', descKey: 'projectsPage.camtel' }
];

const downloadCV = () => {
  if (isDownloading.value) return;
  isDownloading.value = true;
  const interval = setInterval(() => {
    downloadProgress.value += 10;
    if (downloadProgress.value >= 100) {
      clearInterval(interval);
      const link = document.createElement('a');
      link.href = '/CV_BEROL.pdf'; 
      link.download = 'CV_BEROL.pdf';
      link.click();
      setTimeout(() => { isDownloading.value = false; downloadProgress.value = 0; }, 1000);
    }
  }, 100);
};
</script>