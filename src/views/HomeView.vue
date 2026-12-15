
<script setup>
// Import fotografie, ktorú použijeme ako pozadie úvodnej sekcie
import heroImage from '../assets/images/hero-mystery.jpg'
</script>

<template>
  <main>
    <!-- Úvodná sekcia stránky -->
    <section class="hero">

      <!-- Obrázok na pozadí -->
      <img
        :src="heroImage"
        alt="Tajomné staroveké ruiny zahalené v hmle"
        class="hero-image"
      />

      <!-- Obsah úvodnej sekcie -->
      <div class="hero-content">

        <p class="hero-subtitle">
          AN ATLAS OF THE UNKNOWN
        </p>

        <h1>
          THE WORLD IS FULL OF
          <span>SECRETS.</span>
        </h1>

        <p class="hero-description">
          Discover forgotten places, ancient mysteries and
          extraordinary locations hidden across our planet.
        </p>

        <a href="#discover" class="hero-button">
          START EXPLORING
          <span>→</span>
        </a>

      </div>

      <!-- Informácia v spodnej časti fotografie -->
      <div class="hero-bottom">
        <span>DISCOVER THE UNKNOWN</span>
        <span>01 — 06</span>
      </div>

    </section>

    <!-- Úvod do ďalšieho obsahu -->
    <section id="discover" class="discover-section">

      <p class="section-subtitle">01 / DISCOVER</p>

      <h2>Places beyond imagination.</h2>

      <p class="section-description">
        Explore extraordinary locations, uncover forgotten stories
        and discover places that most people will never see.
      </p>

    </section>

  </main>
</template>

<style scoped>
/* HERO SECTION */

.hero {
  position: relative;
  min-height: 650px;
  height: calc(100vh - 83px);
  display: flex;
  align-items: center;
  overflow: hidden;
  background-color: #101312;
}

/* Fotografia na pozadí */

.hero-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

/* Tmavá vrstva cez fotografiu */

.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(16, 19, 18, 0.95) 0%,
    rgba(16, 19, 18, 0.65) 45%,
    rgba(16, 19, 18, 0.15) 100%
  );
}

/* Obsah hero sekcie */

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 850px;
  padding: 0 10%;
}

.hero-subtitle {
  color: #b8a477;
  font-size: 13px;
  letter-spacing: 4px;
  margin-bottom: 25px;
}

.hero-content h1 {
  font-family: 'Cormorant Garamond', serif;
  color: #f1f0e8;
  font-size: clamp(42px, 6vw, 82px);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: 1px;
  margin-bottom: 25px;
}

.hero-content h1 span {
  display: block;
  color: #b8a477;
}

.hero-description {
  max-width: 520px;
  color: #d0d0c8;
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 35px;
}

/* Tlačidlo */

.hero-button {
  display: inline-flex;
  align-items: center;
  gap: 25px;
  padding: 16px 23px;
  border: 1px solid #b8a477;
  color: #f1f0e8;
  font-size: 12px;
  letter-spacing: 2px;
  transition: background-color 0.3s, color 0.3s;
}

.hero-button:hover {
  background-color: #b8a477;
  color: #101312;
}

.hero-button span {
  font-size: 20px;
}

/* Spodná časť hero sekcie */

.hero-bottom {
  position: absolute;
  z-index: 1;
  bottom: 30px;
  left: 6%;
  right: 6%;
  display: flex;
  justify-content: space-between;
  color: #b8a477;
  font-size: 11px;
  letter-spacing: 2px;
}

/* DISCOVER SECTION */

.discover-section {
  padding: 110px 10%;
  background-color: #101312;
  text-align: center;
}

.section-subtitle {
  color: #b8a477;
  font-size: 12px;
  letter-spacing: 3px;
  margin-bottom: 20px;
}

.discover-section h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(35px, 5vw, 55px);
  font-weight: 500;
  color: #f1f0e8;
  margin-bottom: 20px;
}

.section-description {
  max-width: 600px;
  margin: 0 auto;
  color: #858b85;
  font-size: 15px;
  line-height: 1.8;
}

/* RESPONSIVE DESIGN */

@media (max-width: 768px) {
  .hero {
    min-height: 600px;
    height: calc(100vh - 80px);
  }

  .hero-content {
    padding: 0 7%;
  }

  .hero-content h1 {
    font-size: clamp(40px, 10vw, 60px);
  }

  .hero-description {
    font-size: 14px;
  }

  .discover-section {
    padding: 75px 7%;
  }
}
</style>
