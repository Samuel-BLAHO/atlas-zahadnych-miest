
<script setup>
defineProps({
  label: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  highlight: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    required: true
  }
})
</script>

<template>
  <section class="page-heading">
    <p class="section-label">{{ label }}</p>

    <h1>
      {{ title }}
      <span>{{ highlight }}</span>
    </h1>

    <p class="description">
      {{ description }}
    </p>
  </section>
</template>

<style scoped>
.page-heading {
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

h1 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(48px, 7vw, 75px);
  font-weight: 500;
  margin-bottom: 20px;
}

h1 span {
  color: #b8a477;
}

.description {
  color: #858b85;
  font-size: 14px;
  line-height: 1.8;
}
</style>
