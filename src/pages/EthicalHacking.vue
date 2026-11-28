<template>
  <main id="top" class="hacker-mode font-sans">
    <section id="home" class="nr-section nr-hero">
      <BinaryRain />
      <div class="nr-container nr-hero-content grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div class="nr-reveal">
          <p class="nr-eyebrow">{{ t.hero.eyebrow }}</p>
          <h1 class="nr-display text-3xl font-bold tracking-tight leading-tight md:text-[2.5rem]">
            {{ t.hero.lineOne }}
            <span class="text-4xl leading-tight tracking-tight md:text-[3rem]">{{ t.hero.lineTwo }}</span>
          </h1>
          <p class="nr-lead">{{ t.hero.summary }}</p>

          <div class="nr-pill-list" :aria-label="t.hero.disciplines.join(', ')">
            <span v-for="discipline in t.hero.disciplines" :key="discipline" class="nr-pill">
              {{ discipline }}
            </span>
          </div>

          <div class="mt-9 flex flex-wrap gap-3">
            <a href="#operations" class="nr-button nr-button-primary">
              {{ t.hero.explore }}
              <span aria-hidden="true">↘</span>
            </a>
            <a href="#contact" class="nr-button nr-button-secondary">
              {{ t.hero.connect }}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div class="nr-investigation nr-reveal" role="img" :aria-label="t.hero.visualLabel">
          <img
            src="@/assets/images/netranger.png"
            alt="NetRanger cybersecurity identity"
            class="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>

    <section id="mindset" class="nr-section nr-section-alt">
      <div class="nr-container">
        <div class="nr-section-heading nr-reveal">
          <p class="nr-eyebrow">{{ t.mindset.index }}</p>
          <h2 class="text-3xl font-bold tracking-tight">{{ t.mindset.title }}</h2>
          <p>{{ t.mindset.intro }}</p>
        </div>

        <div class="grid gap-4 md:grid-cols-3">
          <article
            v-for="(principle, index) in t.mindset.principles"
            :key="principle.title"
            class="nr-card nr-principle nr-reveal"
          >
            <span class="nr-card-index">0{{ index + 1 }}</span>
            <div class="nr-principle-mark" aria-hidden="true">
              <span></span><span></span><span></span>
            </div>
            <h3>{{ principle.title }}</h3>
            <p>{{ principle.text }}</p>
          </article>
        </div>

        <div class="nr-bio nr-reveal">
          <div class="nr-bio-mark" aria-hidden="true">NR</div>
          <div>
            <p class="nr-eyebrow">{{ t.mindset.bioTitle }}</p>
            <p class="nr-bio-copy">{{ t.mindset.bio }}</p>
            <p class="nr-muted-note">{{ t.mindset.note }}</p>
          </div>
        </div>
      </div>
    </section>

    <section id="arsenal" class="nr-section">
      <div class="nr-container">
        <div class="nr-section-heading nr-reveal">
          <p class="nr-eyebrow">{{ t.arsenal.index }}</p>
          <h2 class="text-3xl font-bold tracking-tight">{{ t.arsenal.title }}</h2>
          <p>{{ t.arsenal.intro }}</p>
        </div>

        <div class="nr-capability-layout">
          <div class="nr-capability-list" role="tablist" :aria-label="t.arsenal.title">
            <button
              v-for="(group, index) in capabilityGroups"
              :key="group.id"
              type="button"
              role="tab"
              :id="`capability-tab-${group.id}`"
              :aria-selected="activeCapability === group.id"
              :aria-controls="`capability-panel-${group.id}`"
              class="nr-capability-tab"
              :class="{ 'is-active': activeCapability === group.id }"
              @click="activeCapability = group.id"
            >
              <span class="nr-tab-index">0{{ index + 1 }}</span>
              <span>{{ t.arsenal.categories[group.id] }}</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>

          <section
            v-for="group in capabilityGroups"
            v-show="activeCapability === group.id"
            :key="group.id"
            :id="`capability-panel-${group.id}`"
            role="tabpanel"
            :aria-labelledby="`capability-tab-${group.id}`"
            class="nr-capability-panel"
          >
            <div class="nr-panel-heading">
              <div>
                <p class="nr-eyebrow">{{ t.arsenal.categories[group.id] }}</p>
                <p class="nr-status"><span></span>{{ t.arsenal.pending }}</p>
              </div>
              <span class="nr-panel-count">0{{ group.items.length }}</span>
            </div>
            <ul class="nr-tool-list">
              <li v-for="tool in group.items" :key="tool">
                <span>{{ tool }}</span>
                <span class="nr-tool-status">{{ t.arsenal.pending }}</span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </section>

    <section id="operations" class="nr-section nr-section-alt">
      <div class="nr-container">
        <div class="nr-section-heading nr-reveal">
          <p class="nr-eyebrow">{{ t.operations.index }}</p>
          <h2 class="text-3xl font-bold tracking-tight">{{ t.operations.title }}</h2>
          <p>{{ t.operations.intro }}</p>
        </div>

        <div class="nr-filter-wrap nr-reveal">
          <p class="nr-filter-label">{{ t.operations.filtersLabel }}</p>
          <div class="nr-filters" role="group" :aria-label="t.operations.filtersLabel">
            <button
              v-for="filter in investigationFilters"
              :key="filter.id"
              type="button"
              class="nr-filter"
              :class="{ 'is-active': activeFilter === filter.id }"
              :aria-pressed="activeFilter === filter.id"
              @click="activeFilter = filter.id"
            >
              {{ t.operations.categories[filter.id] }}
            </button>
          </div>
        </div>

        <div v-if="filteredProjects.length" class="nr-operation-grid">
          <article
            v-for="(project, index) in filteredProjects"
            :key="project.id"
            class="nr-operation-card nr-reveal"
          >
            <div class="nr-operation-topline">
              <span>NR / PROJECT 0{{ index + 1 }}</span>
              <span>{{ t.operations.categories[project.category] }}</span>
            </div>
            <div class="nr-operation-content">
              <h3>{{ t.operations.projects[project.id].title }}</h3>
              <p class="nr-case-copy">{{ t.operations.projects[project.id].description }}</p>
              <p class="nr-operation-environment">
                <span>{{ t.operations.environmentLabel }}:</span>
                {{ t.operations.projects[project.id].environment }}
              </p>
              <ul class="nr-operation-tags" :aria-label="t.operations.technologyLabel">
                <li v-for="technology in project.technologies" :key="technology">{{ technology }}</li>
              </ul>
              <details class="nr-gallery-disclosure">
                <summary>
                  <span>{{ t.operations.screenshotsLabel }}</span>
                  <span class="nr-gallery-count">{{ project.images.length }}</span>
                </summary>
                <div class="nr-project-carousel" role="group" :aria-label="t.operations.screenshotsLabel">
                  <div class="nr-carousel-stage">
                    <img
                      :key="`${project.id}-${galleryIndex(project)}`"
                      :src="currentProjectImage(project).src"
                      :alt="`${t.operations.projects[project.id].title} — ${t.operations.screenshotLabel} ${currentProjectImage(project).caption}`"
                      loading="lazy"
                      decoding="async"
                    >
                    <button
                      v-if="project.images.length > 1"
                      type="button"
                      class="nr-carousel-arrow nr-carousel-arrow-left"
                      :aria-label="t.operations.previousScreenshot"
                      @click="changeProjectImage(project, -1)"
                    >
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </button>
                    <button
                      v-if="project.images.length > 1"
                      type="button"
                      class="nr-carousel-arrow nr-carousel-arrow-right"
                      :aria-label="t.operations.nextScreenshot"
                      @click="changeProjectImage(project, 1)"
                    >
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                  </div>
                  <div class="nr-carousel-footer" aria-live="polite">
                    <span>{{ t.operations.screenshotLabel }} {{ currentProjectImage(project).caption }}</span>
                    <span>{{ galleryIndex(project) + 1 }} / {{ project.images.length }}</span>
                  </div>
                </div>
              </details>
            </div>
          </article>
        </div>

        <div v-else class="nr-empty-state nr-reveal">
          <span class="nr-empty-index">NR / 000</span>
          <h3>{{ t.operations.emptyTitle }}</h3>
          <p>{{ t.operations.emptyCategoryText }}</p>
        </div>
      </div>
    </section>

    <section id="arena" class="nr-section">
      <div class="nr-container">
        <div class="nr-section-heading nr-reveal">
          <p class="nr-eyebrow">{{ t.arena.index }}</p>
          <h2 class="text-3xl font-bold tracking-tight">{{ t.arena.title }}</h2>
          <p>{{ t.arena.intro }}</p>
        </div>

        <div class="nr-awards">
          <article v-for="(competition, index) in competitions" :key="competition.id" class="nr-award nr-reveal">
            <div class="nr-award-number">0{{ index + 1 }}</div>
            <div class="nr-award-content">
              <p class="nr-eyebrow">{{ t.arena.placement }} / {{ t.arena.year }}: {{ t.arena.yearPending }}</p>
              <h3>{{ competition.name }}</h3>
              <p class="nr-award-placement">{{ competition.placement }}</p>
              <button
                type="button"
                class="nr-text-button"
                :aria-expanded="openCompetition === competition.id"
                :aria-controls="`competition-${competition.id}`"
                @click="openCompetition = openCompetition === competition.id ? '' : competition.id"
              >
                {{ t.arena.details }}
                <span aria-hidden="true">{{ openCompetition === competition.id ? '−' : '+' }}</span>
              </button>
              <p v-if="openCompetition === competition.id" :id="`competition-${competition.id}`" class="nr-award-note">
                {{ t.arena.detailsPending }}
              </p>
            </div>
            <div class="nr-award-seal" aria-hidden="true">2<span>ND</span></div>
          </article>
        </div>
      </div>
    </section>

    <section id="journey" class="nr-section">
      <div class="nr-container">
        <div class="nr-section-heading nr-reveal">
          <p class="nr-eyebrow">{{ t.journey.index }}</p>
          <h2 class="text-3xl font-bold tracking-tight">{{ t.journey.title }}</h2>
          <p>{{ t.journey.intro }}</p>
        </div>

        <div class="nr-timeline">
          <article v-for="(entry, index) in journeyEntries" :key="entry.id" class="nr-timeline-entry nr-reveal">
            <div class="nr-timeline-marker"><span>0{{ index + 1 }}</span></div>
            <button
              type="button"
              class="nr-timeline-card text-left"
              :aria-expanded="openJourneyEntry === entry.id"
              :aria-controls="`journey-${entry.id}`"
              @click="openJourneyEntry = openJourneyEntry === entry.id ? '' : entry.id"
            >
              <div class="nr-timeline-meta">
                <span>{{ entry.period }}</span>
                <span class="nr-status"><i></i>{{ t.journey.entries[index] }}</span>
              </div>
              <h3>{{ entry.title }}</h3>
              <p>{{ entry.organization }}</p>
              <span class="nr-timeline-action">
                {{ openJourneyEntry === entry.id ? t.journey.hideDetails : t.journey.details }}
                <span aria-hidden="true">{{ openJourneyEntry === entry.id ? '−' : '+' }}</span>
              </span>
              <span v-if="openJourneyEntry === entry.id" :id="`journey-${entry.id}`" class="nr-timeline-detail">
                {{ t.journey.summaries[index] }}
              </span>
            </button>
          </article>
        </div>

        <article class="nr-certificate nr-reveal">
          <div class="nr-certificate-copy">
            <p class="nr-eyebrow">SCENARIO COMPLETION</p>
            <h3>Orkla: Dragon Con Detective</h3>
            <p>KASE Scenarios · Certificate of completion</p>
          </div>
          <img
            src="@/assets/images/kase.png"
            alt="KASE Scenarios certificate for Orkla: Dragon Con Detective"
          />
        </article>
      </div>
    </section>

    <section id="contact" class="nr-section nr-section-alt">
      <div class="nr-container">
        <div class="nr-section-heading nr-reveal">
          <p class="nr-eyebrow">{{ t.contact.index }}</p>
          <h2 class="text-3xl font-bold tracking-tight">{{ t.contact.title }}</h2>
          <p>{{ t.contact.intro }}</p>
        </div>

        <div class="nr-contact-layout">
          <form class="nr-contact-form nr-reveal" @submit.prevent="submitContact">
            <h3>{{ t.contact.formTitle }}</h3>
            <div class="nr-form-grid">
              <label>
                <span>{{ t.contact.name }}</span>
                <input v-model.trim="form.name" type="text" name="name" autocomplete="name" required :placeholder="t.contact.namePlaceholder" />
              </label>
              <label>
                <span>{{ t.contact.email }}</span>
                <input v-model.trim="form.email" type="email" name="email" autocomplete="email" required :placeholder="t.contact.emailPlaceholder" />
              </label>
            </div>
            <label>
              <span>{{ t.contact.subject }}</span>
              <input v-model.trim="form.subject" type="text" name="subject" required :placeholder="t.contact.subjectPlaceholder" />
            </label>
            <label>
              <span>{{ t.contact.message }}</span>
              <textarea v-model.trim="form.message" name="message" rows="5" required :placeholder="t.contact.messagePlaceholder"></textarea>
            </label>
            <p v-if="formStatus" class="nr-form-status" :class="`is-${formStatus}`" role="status" aria-live="polite">
              {{ formStatus === 'success' ? t.contact.success : t.contact.error }}
            </p>
            <button type="submit" class="nr-button nr-button-primary" :disabled="isSending">
              {{ isSending ? t.contact.sending : t.contact.send }}
              <span aria-hidden="true">↗</span>
            </button>
          </form>

          <aside class="nr-contact-aside nr-reveal">
            <p class="nr-eyebrow">NETRANGER / TCHOUMI BEROL</p>
            <a
              v-for="link in contactLinks"
              :key="link.id"
              :href="link.href"
              class="nr-contact-link"
              :target="link.id === 'email' ? undefined : '_blank'"
              :rel="link.id === 'email' ? undefined : 'noopener noreferrer'"
            >
              <span>{{ link.label }}</span>
              <span>{{ link.value }} <i aria-hidden="true">↗</i></span>
            </a>
            <p class="nr-muted-note">{{ t.contact.emailNote }}</p>
          </aside>
        </div>
      </div>
    </section>

  </main>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import emailjs from '@emailjs/browser'
