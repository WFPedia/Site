<template>
  <div class="particles-container" aria-hidden="true">
    <canvas ref="canvasRef" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const props = withDefaults(defineProps<{ quantity?: number, staticity?: number, ease?: number }>(), {
  quantity: 30, staticity: 50, ease: 50,
})
const canvasRef = ref<HTMLCanvasElement>()
let dispose: (() => void) | undefined

onMounted(() => {
  const canvas = canvasRef.value!
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const light = () => !document.documentElement.classList.contains('dark')
  let width = 0, height = 0, frame = 0, last = 0
  let mouseX = 0, mouseY = 0
  function createCircle() {
    return {
      x: Math.random() * width, y: Math.random() * height,
      size: Math.random() * 2 + 1, alpha: Math.random() * 0.6 + 0.1,
      dx: (Math.random() - 0.5) * 0.2, dy: (Math.random() - 0.5) * 0.2,
      magnetism: 0.1 + Math.random() * 4, translateX: 0, translateY: 0,
    }
  }
  let circles: ReturnType<typeof createCircle>[] = []
  function paint(now: number) {
    // Match the original drift at 60 Hz, including on high refresh rate displays.
    const step = last && !motion.matches ? Math.min(3, (now - last) * 0.06) : 0
    last = now
    const ease = 1 - Math.pow(1 - 1 / props.ease, step)
    ctx!.clearRect(0, 0, width, height)
    ctx!.fillStyle = light() ? 'rgba(60,60,66,.35)' : '#fff'
    circles.forEach((circle, i) => {
      circle.x += circle.dx * step
      circle.y += circle.dy * step
      circle.translateX += (mouseX * circle.magnetism / props.staticity - circle.translateX) * ease
      circle.translateY += (mouseY * circle.magnetism / props.staticity - circle.translateY) * ease
      const x = circle.x + circle.translateX
      const y = circle.y + circle.translateY
      const edge = Math.min(x, width - x, y, height - y) - circle.size
      if (edge < -circle.size * 2) {
        circles[i] = createCircle()
        return
      }
      ctx!.globalAlpha = circle.alpha * Math.max(0, Math.min(1, edge / 20))
      ctx!.beginPath()
      ctx!.arc(x, y, circle.size, 0, Math.PI * 2)
      ctx!.fill()
    })
    if (!motion.matches && !document.hidden) frame = requestAnimationFrame(paint)
  }
  function restart() {
    cancelAnimationFrame(frame)
    last = 0
    if (!document.hidden) paint(performance.now())
  }
  function resize() {
    width = canvas.clientWidth
    height = canvas.clientHeight
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0)
    // Only draw one viewport. Keep the density of the old full-page canvas.
    const count = Math.min(props.quantity, Math.max(8, Math.round(width * height / 73000)))
    circles = Array.from({ length: count }, createCircle)
    restart()
  }
  function move(event: MouseEvent) {
    mouseX = event.clientX - width / 2
    mouseY = event.clientY - height / 2
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  const theme = new MutationObserver(restart)
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  window.addEventListener('mousemove', move, { passive: true })
  document.addEventListener('visibilitychange', restart)
  motion.addEventListener('change', restart)
  dispose = () => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    theme.disconnect()
    window.removeEventListener('mousemove', move)
    document.removeEventListener('visibilitychange', restart)
    motion.removeEventListener('change', restart)
  }
})
onUnmounted(() => dispose?.())
</script>

<style scoped>
.particles-container { position: fixed; inset: 0; pointer-events: none; overflow: hidden; }
canvas { display: block; width: 100%; height: 100%; }
</style>
