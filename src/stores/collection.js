
import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

function loadSavedLocations() {
  try {
    const saved = localStorage.getItem('mystery-atlas-collection')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export const useCollectionStore = defineStore('collection', () => {
  const savedLocations = ref(loadSavedLocations())

  const collectionCount = computed(() => {
    return savedLocations.value.length
  })

  function isSaved(slug) {
    return savedLocations.value.some(location => location.slug === slug)
  }

  function toggleLocation(location) {
    const index = savedLocations.value.findIndex(
      item => item.slug === location.slug
    )

    if (index !== -1) {
      savedLocations.value.splice(index, 1)
    } else {
      savedLocations.value.push(location)
    }
  }

  function removeLocation(slug) {
    savedLocations.value = savedLocations.value.filter(
      location => location.slug !== slug
    )
  }

  watch(
    savedLocations,
    newLocations => {
      localStorage.setItem(
        'mystery-atlas-collection',
        JSON.stringify(newLocations)
      )
    },
    { deep: true }
  )

  return {
    savedLocations,
    collectionCount,
    isSaved,
    toggleLocation,
    removeLocation
  }
})
