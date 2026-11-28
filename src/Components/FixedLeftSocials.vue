<template>
  <div class="fixed top-0 z-50 flex flex-col items-center hidden gap-6 left-6 lg:flex">
    <div class="w-px h-48" :class="isEthicalMode ? 'bg-[#263B53]' : 'bg-slate-700'"></div>
    <a
      v-for="social in socials"
      :key="social.name"
      :href="social.href || '#profile-url-not-configured'"
      :target="social.href && isEthicalMode ? '_blank' : undefined"
      :rel="social.href && isEthicalMode ? 'noopener noreferrer' : undefined"
      :aria-label="social.placeholder ? `${social.name} profile URL not configured` : `${social.name} profile`"
      :aria-disabled="social.placeholder ? 'true' : undefined"
      :title="social.placeholder ? `${social.name} profile URL not configured` : `Visit ${social.name} profile`"
      class="transition-colors"
      :class="[
        isEthicalMode ? social.hoverClass : 'text-slate-500 hover:text-white',
        social.placeholder ? 'cursor-not-allowed' : ''
      ]"
      @click="handleSocialClick($event, social)"
    >
      <component
        v-if="social.component"
        :is="social.component"
        class="w-5 h-5"
        stroke-width="1.5"
        aria-hidden="true"
      />
      <i v-else-if="social.icon" :data-lucide="social.icon" class="w-5 h-5" stroke-width="1.5"></i>
      <svg
        v-else-if="social.brand"
        class="h-5 w-5"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path :d="social.brand.path" fill="currentColor" />
      </svg>
    </a>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Linkedin } from 'lucide-vue-next'
import { siRootme, siTryhackme, siHackthebox } from 'simple-icons'

const route = useRoute()
const isEthicalMode = computed(() => route.name === 'EthicalHacking')

const developerSocials = [
  { name: 'GitHub', icon: 'github', href: 'https://github.com/dashboard' },
  { name: 'LinkedIn', icon: 'linkedin', href: 'www.linkedin.com/in/tchoumi-berol-b830823b7' },
  { name: 'Figma', icon: 'figma', href: 'https://www.figma.com' },
]

const ethicalSocials = [
  { name: 'Root-Me', brand: siRootme, placeholder: true, hoverClass: 'text-slate-500 hover:text-[#00D9FF]' },
  { name: 'TryHackMe', brand: siTryhackme, placeholder: true, hoverClass: 'text-slate-500 hover:text-[#00D68F]' },
  { name: 'Hack The Box', brand: siHackthebox, placeholder: true, hoverClass: 'text-slate-500 hover:text-[#00D9FF]' },
  { name: 'LinkedIn', component: Linkedin, href: 'https://www.linkedin.com/in/tchoumi-berol-b830823b7', hoverClass: 'text-slate-500 hover:text-[#00D68F]' },
]

const socials = computed(() => isEthicalMode.value ? ethicalSocials : developerSocials)

const handleSocialClick = (event, social) => {
  if (social.placeholder) event.preventDefault()
}
</script>
