
<script setup>
import WorldMap from '../components/WorldMap.vue'
import { locations } from '../data/locations'
</script>

<template>
  <main class="map-page">

    <section class="map-hero">
      <p class="section-label">THE WORLD OF MYSTERY</p>

      <h1>
        Explore the <span>unknown.</span>
      </h1>

      <p>
        Discover extraordinary places scattered
        across every corner of our planet.
      </p>
    </section>

    <section class="map-content">

      <div class="map-heading">
        <div>
          <p class="section-label">GLOBAL ATLAS</p>
          <h2>World Map</h2>
        </div>

        <p class="location-count">
          {{ locations.length }} LOCATIONS MAPPED
        </p>
      </div>

      <WorldMap />

      <div class="map-instructions">
        <span class="map-dot"></span>
        <p>SELECT A GOLD MARKER TO DISCOVER A LOCATION</p>
      </div>

    </section>

  </main>
</template>

<style scoped>
.map-page {
  min-height: 100vh;
  background: #101312;
  color: #f1f0e8;
}

.map-hero {
  padding: 100px 8% 75px;
  text-align: center;
  background: linear-gradient(180deg, #171e1a, #101312);
}

.section-label {
  color: #b8a477;
  font-size: 11px;
  letter-spacing: 3px;
  margin-bottom: 20px;
}

.map-hero h1 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(45px, 6vw, 75px);
  font-weight: 500;
  margin-bottom: 20px;
}

.map-hero h1 span {
  color: #b8a477;
}

.map-hero > p:last-child {
  color: #858b85;
  font-size: 14px;
  line-height: 1.8;
}

.map-content {
  padding: 60px 6% 100px;
}

.map-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 30px;
}

.map-heading h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 42px;
  font-weight: 500;
}

.location-count {
  color: #b8a477;
  font-size: 11px;
  letter-spacing: 2px;
  padding-bottom: 8px;
}

.map-instructions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 20px;
}

.map-instructions p {
  color: #858b85;
  font-size: 10px;
  letter-spacing: 1.5px;
}

.map-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #b8a477;
  box-shadow: 0 0 10px rgba(184, 164, 119, 0.5);
}

@media (max-width: 600px) {
  .map-hero {
    padding: 75px 7%;
  }

  .map-content {
    padding: 45px 5% 70px;
  }

  .map-heading {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