import BinaryRain from '@/Components/BinaryRain.vue'
import { currentLocale } from '@/composables/useLocale'
import {
  capabilityGroups,
  competitions,
  contactLinks,
  investigationFilters,
  investigationProjects,
  journeyEntries,
} from '@/data/netrangerContent'
import { netrangerTranslations } from '@/data/netrangerTranslations'

const locale = computed(() => currentLocale.value.toLowerCase().startsWith('fr') ? 'fr' : 'en')
const t = computed(() => netrangerTranslations[locale.value])
const activeCapability = ref(capabilityGroups[0].id)
const activeFilter = ref('all')
const filteredProjects = computed(() => investigationProjects.filter(
  (project) => activeFilter.value === 'all' || project.category === activeFilter.value,
))
const galleryIndexes = reactive({})
const openCompetition = ref('')
const openJourneyEntry = ref('')
const isSending = ref(false)
const formStatus = ref('')
const form = reactive({ name: '', email: '', subject: '', message: '' })
let revealObserver
let sectionObserver
let prefersReducedMotion = false

watch(filteredProjects, async () => {
  await nextTick()
  const newRevealElements = document.querySelectorAll(
    '.hacker-mode #operations .nr-reveal:not(.is-visible)',
  )

  if (prefersReducedMotion || !revealObserver) {
    newRevealElements.forEach((element) => element.classList.add('is-visible'))
    return
  }

  newRevealElements.forEach((element) => revealObserver.observe(element))
})

