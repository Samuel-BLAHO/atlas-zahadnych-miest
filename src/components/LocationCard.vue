
<script setup>
defineProps({
  location: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article class="location-card">

    <div class="card-image-wrapper">
      <img
        :src="location.image"
        :alt="location.name"
        class="card-image"
      />

      <span class="card-category">
        {{ location.category }}
      </span>
    </div>

    <div class="card-content">

      <p class="card-country">
        {{ location.country }}
      </p>

      <h3 class="card-title">
        {{ location.name }}
      </h3>

      <p class="card-description">
        {{ location.description }}
      </p>

      <RouterLink
        :to="`/explore/${location.slug}`"
        class="card-footer"
      >
        <span>DISCOVER LOCATION</span>
        <span class="card-arrow">→</span>
      </RouterLink>

    </div>

  </article>
</template>

<style scoped>
.location-card {
  background-color: #1c2420;
  overflow: hidden;
  transition: transform 0.3s ease;
}

.location-card:hover {
  transform: translateY(-6px);
}


.card-image-wrapper {
  position: relative;
  height: 240px;
  overflow: hidden;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.location-card:hover .card-image {
  transform: scale(1.05);
}


.card-category {
  position: absolute;
  top: 15px;
  left: 15px;
  padding: 7px 11px;
  background-color: rgba(16, 19, 18, 0.85);
  color: #b8a477;
  font-size: 10px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}


.card-content {
  padding: 22px;
}

.card-country {
  color: #b8a477;
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 10px;
}

.card-title {
  color: #f1f0e8;
  font-family: 'Cormorant Garamond', serif;
  font-size: 27px;
  font-weight: 500;
  margin-bottom: 10px;
}

.card-description {
  color: #858b85;
  font-size: 13px;
  line-height: 1.7;
  min-height: 44px;
}


.card-footer {
  text-decoration: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 22px;
  padding-top: 15px;
  border-top: 1px solid rgba(184, 164, 119, 0.2);
  color: #b8a477;
  font-size: 10px;
  letter-spacing: 1.5px;
}

.card-arrow {
  font-size: 20px;
  transition: transform 0.3s ease;
}

.location-card:hover .card-arrow {
  transform: translateX(5px);
}
</style>
