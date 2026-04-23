<script setup lang="ts">
import { onMounted, ref } from 'vue'
import AppIcon, { type AppIconName } from './ui/AppIcon.vue'

const steps = [
  {
    iconName: 'clock' as AppIconName,
    num: '1',
    title: '時間を入力',
    desc: '起床・出発・帰宅の時間を登録。あなたの生活リズムをもとに視聴可能な時間帯を自動算出します。',
  },
  {
    iconName: 'flag' as AppIconName,
    num: '2',
    title: 'チームを選択',
    desc: '応援したい国を最大48カ国から選択。注目チームの試合をスケジュール上で優先表示します。',
  },
  {
    iconName: 'calendar' as AppIconName,
    num: '3',
    title: 'スケジュール完成',
    desc: 'あなたの時間帯にフィットした試合一覧をカレンダー形式で自動生成。見逃しゼロへ。',
  },
] as const

const sectionRef = ref<HTMLElement>()

onMounted(() => {
  const cards = sectionRef.value?.querySelectorAll('.step-card') ?? []
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible')
          observer.unobserve(e.target)
        }
      })
    },
    { threshold: 0.2 },
  )
  cards.forEach((card, i) => {
    ;(card as HTMLElement).style.transitionDelay = `${i * 0.13}s`
    observer.observe(card)
  })
})
</script>

<template>
  <section id="how" class="how-section" ref="sectionRef">
    <div class="section-inner">
      <p class="section-label">HOW IT WORKS</p>
      <h2 class="section-title">3ステップで完成</h2>
      <div class="steps-grid">
        <div v-for="s in steps" :key="s.num" class="step-card">
          <div class="step-icon-wrap">
            <AppIcon :name="s.iconName" class="step-icon" />
          </div>
          <p class="step-num">STEP {{ s.num }}</p>
          <h3 class="step-title">{{ s.title }}</h3>
          <p class="step-desc">{{ s.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.how-section {
  background: var(--wc-claret-dark);
  padding: 100px 24px;
}

.section-inner {
  max-width: 1040px;
  margin: 0 auto;
  text-align: center;
}

.section-label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: var(--wc-sky);
  margin-bottom: 10px;
  animation: fadeIn 0.5s ease-out both;
}

.section-title {
  font-size: clamp(1.8rem, 3.5vw, 2.6rem);
  font-weight: 800;
  color: var(--wc-white);
  margin-bottom: 60px;
  letter-spacing: -0.015em;
  animation: fadeSlideDown 0.5s ease-out 0.1s both;
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

@media (max-width: 768px) {
  .steps-grid {
    grid-template-columns: 1fr;
    max-width: 380px;
    margin: 0 auto;
  }
}

/* Scroll-reveal state */
.step-card {
  background: #fff;
  border-radius: 18px;
  padding: 40px 28px 36px;
  text-align: center;
  position: relative;
  overflow: hidden;
  /* Initial hidden state */
  opacity: 0;
  transform: translateY(32px);
  transition:
    opacity 0.55s ease-out,
    transform 0.55s cubic-bezier(0.34, 1.1, 0.64, 1),
    box-shadow 0.3s,
    border-color 0.3s;
  border: 1.5px solid transparent;
}

.step-card.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.step-card:hover {
  transform: translateY(-8px) scale(1.01);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.13);
  border-color: rgba(127, 191, 255, 0.45);
}

/* Top accent line on hover */
.step-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--wc-accent), var(--wc-sky-bright));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s ease-out;
  border-radius: 18px 18px 0 0;
}

.step-card:hover::before {
  transform: scaleX(1);
}

.step-icon-wrap {
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, rgba(127, 191, 255, 0.12), rgba(127, 191, 255, 0.22));
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 18px;
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s;
  border: 1.5px solid rgba(127, 191, 255, 0.2);
}

.step-card:hover .step-icon-wrap {
  transform: scale(1.12) rotate(-5deg);
  background: linear-gradient(135deg, rgba(127, 191, 255, 0.2), rgba(127, 191, 255, 0.35));
}

.step-icon {
  width: 28px;
  height: 28px;
  color: var(--wc-accent);
}

.step-num {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--wc-sky-dark);
  margin-bottom: 10px;
}

.step-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: #111;
  margin-bottom: 14px;
}

.step-desc {
  font-size: 0.875rem;
  color: rgba(31, 41, 55, 0.6);
  line-height: 1.7;
}
</style>