const galleryIndex = (project) => galleryIndexes[project.id] ?? 0

const currentProjectImage = (project) => project.images[galleryIndex(project)]

const changeProjectImage = (project, direction) => {
  galleryIndexes[project.id] = (galleryIndex(project) + direction + project.images.length) % project.images.length
}

const scrollToSection = (id) => {
  const section = document.getElementById(id)
  if (!section) return

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  window.history.replaceState(null, '', `#${id === 'top' ? 'home' : id}`)
}

const submitContact = async () => {
  isSending.value = true
  formStatus.value = ''

  try {
    await emailjs.send(
      'service_s2sz5aw',
      'template_jccq3gs',
      {
        from_name: form.name,
        from_email: form.email,
        subject: form.subject,
        message: form.message,
        to_name: 'Berol',
      },
      'dCVNDZtYm1YV9Teb6',
    )
    formStatus.value = 'success'
    Object.assign(form, { name: '', email: '', subject: '', message: '' })
  } catch (error) {
    console.error('NetRanger contact form submission failed:', error)
    formStatus.value = 'error'
  } finally {
    isSending.value = false
  }
}

onMounted(() => {
  prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const revealElements = document.querySelectorAll('.hacker-mode .nr-reveal')

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((element) => element.classList.add('is-visible'))
  } else {
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    revealElements.forEach((element) => revealObserver.observe(element))
  }

  if ('IntersectionObserver' in window) {
    sectionObserver = new IntersectionObserver((entries) => {
      const visibleSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visibleSection) {
        window.dispatchEvent(new CustomEvent('netranger-section-change', {
          detail: { id: visibleSection.target.id },
        }))
      }
    }, { rootMargin: '-15% 0px -70% 0px', threshold: [0, 0.2, 0.5] })
    document.querySelectorAll('.hacker-mode > section[id]').forEach((section) => sectionObserver.observe(section))
  }

  const hash = window.location.hash.slice(1)
  if (hash) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView())
})

