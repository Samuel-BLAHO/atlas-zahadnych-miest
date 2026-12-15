
<script setup>
import LocationCard from './LocationCard.vue'

import { locations } from '../data/locations'
</script>

<template>
  <section class="featured-section">

    <div class="section-header">
      <div>
        <p class="section-subtitle">
          02 / FEATURED LOCATIONS
        </p>

        <h2>
          Discover the extraordinary.
        </h2>
      </div>

      <p class="section-description">
        Four places. Four different stories.
        Endless mysteries.
      </p>
    </div>

    <div class="location-grid">

      <LocationCard
        v-for="location in locations"
        :key="location.id"
        :location="location"
      />

    </div>

  </section>
</template>

<style scoped>
.featured-section {
  padding: 90px 6%;
  background-color: #101312;
}


.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 30px;
  margin-bottom: 40px;
}

.section-subtitle {
  color: #b8a477;
  font-size: 12px;
  letter-spacing: 3px;
  margin-bottom: 18px;
}

.section-header h2 {
  color: #f1f0e8;
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(35px, 5vw, 52px);
  font-weight: 500;
}

.section-description {
  max-width: 280px;
  color: #858b85;
  font-size: 13px;
  line-height: 1.8;
  padding-bottom: 7px;
}



.location-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;
}



@media (max-width: 1100px) {
  .location-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 650px) {
  .featured-section {
    padding: 65px 6%;
  }

  .section-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .location-grid {
    grid-template-columns: 1fr;
  }
}
</style>
