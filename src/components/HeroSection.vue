<template>
  <section class="hero">
    <div class="hero-glow"></div>
    <div class="hero-particles">
      <span v-for="i in 8" :key="i" class="particle" :style="`--i:${i}`"></span>
    </div>
    <div class="hero-content">
      <div class="hero-badge">FIFA WORLD CUP 2026</div>
      <h1 class="hero-title">
        あなたのW杯、<br>あなたの時間で
      </h1>
      <p class="hero-sub">
        生活リズムに合わせた視聴方法を自動提案。<br>見逃したくない試合を、あなたのスケジュールで。
      </p>
      <a href="#schedule" class="hero-cta">
        スケジュール作成を始める
        <span class="cta-arrow">↓</span>
      </a>
    </div>
    <div class="hero-scroll-hint">
      <span>SCROLL</span>
      <span class="scroll-line"></span>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 50% 0%, rgba(127, 191, 255, 0.09) 0%, transparent 50%),
    radial-gradient(ellipse at 85% 90%, rgba(60, 30, 80, 0.6) 0%, transparent 45%),
    radial-gradient(ellipse at 15% 80%, rgba(60, 30, 80, 0.4) 0%, transparent 40%),
    linear-gradient(170deg, #0d0208 0%, #1a0510 20%, #2d0820 50%, #3d0a22 75%, #4a0a28 100%);
}

/* スタジアムライン効果 */
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    -55deg,
    transparent,
    transparent 120px,
    rgba(127, 191, 255, 0.022) 120px,
    rgba(127, 191, 255, 0.022) 121px
  );
  pointer-events: none;
}

.hero-glow {
  position: absolute;
  top: -20%;
  left: 50%;
  transform: translateX(-50%);
  width: 700px;
  height: 450px;
  background: radial-gradient(ellipse, rgba(127, 191, 255, 0.08) 0%, transparent 70%);
  pointer-events: none;
  animation: glowPulse 4s ease-in-out infinite;
}

@keyframes glowPulse {
  0%, 100% { opacity: 0.7; transform: translateX(-50%) scale(1); }
  50%       { opacity: 1;   transform: translateX(-50%) scale(1.08); }
}

/* Floating particles */
.hero-particles {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.particle {
  position: absolute;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--wc-accent);
  opacity: 0;
  animation: floatParticle calc(6s + var(--i) * 1.2s) ease-in-out infinite;
  animation-delay: calc(var(--i) * 0.8s);
  left: calc(10% + var(--i) * 11%);
  bottom: 20%;
}

@keyframes floatParticle {
  0%   { opacity: 0; transform: translateY(0) scale(1); }
  20%  { opacity: 0.6; }
  80%  { opacity: 0.2; }
  100% { opacity: 0; transform: translateY(-60vh) scale(0.5); }
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 120px 24px 80px;
  max-width: 760px;
}

.hero-badge {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--wc-sky);
  border: 1px solid rgba(127, 191, 255, 0.45);
  padding: 7px 18px;
  border-radius: 100px;
  margin-bottom: 32px;
  animation: fadeSlideDown 0.6s ease-out 0.1s both;
  box-shadow: 0 0 20px rgba(127, 191, 255, 0.1);
}

.hero-title {
  font-size: clamp(2.6rem, 6.5vw, 4.8rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.025em;
  color: var(--wc-white);
  margin-bottom: 28px;
  animation: fadeSlideDown 0.7s ease-out 0.25s both;
}

.hero-sub {
  font-size: 1.05rem;
  color: rgba(255, 255, 255, 0.68);
  line-height: 1.75;
  margin-bottom: 52px;
  animation: fadeSlideDown 0.6s ease-out 0.4s both;
}

/* CTA button */
.hero-cta {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: var(--wc-sky);
  color: #0d0d18;
  font-weight: 800;
  font-size: 1rem;
  padding: 17px 40px;
  border-radius: 10px;
  text-decoration: none;
  letter-spacing: 0.02em;
  position: relative;
  overflow: hidden;
  transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1);
  animation: fadeSlideUp 0.6s ease-out 0.55s both;
  box-shadow: 0 4px 20px rgba(127, 191, 255, 0.35);
}

/* Shimmer on CTA */
.hero-cta::before {
  content: '';
  position: absolute;
  top: 0;
  left: -70%;
  width: 55%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  animation: shimmerSlide 2.8s ease-in-out infinite 1.5s;
  pointer-events: none;
}

.hero-cta:hover {
  background: var(--wc-sky-bright);
  transform: translateY(-3px);
  box-shadow: 0 14px 36px rgba(127, 191, 255, 0.4);
  color: #0d0d18;
}

.cta-arrow {
  font-size: 1.15rem;
  transition: transform 0.2s;
}

.hero-cta:hover .cta-arrow {
  transform: translateY(4px);
}

/* Scroll hint */
.hero-scroll-hint {
  position: absolute;
  bottom: 36px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  z-index: 2;
  animation: fadeIn 1s ease-out 1.2s both;
}

.hero-scroll-hint span:first-child {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: rgba(255, 255, 255, 0.35);
}

.scroll-line {
  display: block;
  width: 1px;
  height: 40px;
  background: linear-gradient(180deg, rgba(127, 191, 255, 0.6) 0%, transparent 100%);
  animation: scrollPulse 2s ease-in-out infinite;
}
</style>