onUnmounted(() => {
  revealObserver?.disconnect()
  sectionObserver?.disconnect()
})
</script>

<style scoped>
.hacker-mode {
  --bg-primary: #0b1220;
  --bg-secondary: #111c2e;
  --bg-card: #142235;
  --color-primary: #00d9ff;
  --color-secondary: #00d68f;
  --border-color: #263b53;
  --text-primary: #f1f5f9;
  --text-secondary: #9baec4;
  --color-hover: #38e8ff;
  --content-width: 1120px;

  overflow: hidden;
  background: var(--bg-primary);
  color: var(--text-primary);
}

.nr-container {
  width: min(var(--content-width), calc(100% - 2.5rem));
  margin-inline: auto;
}

.nr-section {
  position: relative;
  padding-block: clamp(5rem, 10vw, 8rem);
  scroll-margin-top: 6rem;
}

.nr-section-alt {
  background: linear-gradient(110deg, rgb(17 28 46 / 66%), rgb(17 28 46 / 28%));
  border-block: 1px solid rgb(38 59 83 / 46%);
}

.nr-hero {
  display: flex;
  min-height: min(760px, calc(100svh - 68px));
  align-items: center;
  overflow: hidden;
  padding-block: clamp(4rem, 8vw, 7rem);
}

.nr-binary-rain {
  position: absolute;
  z-index: 0;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.55;
  pointer-events: none;
}

.nr-hero-content {
  position: relative;
  z-index: 1;
}

.nr-eyebrow {
  margin-bottom: 1rem;
  color: var(--color-secondary);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  line-height: 1.7;
  text-transform: uppercase;
}

.nr-display {
  color: var(--text-primary);
}

.nr-display span {
  display: block;
  color: var(--color-primary);
  text-shadow: 0 0 32px rgb(0 217 255 / 12%);
}

.nr-lead {
  max-width: 40rem;
  margin-top: 1.5rem;
  color: var(--text-secondary);
  font-size: 1.125rem;
  line-height: 1.9;
}

.nr-pill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-top: 1.7rem;
}

.nr-pill {
  border: 1px solid var(--border-color);
  border-radius: 999px;
  padding: 0.45rem 0.75rem;
  color: var(--text-secondary);
  font-size: 0.65rem;
}

