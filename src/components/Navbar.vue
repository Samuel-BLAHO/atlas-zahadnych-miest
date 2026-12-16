
<script setup>
import { ref } from 'vue'
import { useCollectionStore } from '../stores/collection'

const menuOpen = ref(false)

const collectionStore = useCollectionStore()

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'Explore', path: '/explore' },
  { name: 'World Map', path: '/map' },
  { name: 'Categories', path: '/categories' },
  { name: 'My Collection', path: '/collection' }
]
</script>

<template>
  <header class="navbar">
    <RouterLink to="/" class="logo">
      <span class="logo-icon">✧</span>
      <span>MYSTERY ATLAS</span>
    </RouterLink>

    <button
      class="menu-toggle"
      @click="menuOpen = !menuOpen"
      aria-label="Toggle navigation"
      :aria-expanded="menuOpen"
    >
      ☰
    </button>

    <nav :class="{ 'nav-open': menuOpen }">
      <RouterLink
        v-for="item in navigation"
        :key="item.path"
        :to="item.path"
        @click="menuOpen = false"
      >
        {{ item.name }}

        <span
          v-if="item.path === '/collection' && collectionStore.collectionCount > 0"
          class="collection-badge"
        >
          {{ collectionStore.collectionCount }}
        </span>
      </RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 6%;
  background: #101312;
  border-bottom: 1px solid rgba(184, 164, 119, 0.2);
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #f1f0e8;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 2px;
}

.logo-icon {
  color: #b8a477;
  font-size: 27px;
}

nav {
  display: flex;
  align-items: center;
  gap: 32px;
}

nav a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #858b85;
  font-size: 13px;
  transition: color 0.3s;
}

nav a:hover,
nav a.router-link-active {
  color: #b8a477;
}

.collection-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 19px;
  height: 19px;
  padding: 0 5px;
  border-radius: 50%;
  background: #b8a477;
  color: #101312;
  font-size: 10px;
  font-weight: 600;
}

.menu-toggle {
  display: none;
  color: #f1f0e8;
  background: none;
  border: none;
  font-size: 25px;
}

@media (max-width: 850px) {
  .navbar {
    position: relative;
    flex-wrap: wrap;
  }

  .menu-toggle {
    display: block;
  }

  nav {
    display: none;
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
    padding-top: 25px;
    gap: 20px;
  }

  nav.nav-open {
    display: flex;
  }
}
</style>
