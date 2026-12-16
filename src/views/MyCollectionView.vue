
<script setup>
import { useCollectionStore } from '../stores/collection'
import LocationCard from '../components/LocationCard.vue'

const collectionStore = useCollectionStore()
</script>

<template>
  <main class="collection-page">

    <section class="collection-hero">
      <p class="section-label">YOUR PERSONAL ATLAS</p>

      <h1>My <span>Collection.</span></h1>

      <p>
        A personal collection of extraordinary places
        and stories worth remembering.
      </p>
    </section>

    <section class="collection-content">

      <div class="collection-header">
        <h2>Saved locations</h2>

        <p>
          {{ collectionStore.collectionCount }}
          {{ collectionStore.collectionCount === 1
            ? 'LOCATION SAVED'
            : 'LOCATIONS SAVED'
          }}
        </p>
      </div>

      <div
        v-if="collectionStore.collectionCount > 0"
        class="collection-grid"
      >
        <div
          v-for="location in collectionStore.savedLocations"
          :key="location.slug"
          class="collection-item"
        >
          <LocationCard :location="location" />

          <button
            class="remove-button"
            type="button"
            @click="collectionStore.removeLocation(location.slug)"
          >
            REMOVE FROM COLLECTION
            <span>×</span>
          </button>
        </div>
      </div>

      <div v-else class="empty-collection">

        <div class="empty-icon">✧</div>

        <h3>Your collection is empty.</h3>

        <p>
          Start exploring and save the places
          that capture your imagination.
        </p>

        <RouterLink to="/explore" class="explore-button">
          EXPLORE LOCATIONS →
        </RouterLink>

      </div>

    </section>

  </main>
</template>

<style scoped>
.collection-page {
  min-height: 100vh;
  background-color: #101312;
  color: #f1f0e8;
}

.collection-hero {
  padding: 100px 8% 85px;
  text-align: center;
  background: linear-gradient(180deg, #171e1a, #101312);
}

.section-label {
  color: #b8a477;
  font-size: 11px;
  letter-spacing: 3px;
  margin-bottom: 20px;
}

.collection-hero h1 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(48px, 7vw, 75px);
  font-weight: 500;
  margin-bottom: 20px;
}

.collection-hero h1 span {
  color: #b8a477;
}

.collection-hero > p:last-child {
  color: #858b85;
  font-size: 14px;
  line-height: 1.8;
}

.collection-content {
  padding: 65px 6% 100px;
}

.collection-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 35px;
  gap: 20px;
}

.collection-header h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 38px;
  font-weight: 500;
}

.collection-header p {
  color: #b8a477;
  font-size: 11px;
  letter-spacing: 2px;
}

.collection-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;
}

.collection-item {
  min-width: 0;
}

.remove-button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-top: 10px;
  padding: 13px;
  background: transparent;
  border: 1px solid rgba(184, 164, 119, 0.4);
  color: #b8a477;
  font-size: 10px;
  letter-spacing: 1.3px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.remove-button:hover {
  background: #b8a477;
  color: #101312;
}

.remove-button span {
  font-size: 17px;
}

.empty-collection {
  padding: 90px 20px;
  text-align: center;
  background: #1c2420;
  border: 1px solid rgba(184, 164, 119, 0.15);
}

.empty-icon {
  color: #b8a477;
  font-size: 42px;
  margin-bottom: 20px;
}

.empty-collection h3 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 34px;
  font-weight: 500;
  margin-bottom: 15px;
}

.empty-collection p {
  color: #858b85;
  font-size: 14px;
  line-height: 1.8;
  margin-bottom: 30px;
}

.explore-button {
  display: inline-block;
  padding: 15px 24px;
  background: #b8a477;
  color: #101312;
  font-size: 10px;
  letter-spacing: 1.5px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.explore-button:hover {
  background: transparent;
  color: #b8a477;
  outline: 1px solid #b8a477;
}

@media (max-width: 1100px) {
  .collection-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 650px) {
  .collection-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .collection-grid {
    grid-template-columns: 1fr;
  }
}
</style>