.nr-button {
  display: inline-flex;
  min-height: 52px;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  border: 1px solid var(--color-primary);
  padding: 0.75rem 2rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
  font-size: 1.125rem;
  font-weight: 700;
  transition: background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.nr-button-primary {
  background: var(--color-primary);
  color: var(--bg-primary);
  box-shadow: 0 0 18px rgb(0 217 255 / 12%);
}

.nr-button-primary:hover {
  border-color: var(--color-hover);
  background: var(--color-hover);
  box-shadow: 0 0 24px rgb(56 232 255 / 24%);
}

.nr-button-secondary {
  background: transparent;
  color: var(--color-primary);
}

.nr-button-secondary:hover {
  background: rgb(0 217 255 / 8%);
  box-shadow: 0 0 18px rgb(0 217 255 / 10%);
}

.nr-button:disabled {
  cursor: wait;
  opacity: 0.65;
}

.nr-investigation {
  position: relative;
  min-height: 330px;
  overflow: hidden;
  background: transparent;
}

.nr-certificate {
  display: grid;
  gap: 1rem;
  margin-top: 2rem;
  border: 1px solid var(--border-color);
  padding: 1rem;
  background: var(--bg-card);
}

.nr-certificate-copy h3 {
  color: var(--text-primary);
  font-size: 1.25rem;
  font-weight: 700;
}

.nr-certificate-copy > p:last-child {
  margin-top: 0.45rem;
  color: var(--text-secondary);
  font-size: 0.875rem;
}

.nr-certificate img {
  width: 100%;
  border: 1px solid var(--border-color);
  object-fit: cover;
}

.nr-investigation-top,
.nr-investigation-bottom {
  position: absolute;
  z-index: 1;
  right: 1rem;
  left: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--text-secondary);
  font-size: 0.58rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.nr-investigation-top {
  top: 1rem;
}

.nr-investigation-bottom {
  bottom: 1rem;
  color: var(--color-secondary);
}

.nr-live {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--color-secondary);
}

.nr-live i,
.nr-status i,
.nr-status > span {
  width: 0.42rem;
  height: 0.42rem;
  border-radius: 50%;
  background: var(--color-secondary);
}

.nr-network {
  position: absolute;
  inset: 12% 4%;
  width: 92%;
  height: 76%;
}

.nr-network-line {
  stroke: rgb(0 217 255 / 42%);
  stroke-width: 1;
  stroke-dasharray: 4 7;
  animation: network-flow 12s linear infinite;
}

.nr-network-line-muted {
  stroke: rgb(155 174 196 / 19%);
}

.nr-node {
  fill: var(--bg-secondary);
  stroke: var(--color-primary);
  stroke-width: 2;
}

.nr-node-primary {
  fill: var(--color-primary);
  stroke: var(--bg-secondary);
}

.nr-node-secondary {
  fill: var(--color-secondary);
  stroke: var(--bg-secondary);
}

.nr-node-core {
  fill: var(--bg-primary);
  stroke: var(--color-primary);
  stroke-width: 2;
}

.nr-node-core-ring {
  fill: none;
  stroke: rgb(0 217 255 / 26%);
  stroke-width: 1;
  stroke-dasharray: 3 4;
  transform-origin: 240px 178px;
  animation: node-orbit 20s linear infinite;
}

.nr-scanline {
  position: absolute;
  top: -20%;
  left: 0;
  width: 100%;
  height: 22%;
  background: linear-gradient(transparent, rgb(0 217 255 / 5%), transparent);
  animation: scan 8s ease-in-out infinite;
  pointer-events: none;
}

.nr-scroll-cue {
  position: absolute;
  bottom: 1.2rem;
  left: 50%;
  display: grid;
  width: 1.8rem;
  height: 2.8rem;
  place-items: start center;
  border: 1px solid var(--border-color);
  border-radius: 999px;
  padding-top: 0.5rem;
  transform: translateX(-50%);
}

.nr-scroll-cue span {
  width: 3px;
  height: 7px;
  border-radius: 4px;
  background: var(--color-primary);
  animation: scroll-cue 1.6s ease infinite;
}

.nr-section-heading {
  max-width: 48rem;
  margin-bottom: 2.8rem;
}

.nr-section-heading h2 {
  margin-bottom: 0.85rem;
  color: var(--text-primary);
  font-size: 1.875rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.2;
}

.nr-section-heading > p:last-child {
  max-width: 42rem;
  color: var(--text-secondary);
  font-size: 1.125rem;
  line-height: 1.8;
}

.nr-card {
  position: relative;
  border: 1px solid var(--border-color);
  background: var(--bg-card);
}

.nr-principle {
  min-height: 255px;
  padding: 1.5rem;
  transition: border-color 0.25s ease, transform 0.25s ease;
}

.nr-principle:hover {
  transform: translateY(-4px);
  border-color: rgb(0 217 255 / 50%);
}

.nr-card-index,
.nr-panel-count {
  color: var(--color-secondary);
  font-size: 0.66rem;
  letter-spacing: 0.12em;
}

.nr-principle-mark {
  display: flex;
  width: 2.3rem;
  height: 2.3rem;
  align-items: center;
  justify-content: center;
  gap: 3px;
  margin-block: 1.3rem;
  border: 1px solid var(--border-color);
}

.nr-principle-mark span {
  width: 3px;
  background: var(--color-primary);
}

