
<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'

import { locations } from '../data/locations'
import LocationCard from '../components/LocationCard.vue'

const route = useRoute()

const validCategories = [
  'Historical',
  'Abandoned',
  'Nature'
]

const searchQuery = ref('')

const selectedCategory = ref(
  typeof route.query.category === 'string' &&
  validCategories.includes(route.query.category)
    ? route.query.category
    : 'All'
)

watch(
  () => route.query.category,
  (category) => {
    selectedCategory.value =
      typeof category === 'string' &&
      validCategories.includes(category)
        ? category
        : 'All'
  }
)

const selectedCountry = ref('All')

const sortOrder = ref('default')

const countries = computed(() => {
  return [...new Set(locations.map(location => location.country))]
    .sort((a, b) => a.localeCompare(b))
})

const filteredLocations = computed(() => {
  let result = [...locations]

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.trim().toLowerCase()

    result = result.filter(location =>
      location.name.toLowerCase().includes(query)
    )
  }

  if (selectedCategory.value !== 'All') {
    result = result.filter(location =>
      location.category === selectedCategory.value
    )
  }

  if (selectedCountry.value !== 'All') {
    result = result.filter(location =>
      location.country === selectedCountry.value
    )
  }


  if (sortOrder.value === 'az') {
    result.sort((a, b) => a.name.localeCompare(b.name))
  } else if (sortOrder.value === 'za') {
    result.sort((a, b) => b.name.localeCompare(a.name))
  }

  return result
})


function resetFilters() {
  searchQuery.value = ''
  selectedCategory.value = 'All'
  selectedCountry.value = 'All'
  sortOrder.value = 'default'
}
</script>

<template>
  <main class="explore-page">

    <section class="explore-hero">

      <p class="explore-subtitle">
        THE WORLD IS WAITING
      </p>

      <h1>
        Explore the <span>Unknown.</span>
      </h1>

      <p class="explore-description">
        Discover forgotten places, mysterious destinations
        and extraordinary locations around the world.
      </p>

    </section>

    <section class="explore-content">

      <div class="explore-header">
        <div>
          <p class="section-label">DISCOVER</p>
          <h2>Explore locations</h2>
        </div>

        <p class="results-count">
          {{ filteredLocations.length }} LOCATIONS FOUND
        </p>
      </div>

      <div class="filter-panel">

        <div class="search-wrapper">
          <label for="location-search">
            SEARCH LOCATION
          </label>

          <input
            id="location-search"
            v-model="searchQuery"
            type="text"
            placeholder="Search by location name..."
          />
        </div>

        <div class="filter-wrapper">
          <label for="category-filter">
            CATEGORY
          </label>

          <select
            id="category-filter"
            v-model="selectedCategory"
          >
            <option value="All">All categories</option>
            <option value="Historical">Historical</option>
            <option value="Abandoned">Abandoned</option>
            <option value="Nature">Nature</option>
          </select>
        </div>

        <div class="filter-wrapper">
          <label for="country-filter">
            COUNTRY
          </label>

          <select
            id="country-filter"
            v-model="selectedCountry"
          >
            <option value="All">All countries</option>

            <option
              v-for="country in countries"
              :key="country"
              :value="country"
            >
              {{ country }}
            </option>
          </select>
        </div>

        <div class="filter-wrapper">
          <label for="sort-filter">
            SORT BY
          </label>

          <select
            id="sort-filter"
            v-model="sortOrder"
          >
            <option value="default">Default order</option>
            <option value="az">Name A-Z</option>
            <option value="za">Name Z-A</option>
          </select>
        </div>

        <button
          class="reset-button"
          type="button"
          @click="resetFilters"
        >
          RESET FILTERS
        </button>

      </div>

      <div v-if="filteredLocations.length > 0" class="location-grid">

        <LocationCard
          v-for="location in filteredLocations"
          :key="location.id"
          :location="location"
        />

      </div>

      <div v-else class="empty-state">

        <h3>No locations found.</h3>

        <p>
          Try changing your search or selected filters.
        </p>

        <button
          type="button"
          class="reset-button"
          @click="resetFilters"
        >
          CLEAR ALL FILTERS
        </button>

      </div>

    </section>

  </main>
</template>

<style scoped>
.explore-page {
  min-height: 100vh;
  background-color: #101312;
  color: #f1f0e8;
}


.explore-hero {
  padding: 105px 8% 85px;
  text-align: center;
  background: linear-gradient(
    180deg,
    #171e1a 0%,
    #101312 100%
  );
}

.explore-subtitle,
.section-label {
  color: #b8a477;
  font-size: 11px;
  letter-spacing: 3px;
  margin-bottom: 20px;
}

.explore-hero h1 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(45px, 6vw, 75px);
  font-weight: 500;
  margin-bottom: 20px;
}

.explore-hero h1 span {
  color: #b8a477;
}

.explore-description {
  max-width: 600px;
  margin: 0 auto;
  color: #858b85;
  font-size: 15px;
  line-height: 1.8;
}


.explore-content {
  padding: 65px 6% 100px;
}

.explore-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  margin-bottom: 30px;
}

.explore-header h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 40px;
  font-weight: 500;
}

.results-count {
  color: #b8a477;
  font-size: 11px;
  letter-spacing: 2px;
  padding-bottom: 8px;
}


.filter-panel {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr auto;
  gap: 15px;
  align-items: end;
  padding: 25px;
  margin-bottom: 35px;
  background-color: #1c2420;
  border: 1px solid rgba(184, 164, 119, 0.15);
}

.search-wrapper,
.filter-wrapper {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.filter-panel label {
  color: #b8a477;
  font-size: 10px;
  letter-spacing: 1.5px;
}

.filter-panel input,
.filter-panel select {
  width: 100%;
  min-width: 0;
  height: 45px;
  padding: 0 12px;
  background-color: #101312;
  border: 1px solid #343b35;
  color: #f1f0e8;
  font-family: inherit;
  font-size: 12px;
  outline: none;
}

.filter-panel input:focus,
.filter-panel select:focus {
  border-color: #b8a477;
}

.filter-panel input::placeholder {
  color: #777e77;
}


.reset-button {
  min-height: 45px;
  padding: 0 18px;
  border: 1px solid #b8a477;
  background: transparent;
  color: #b8a477;
  font-size: 10px;
  letter-spacing: 1.3px;
  cursor: pointer;
  transition: background-color 0.3s, color 0.3s;
}

.reset-button:hover {
  background-color: #b8a477;
  color: #101312;
}


.location-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;
}


.empty-state {
  padding: 80px 20px;
  text-align: center;
  background-color: #1c2420;
}

.empty-state h3 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 32px;
  font-weight: 500;
  margin-bottom: 12px;
}

.empty-state p {
  color: #858b85;
  margin-bottom: 25px;
}


@media (max-width: 1100px) {
  .filter-panel {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .location-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 650px) {
  .explore-hero {
    padding: 75px 7%;
  }

  .explore-content {
    padding: 50px 6%;
  }

  .explore-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .filter-panel {
    grid-template-columns: 1fr;
    padding: 18px;
  }

  .location-grid {
    grid-template-columns: 1fr;
  }
}
</style>
