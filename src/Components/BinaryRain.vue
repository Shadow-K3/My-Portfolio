<template>
  <canvas ref="canvas" class="nr-binary-rain" aria-hidden="true"></canvas>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'

const canvas = ref(null)
const characters = []
let context
let frameId = 0
let resizeObserver
let lastFrameTime = 0
let reducedMotion = false
let motionQuery

const frameInterval = 1000 / 30
const glyphSize = 14
const columnGap = 36

const createCharacters = (width, height) => {
  const gap = width < 640 ? 58 : width < 1024 ? 44 : columnGap
  const count = Math.ceil(width / gap)
  characters.length = 0

  for (let index = 0; index < count; index += 1) {
    characters.push({
      x: index * gap + Math.random() * gap,
      y: Math.random() * height,
      speed: 18 + Math.random() * 38,
      value: Math.random() < 0.5 ? '0' : '1',
      alpha: 0.1 + Math.random() * 0.25,
      color: Math.random() < 0.28 ? '#00D68F' : '#00D9FF',
      bright: Math.random() > 0.9,
    })
  }
}

const resizeCanvas = () => {
  const element = canvas.value
  if (!element || !context) return

  const { width, height } = element.getBoundingClientRect()
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
  element.width = Math.round(width * pixelRatio)
  element.height = Math.round(height * pixelRatio)
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
  createCharacters(width, height)
  drawFrame(0, false)
}

const drawFrame = (deltaSeconds, animate) => {
  const element = canvas.value
  if (!element || !context) return

  const { width, height } = element.getBoundingClientRect()
  context.clearRect(0, 0, width, height)
  context.font = `${glyphSize}px ui-monospace, SFMono-Regular, Menlo, monospace`
  context.textBaseline = 'top'

  for (const character of characters) {
    if (animate) {
      character.y += character.speed * deltaSeconds
      if (character.y > height + glyphSize) {
        character.y = -glyphSize * (1 + Math.random() * 10)
        character.value = Math.random() < 0.5 ? '0' : '1'
        character.alpha = 0.1 + Math.random() * 0.25
        character.color = Math.random() < 0.28 ? '#00D68F' : '#00D9FF'
        character.bright = Math.random() > 0.9
      }
    }

    context.globalAlpha = character.bright ? 0.65 : character.alpha
    context.fillStyle = character.color
    context.fillText(character.value, character.x, character.y)
  }

  context.globalAlpha = 1
}

const animate = (time) => {
  if (reducedMotion) return

  if (time - lastFrameTime >= frameInterval) {
    const deltaSeconds = lastFrameTime ? Math.min((time - lastFrameTime) / 1000, 0.05) : 0
    lastFrameTime = time
    drawFrame(deltaSeconds, true)
  }

  frameId = window.requestAnimationFrame(animate)
}

const updateMotionPreference = () => {
  reducedMotion = motionQuery.matches
  window.cancelAnimationFrame(frameId)
  frameId = 0

  if (reducedMotion) {
    drawFrame(0, false)
  } else {
    lastFrameTime = 0
    frameId = window.requestAnimationFrame(animate)
  }
}

onMounted(() => {
  context = canvas.value?.getContext('2d')
  if (!context) return

  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  resizeObserver = new ResizeObserver(resizeCanvas)
  resizeObserver.observe(canvas.value.parentElement)
  window.addEventListener('resize', resizeCanvas)
  motionQuery.addEventListener('change', updateMotionPreference)
  resizeCanvas()
  updateMotionPreference()
})

onBeforeUnmount(() => {
  window.cancelAnimationFrame(frameId)
  window.removeEventListener('resize', resizeCanvas)
  motionQuery?.removeEventListener('change', updateMotionPreference)
  resizeObserver?.disconnect()
})
</script>