.nr-principle-mark span:nth-child(1) { height: 8px; }
.nr-principle-mark span:nth-child(2) { height: 15px; background: var(--color-secondary); }
.nr-principle-mark span:nth-child(3) { height: 11px; }

.nr-principle h3,
.nr-timeline-card h3,
.nr-award h3 {
  color: var(--text-primary);
  font-size: 1.25rem;
  font-weight: 700;
}

.nr-principle p {
  margin-top: 0.6rem;
  color: var(--text-secondary);
  font-size: 0.875rem;
  line-height: 1.8;
}

.nr-bio {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1rem;
  margin-top: 1.25rem;
  border-left: 2px solid var(--color-secondary);
  padding: 1rem 1.25rem;
  background: rgb(20 34 53 / 55%);
}

.nr-bio-mark {
  display: grid;
  width: 3rem;
  height: 3rem;
  place-items: center;
  border: 1px solid var(--border-color);
  color: var(--color-primary);
  font-size: 0.8rem;
  font-weight: 700;
}

.nr-bio .nr-eyebrow {
  margin-bottom: 0.5rem;
}

.nr-bio-copy {
  max-width: 58rem;
  color: var(--text-primary);
  font-size: 0.86rem;
  line-height: 1.85;
}

.nr-muted-note {
  margin-top: 0.85rem;
  color: var(--text-secondary);
  font-size: 0.68rem;
  line-height: 1.7;
}

.nr-capability-layout {
  display: grid;
  gap: 1rem;
}

.nr-capability-list {
  display: grid;
  gap: 0.5rem;
}

.nr-capability-tab {
  display: grid;
  min-height: 52px;
  grid-template-columns: 2.3rem 1fr auto;
  align-items: center;
  gap: 0.65rem;
  border: 1px solid var(--border-color);
  padding: 0.65rem 0.8rem;
  background: var(--bg-secondary);
  color: var(--text-secondary);
  text-align: left;
  font-size: 0.72rem;
  transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease;
}

.nr-capability-tab:hover,
.nr-capability-tab.is-active {
  border-color: var(--color-primary);
  background: rgb(0 217 255 / 6%);
  color: var(--text-primary);
}

.nr-tab-index {
  color: var(--color-secondary);
  font-size: 0.63rem;
}

.nr-capability-panel {
  min-height: 340px;
  border: 1px solid var(--border-color);
  padding: clamp(1.2rem, 3vw, 2rem);
  background: var(--bg-card);
}

.nr-panel-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 1.2rem;
}

.nr-panel-heading .nr-eyebrow {
  margin-bottom: 0.6rem;
}

.nr-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--text-secondary);
  font-size: 0.63rem;
}

.nr-status i,
.nr-status > span {
  display: inline-block;
  width: 0.38rem;
  height: 0.38rem;
}

.nr-panel-count {
  font-size: 0.85rem;
}

.nr-tool-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.6rem;
  margin-top: 1.2rem;
}

.nr-tool-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.7rem;
  border: 1px solid rgb(38 59 83 / 75%);
  padding: 0.75rem;
  color: var(--text-primary);
  font-size: 0.875rem;
}

.nr-tool-status {
  flex-shrink: 0;
  color: var(--text-secondary);
  font-size: 0.56rem;
  text-align: right;
}

.nr-filter-wrap {
  margin-bottom: 1rem;
}

.nr-filter-label {
  margin-bottom: 0.7rem;
  color: var(--text-secondary);
  font-size: 0.66rem;
}

.nr-filters {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding-bottom: 0.45rem;
  scrollbar-color: var(--border-color) transparent;
}

.nr-filter {
  flex-shrink: 0;
  border: 1px solid var(--border-color);
  padding: 0.55rem 0.75rem;
  color: var(--text-secondary);
  font-size: 0.63rem;
  transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease;
}

.nr-filter:hover,
.nr-filter.is-active {
  border-color: var(--color-primary);
  background: rgb(0 217 255 / 7%);
  color: var(--color-primary);
}

.nr-operation-card,
.nr-empty-state {
  border: 1px solid var(--border-color);
  background: var(--bg-card);
}

.nr-operation-grid {
  display: grid;
  gap: 1rem;
}

.nr-operation-topline {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.6rem;
  border-bottom: 1px solid var(--border-color);
  padding: 0.8rem 1rem;
  color: var(--color-primary);
  font-size: 0.62rem;
  letter-spacing: 0.07em;
}

.nr-operation-topline > span:last-child {
  color: var(--text-secondary);
}

.nr-operation-content {
  padding: clamp(1rem, 3vw, 1.4rem);
}

.nr-operation-content h3 {
  color: var(--text-primary);
  font-size: 1.05rem;
  font-weight: 700;
}

.nr-case-copy {
  margin-top: 0.65rem;
  color: var(--text-secondary);
  font-size: 0.78rem;
  line-height: 1.7;
}

.nr-operation-environment {
  margin-top: 0.9rem;
  color: var(--text-secondary);
  font-size: 0.68rem;
}

.nr-operation-environment > span {
  color: var(--color-secondary);
}

