
<script setup>
import { locations } from '../data/locations'
import { RouterLink } from 'vue-router'

const categories = [
  {
    id: 1,
    number: '01',
    label: 'HISTORY & CIVILISATIONS',
    title: 'Historical Mysteries',
    value: 'Historical',
    description: 'Ancient cities, forgotten civilisations and remarkable monuments.',
    image: locations.find(location => location.category === 'Historical')?.image
  },
  {
    id: 2,
    number: '02',
    label: 'LOST & FORGOTTEN',
    title: 'Abandoned Places',
    value: 'Abandoned',
    description: 'Deserted cities, forgotten islands and places frozen in time.',
    image: locations.find(location => location.category === 'Abandoned')?.image
  },
  {
    id: 3,
    number: '03',
    label: 'NATURE & WONDERS',
    title: 'Natural Wonders',
    value: 'Nature',
    description: 'Extraordinary landscapes, rare ecosystems and unusual natural phenomena.',
    image: locations.find(location => location.category === 'Nature')?.image
  }
]

function getCategoryCount(category) {
  return locations.filter(location =>
    location.category === category
  ).length
}
</script>

<template>
  <main class="categories-page">

    <section class="categories-hero">
      <p class="section-label">
        EXPLORE BY CATEGORY
      </p>

      <h1>
        Discover different <span>worlds.</span>
      </h1>

      <p class="hero-description">
        Every place has a story. Explore the world
        through history, forgotten places and natural wonders.
      </p>
    </section>

    <section class="categories-content">

      <div class="categories-heading">
        <div>
          <p class="section-label">THE ATLAS COLLECTION</p>
          <h2>Choose your journey.</h2>
        </div>

        <p class="categories-total">
          {{ categories.length }} CATEGORIES
        </p>
      </div>

      <div class="categories-grid">

        <RouterLink
          v-for="category in categories"
          :key="category.id"
          :to="{
            name: 'explore',
            query: { category: category.value }
          }"
          class="category-card"
        >
          <div class="category-image-wrapper">

            <img
              :src="category.image"
              :alt="category.title"
              class="category-image"
            />

            <div class="image-overlay"></div>

            <span class="category-number">
              {{ category.number }}
            </span>

            <span class="category-count">
              {{ getCategoryCount(category.value) }} LOCATIONS
            </span>

          </div>

          <div class="category-info">

            <p class="category-label">
              {{ category.label }}
            </p>

            <h3>{{ category.title }}</h3>

            <p class="category-description">
              {{ category.description }}
            </p>

            <div class="category-footer">
              <span>EXPLORE CATEGORY</span>
              <span class="category-arrow">→</span>
            </div>

          </div>

        </RouterLink>

      </div>

    </section>

  </main>
</template>

<style scoped>
.categories-page {
  min-height: 100vh;
  background-color: #101312;
  color: #f1f0e8;
}

.categories-hero {
  padding: 105px 8% 85px;
  text-align: center;
  background: linear-gradient(180deg, #171e1a, #101312);
}

.section-label {
  color: #b8a477;
  font-size: 11px;
  letter-spacing: 3px;
  margin-bottom: 20px;
}

.categories-hero h1 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(45px, 6vw, 75px);
  font-weight: 500;
  margin-bottom: 20px;
}

.categories-hero h1 span {
  color: #b8a477;
}

.hero-description {
  max-width: 600px;
  margin: 0 auto;
  color: #858b85;
  font-size: 14px;
  line-height: 1.8;
}

.categories-content {
  padding: 65px 6% 100px;
}

.categories-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  margin-bottom: 35px;
}

.categories-heading h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 42px;
  font-weight: 500;
}

.categories-total {
  color: #b8a477;
  font-size: 11px;
  letter-spacing: 2px;
  padding-bottom: 8px;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.category-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: #1c2420;
  color: #f1f0e8;
  text-decoration: none;
  border: 1px solid rgba(184, 164, 119, 0.12);
  transition: transform 0.3s ease, border-color 0.3s ease;
}

.category-card:hover {
  transform: translateY(-6px);
  border-color: rgba(184, 164, 119, 0.6);
}

.category-image-wrapper {
  position: relative;
  height: 300px;
  overflow: hidden;
}

.category-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.category-card:hover .category-image {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(16, 19, 18, 0.3),
    transparent 45%,
    rgba(16, 19, 18, 0.4)
  );
}

.category-number,
.category-count {
  position: absolute;
  color: #f1f0e8;
  font-size: 11px;
  letter-spacing: 2px;
}

.category-number {
  top: 20px;
  left: 20px;
}

.category-count {
  right: 20px;
  bottom: 20px;
  color: #d3c49d;
}

.category-info {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 25px;
}

.category-label {
  color: #b8a477;
  font-size: 10px;
  letter-spacing: 2px;
  margin-bottom: 12px;
}

.category-info h3 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 29px;
  font-weight: 500;
  margin-bottom: 12px;
}

.category-description {
  color: #858b85;
  font-size: 13px;
  line-height: 1.8;
  min-height: 48px;
}

.category-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 25px;
  padding-top: 18px;
  border-top: 1px solid rgba(184, 164, 119, 0.2);
  color: #b8a477;
  font-size: 10px;
  letter-spacing: 1.5px;
}

.category-arrow {
  font-size: 20px;
  transition: transform 0.3s ease;
}

.category-card:hover .category-arrow {
  transform: translateX(6px);
}

@media (max-width: 1000px) {
  .categories-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 650px) {
  .categories-hero {
    padding: 75px 7%;
  }

  .categories-content {
    padding: 50px 6%;
  }

  .categories-heading {
    flex-direction: column;
    align-items: flex-start;
  }

  .categories-grid {
    grid-template-columns: 1fr;
  }

  .category-image-wrapper {
    height: 250px;
  }
}
</style>
