<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  targetDate: {
    type: [String, Number, Date],
    default: () => new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
  },
  title: {
    type: String,
    default: 'Αντίστροφη μέτρηση μέχρι το λαϊβ'
  }
})

const now = ref(Date.now())
let timerId: ReturnType<typeof setInterval> | undefined

const targetMs = computed(() => new Date(props.targetDate).getTime())
const remainingMs = computed(() => Math.max(0, targetMs.value - now.value))
const isFinished = computed(() => remainingMs.value === 0)

const pad = (n: number) => String(Math.floor(n)).padStart(2, '0')

const units = computed(() => {
  const totalSec = Math.floor(remainingMs.value / 1000)
  const days = Math.floor(totalSec / 86400)
  const hours = Math.floor((totalSec % 86400) / 3600)
  const minutes = Math.floor((totalSec % 3600) / 60)
  const seconds = totalSec % 60

  return [
    { label: 'DAYS', value: pad(days) },
    { label: 'HOURS', value: pad(hours) },
    { label: 'MINUTES', value: pad(minutes) },
    { label: 'SECONDS', value: pad(seconds) }
  ]
})

onMounted(() => {
  timerId = setInterval(() => {
    now.value = Date.now()
    if (remainingMs.value === 0) clearInterval(timerId)
  }, 250)
})

onUnmounted(() => {
  if (timerId) clearInterval(timerId)
})
</script>

<template>
  <section class="epic-countdown" :class="{ 'is-done': isFinished }">
    <p class="eyebrow">{{ title }}</p>

    <div v-if="!isFinished" class="grid">
      <div v-for="unit in units" :key="unit.label" class="card">
        <span class="value">{{ unit.value }}</span>
        <span class="label">{{ unit.label }}</span>
      </div>
    </div>

    <div v-else class="finished">EVENT LIVE</div>
  </section>
</template>

<style scoped>
.epic-countdown {
  display: grid;
  gap: 1.5rem;
  justify-items: center;
  padding: 2.5rem 1.5rem;
  margin-inline: 1rem;
  background: radial-gradient(circle at top, #D5AD41, #09090ba2 75%);
  color: #f8fafc;
  border-radius: 1rem;
  border: 1px solid rgba(249, 252, 106, 0.432);
  box-shadow: 0 0 40px rgba(218, 229, 70, 0.329);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.eyebrow {
  margin: 0;
  letter-spacing: 0.25em;
  font-size: 0.85rem;
  text-align: center;
  color: #a5fcb8;
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.9rem;
  width: 100%;
  max-width: 540px;
}

.card {
  display: grid;
  justify-items: center;
  gap: 0.35rem;
  padding: 1rem 0.5rem;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(255, 242, 59, 0.4);
  border-radius: 0.75rem;
  box-shadow: inset 0 0 18px rgba(99, 102, 241, 0.15);
}

.value {
  font-size: clamp(1.75rem, 5vw, 3rem);
  font-weight: 800;
  line-height: 1;
  color: #ffffff;
  text-shadow: 0 0 16px rgba(250, 253, 53, 0.8);
}

.label {
  font-size: 0.7rem;
  letter-spacing: 0.15em;
  color: #94a3b8;
}

.finished {
  font-size: clamp(1.75rem, 5vw, 2.75rem);
  font-weight: 900;
  letter-spacing: 0.2em;
  color: #34d399;
  text-shadow: 0 0 20px rgba(211, 187, 52, 0.7);
}

/* phones: tighter spacing for cards */
@media (max-width: 480px) {
  .epic-countdown { padding: 1.5rem 0.75rem; gap: 1rem; }
  .grid { gap: 0.5rem; }
  .card { padding: 0.75rem 0.25rem; }
  .label { font-size: 0.6rem; letter-spacing: 0.05em; }
}
</style>