.nr-operation-tags {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.8rem;
}

.nr-operation-tags li {
  border: 1px solid var(--border-color);
  padding: 0.3rem 0.45rem;
  color: var(--text-secondary);
  font-size: 0.58rem;
}

.nr-project-carousel {
  margin-top: 0.8rem;
}

.nr-gallery-disclosure {
  margin-top: 1rem;
  border-top: 1px solid var(--border-color);
  color: var(--color-primary);
}

.nr-gallery-disclosure > summary {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding-top: 0.8rem;
  cursor: pointer;
  font-size: 0.7rem;
  list-style: none;
}

.nr-gallery-disclosure > summary::-webkit-details-marker {
  display: none;
}

.nr-gallery-disclosure > summary::after {
  content: '+';
  margin-left: auto;
  color: var(--color-primary);
  font-size: 1rem;
}

.nr-gallery-disclosure[open] > summary::after {
  content: '−';
}

.nr-gallery-count {
  color: var(--text-secondary);
}

.nr-carousel-stage {
  position: relative;
  display: grid;
  min-height: 220px;
  height: clamp(220px, 30vw, 350px);
  place-items: center;
  overflow: hidden;
  border: 1px solid var(--border-color);
  background: var(--bg-primary);
}

.nr-carousel-stage img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.nr-carousel-arrow {
  position: absolute;
  top: 50%;
  display: grid;
  width: 2.4rem;
  height: 2.4rem;
  place-items: center;
  transform: translateY(-50%);
  border: 1px solid var(--border-color);
  border-radius: 50%;
  background: rgb(11 18 32 / 88%);
  color: var(--color-primary);
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.nr-carousel-arrow:hover,
.nr-carousel-arrow:focus-visible {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: var(--bg-primary);
}

.nr-carousel-arrow svg {
  width: 1.25rem;
  height: 1.25rem;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}

.nr-carousel-arrow-left {
  left: 0.65rem;
}

.nr-carousel-arrow-right {
  right: 0.65rem;
}

.nr-carousel-footer {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.55rem;
  color: var(--text-secondary);
  font-size: 0.58rem;
}

.nr-text-button {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 0.6rem;
  color: var(--color-primary);
  font-size: 0.65rem;
  text-align: left;
}

.nr-text-button:hover {
  color: var(--color-hover);
}

.nr-text-button > span {
  font-size: 1rem;
}

.nr-empty-state {
  padding: clamp(1.5rem, 5vw, 3rem);
}

.nr-empty-index {
  color: var(--color-secondary);
  font-size: 0.65rem;
}

.nr-empty-state h3 {
  margin-top: 1.2rem;
  color: var(--text-primary);
  font-size: 1.15rem;
  font-weight: 700;
}

.nr-empty-state p {
  max-width: 46rem;
  margin-top: 0.55rem;
  color: var(--text-secondary);
  font-size: 0.875rem;
  line-height: 1.8;
}

.nr-awards {
  display: grid;
  gap: 1rem;
}

.nr-award {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.9rem;
  overflow: hidden;
  border: 1px solid var(--border-color);
  padding: 1.2rem;
  background:
    linear-gradient(125deg, rgb(20 34 53 / 96%), rgb(17 28 46 / 88%));
}

.nr-award-number {
  color: var(--color-secondary);
  font-size: 0.65rem;
}

.nr-award-content {
  min-width: 0;
  padding-right: 3rem;
}

.nr-award .nr-eyebrow {
  margin-bottom: 0.55rem;
  font-size: 0.58rem;
}

.nr-award h3 {
  font-size: 1.25rem;
}

.nr-award-placement {
  margin-top: 0.45rem;
  color: var(--color-primary);
  font-size: 0.78rem;
  font-weight: 700;
}

.nr-award .nr-text-button {
  margin-top: 1rem;
}

.nr-award-note {
  margin-top: 0.75rem;
  color: var(--text-secondary);
  font-size: 0.68rem;
  line-height: 1.7;
}

.nr-award-seal {
  position: absolute;
  top: 1rem;
  right: 1rem;
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  place-content: center;
  border: 1px solid rgb(0 214 143 / 45%);
  border-radius: 50%;
  color: var(--color-secondary);
  font-size: 0.8rem;
  font-weight: 700;
  text-align: center;
}

.nr-award-seal span {
  font-size: 0.42rem;
}

.nr-timeline {
  position: relative;
  display: grid;
  gap: 1rem;
}

.nr-timeline::before {
  position: absolute;
  top: 0.8rem;
  bottom: 0.8rem;
  left: 1.1rem;
  width: 1px;
  background: var(--border-color);
  content: "";
}

.nr-timeline-entry {
  position: relative;
  display: grid;
  grid-template-columns: 2.3rem 1fr;
  gap: 0.9rem;
}

.nr-timeline-marker {
  z-index: 1;
  display: grid;
  width: 2.3rem;
  height: 2.3rem;
  place-items: center;
  border: 1px solid var(--color-primary);
  border-radius: 50%;
  background: var(--bg-primary);
  color: var(--color-primary);
  font-size: 0.58rem;
}

.nr-timeline-card {
  display: block;
  width: 100%;
  border: 1px solid var(--border-color);
  padding: 1rem;
  background: var(--bg-card);
  color: inherit;
  font: inherit;
  transition: border-color 0.2s ease;
}

.nr-timeline-card:hover {
  border-color: var(--color-primary);
}

.nr-timeline-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.7rem;
  margin-bottom: 0.75rem;
  color: var(--color-secondary);
  font-size: 0.63rem;
}

