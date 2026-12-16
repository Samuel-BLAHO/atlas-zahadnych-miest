
<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { locations } from '../data/locations'
import { useCollectionStore } from '../stores/collection'

const collectionStore = useCollectionStore()

const route = useRoute()

const location = computed(() => {
  return locations.find(item => item.slug === route.params.slug)
})
</script>

<template>
  <main v-if="location" class="detail-page">

    <section class="detail-hero">
      <img
        :src="location.image"
        :alt="location.name"
        class="detail-image"
      />

      <div class="detail-overlay"></div>

      <div class="detail-hero-content">
        <p class="detail-category">
          {{ location.country }} · {{ location.category }}
        </p>

        <h1>{{ location.name }}</h1>

        <p class="detail-subtitle">
          {{ location.subtitle }}
        </p>

        <button
            class="save-button"
            type="button"
            @click="collectionStore.toggleLocation(location)"
            >
            <span>
              {{ collectionStore.isSaved(location.slug)
                ? 'REMOVE FROM MY COLLECTION'
                : 'SAVE TO MY COLLECTION'
              }}
            </span>

            <span>
                {{ collectionStore.isSaved(location.slug) ? '✓' : '＋' }}
            </span>
        </button>
      </div>
    </section>

    <section class="detail-content">

      <RouterLink to="/explore" class="back-link">
        ← BACK TO EXPLORE
      </RouterLink>

      <div class="detail-description">
        <div>
          <p class="section-label">THE STORY BEHIND THE PLACE</p>
          <h2>Discover the mystery.</h2>
        </div>

        <p class="long-description">
          {{ location.longDescription }}
        </p>
      </div>

      <div class="facts-section">
        <p class="section-label">DID YOU KNOW?</p>

        <h2>Interesting facts</h2>

        <div class="facts-list">
          <div
            v-for="(fact, index) in location.facts"
            :key="index"
            class="fact-item"
          >
            <span class="fact-number">
              0{{ index + 1 }}
            </span>

            <p>{{ fact }}</p>
          </div>
        </div>
      </div>

      <div class="detail-footer">
        <RouterLink to="/explore" class="explore-link">
          DISCOVER MORE LOCATIONS →
        </RouterLink>
      </div>

    </section>

  </main>

  <main v-else class="not-found">
    <p class="section-label">404 · LOCATION NOT FOUND</p>

    <h1>This place remains unknown.</h1>

    <RouterLink to="/explore" class="explore-link">
      RETURN TO EXPLORE
    </RouterLink>
  </main>
</template>

<style scoped>
.detail-page {
  min-height: 100vh;
  background-color: #101312;
  color: #f1f0e8;
}

.detail-hero {
  position: relative;
  height: 560px;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
}

.detail-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.detail-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    0deg,
    rgba(16, 19, 18, 0.95),
    rgba(16, 19, 18, 0.15)
  );
}

.detail-hero-content {
  position: relative;
  z-index: 1;
  padding: 70px 8%;
  width: 100%;
}

.detail-category,
.section-label {
  color: #b8a477;
  font-size: 11px;
  letter-spacing: 3px;
  margin-bottom: 20px;
}

.detail-hero h1 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(55px, 8vw, 95px);
  font-weight: 500;
  margin-bottom: 12px;
}

.detail-subtitle {
  color: #d0d0c8;
  font-size: 14px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.detail-content {
  padding: 55px 8% 100px;
}


.back-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 14px 22px;
  margin-bottom: 50px;
  color: #b8a477;
  background-color: rgba(184, 164, 119, 0.07);
  border: 1px solid rgba(184, 164, 119, 0.55);
  font-size: 11px;
  letter-spacing: 2px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.back-link:hover {
  background-color: #b8a477;
  color: #101312;
  border-color: #b8a477;
  transform: translateX(-4px);
}


.detail-description {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: start;
  padding-bottom: 80px;
  border-bottom: 1px solid rgba(184, 164, 119, 0.2);
}

.detail-description h2,
.facts-section h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 45px;
  font-weight: 500;
}

.long-description {
  color: #a0a69f;
  font-size: 15px;
  line-height: 2;
}

.facts-section {
  padding: 75px 0;
}

.facts-section h2 {
  margin-bottom: 35px;
}

.facts-list {
  display: flex;
  flex-direction: column;
}

.fact-item {
  display: flex;
  align-items: center;
  gap: 30px;
  padding: 23px 0;
  border-bottom: 1px solid rgba(184, 164, 119, 0.15);
}

.save-button {
  display: inline-flex;
  align-items: center;
  gap: 18px;
  margin-top: 25px;
  padding: 15px 22px;
  background: rgba(184, 164, 119, 0.1);
  border: 1px solid #b8a477;
  color: #b8a477;
  font-size: 10px;
  letter-spacing: 1.5px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.save-button:hover {
  background: #b8a477;
  color: #101312;
}

.fact-number {
  color: #b8a477;
  font-size: 12px;
  letter-spacing: 2px;
}

.fact-item p {
  color: #c4c8c1;
  font-size: 14px;
}

.detail-footer {
  padding-top: 35px;
  border-top: 1px solid rgba(184, 164, 119, 0.2);
}


.explore-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  padding: 17px 26px;
  background-color: #b8a477;
  border: 1px solid #b8a477;
  color: #101312;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 2px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.explore-link:hover {
  background-color: transparent;
  color: #b8a477;
  transform: translateY(-3px);
}


.not-found {
  min-height: 75vh;
  padding: 120px 8%;
  text-align: center;
  background-color: #101312;
  color: #f1f0e8;
}

.not-found h1 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 45px;
  font-weight: 500;
  margin-bottom: 30px;
}

@media (max-width: 700px) {
  .detail-hero {
    height: 450px;
  }

  .detail-hero-content {
    padding: 45px 7%;
  }

  .detail-content {
    padding: 40px 7% 70px;
  }

  .back-link {
    margin-bottom: 55px;
  }

  .detail-description {
    grid-template-columns: 1fr;
    gap: 25px;
    padding-bottom: 55px;
  }

  .detail-description h2,
  .facts-section h2 {
    font-size: 36px;
  }
}
</style>