.nr-timeline-card h3 {
  font-size: 1.25rem;
}

.nr-timeline-card > p {
  margin-top: 0.35rem;
  color: var(--text-secondary);
  font-size: 0.875rem;
}

.nr-timeline-action {
  display: flex;
  justify-content: space-between;
  margin-top: 0.9rem;
  color: var(--color-primary);
  font-size: 0.62rem;
}

.nr-timeline-action > span {
  font-size: 0.9rem;
}

.nr-timeline-detail {
  display: block;
  margin-top: 0.8rem;
  border-top: 1px solid var(--border-color);
  padding-top: 0.7rem;
  color: var(--text-secondary);
  font-size: 0.68rem;
  line-height: 1.7;
}

.nr-timeline-card .nr-status i {
  width: 0.34rem;
  height: 0.34rem;
}

.nr-timeline + .nr-muted-note {
  margin-left: 3.2rem;
}

.nr-contact-layout {
  display: grid;
  gap: 1.2rem;
}

.nr-contact-form,
.nr-contact-aside {
  display: grid;
  gap: 1rem;
  border: 1px solid var(--border-color);
  padding: clamp(1rem, 3vw, 1.5rem);
  background: var(--bg-card);
}

.nr-contact-form h3 {
  margin-bottom: 0.25rem;
  color: var(--text-primary);
  font-size: 1rem;
  font-weight: 700;
}

.nr-contact-form label {
  display: grid;
  gap: 0.45rem;
}

.nr-contact-form label > span {
  color: var(--color-primary);
  font-size: 0.75rem;
}

.nr-contact-form input,
.nr-contact-form textarea {
  width: 100%;
  border: 1px solid var(--border-color);
  border-radius: 0;
  padding: 0.75rem;
  background: var(--bg-primary);
  color: var(--text-primary);
  font: inherit;
  font-size: 0.875rem;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.nr-contact-form input::placeholder,
.nr-contact-form textarea::placeholder {
  color: #70839a;
}

.nr-contact-form input:focus,
.nr-contact-form textarea:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px rgb(0 217 255 / 10%);
}

.nr-contact-form textarea {
  resize: vertical;
}

.nr-form-grid {
  display: grid;
  gap: 1rem;
}

.nr-contact-form .nr-button {
  justify-self: start;
}

.nr-form-status {
  font-size: 0.875rem;
  line-height: 1.6;
}

.nr-form-status.is-success {
  color: var(--color-secondary);
}

.nr-form-status.is-error {
  color: #fda4af;
}

.nr-contact-aside {
  align-content: start;
}

.nr-contact-aside > .nr-eyebrow {
  margin-bottom: 0.3rem;
}

.nr-contact-link {
  display: grid;
  gap: 0.35rem;
  border-bottom: 1px solid var(--border-color);
  padding-block: 0.9rem;
}

.nr-contact-link > span:first-child {
  color: var(--text-secondary);
  font-size: 0.63rem;
}

.nr-contact-link > span:last-child {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  color: var(--text-primary);
  font-size: 0.72rem;
  overflow-wrap: anywhere;
}

.nr-contact-link i {
  flex-shrink: 0;
  color: var(--color-primary);
  font-style: normal;
}

.nr-contact-link:hover > span:last-child {
  color: var(--color-primary);
}

.nr-reveal {
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.65s ease, transform 0.65s ease;
}

.nr-reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.hacker-mode :focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}

@keyframes network-flow {
  to { stroke-dashoffset: -44; }
}

@keyframes node-orbit {
  to { transform: rotate(360deg); }
}

@keyframes scan {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(430%); }
}

@keyframes scroll-cue {
  0% { opacity: 0; transform: translateY(0); }
  30% { opacity: 1; }
  100% { opacity: 0; transform: translateY(10px); }
}

@media (min-width: 700px) {
  .nr-certificate {
    grid-template-columns: 0.65fr 1.35fr;
    align-items: center;
  }

  .nr-capability-layout {
    grid-template-columns: minmax(230px, 0.7fr) 1.3fr;
  }

  .nr-tool-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .nr-operation-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .nr-awards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }


  .nr-form-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .nr-contact-layout {
    grid-template-columns: 1.35fr 0.65fr;
    align-items: start;
  }

}

@media (max-width: 699px) {
  .nr-hero {
    min-height: auto;
    padding-bottom: 5.5rem;
  }

  .nr-scroll-cue {
    bottom: 1rem;
  }

  .nr-investigation {
    min-height: 260px;
  }

  .nr-award-content {
    padding-right: 2.4rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hacker-mode *,
  .hacker-mode *::before,
  .hacker-mode *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  .nr-reveal {
    opacity: 1;
    transform: none;
  }
}
</style>
