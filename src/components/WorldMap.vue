
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { locations } from '../data/locations'

const mapElement = ref(null)
const selectedLocation = ref(null)

const router = useRouter()

let map = null
let markersLayer = null

function updateMarkers() {
  if (!map || !markersLayer) return

  markersLayer.clearLayers()

  const bounds = map.getBounds()
  const west = bounds.getWest()
  const east = bounds.getEast()

  locations.forEach(location => {
    const firstCopy = Math.ceil(
      (west - location.longitude) / 360
    )

    const lastCopy = Math.floor(
      (east - location.longitude) / 360
    )

    for (let copy = firstCopy; copy <= lastCopy; copy++) {
      const longitude = location.longitude + copy * 360

      const marker = L.circleMarker(
        [location.latitude, longitude],
        {
          radius: 8,
          color: '#101312',
          weight: 2,
          fillColor: '#b8a477',
          fillOpacity: 1
        }
      ).addTo(markersLayer)

      marker.on('mouseover', () => {
        marker.setStyle({
          radius: 10,
          weight: 2.5
        })
      })

      marker.on('mouseout', () => {
        marker.setStyle({
          radius: 8,
          weight: 2
        })
      })

      marker.bindTooltip(location.name)

      marker.on('click', () => {
        selectedLocation.value = location
      })
    }
  })
}

onMounted(() => {
  map = L.map(mapElement.value, {
    scrollWheelZoom: false,
    zoomSnap: 0.5
  }).setView([25, 45], 2.5)

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 18
  }).addTo(map)

    markersLayer = L.layerGroup().addTo(map)

    updateMarkers()

    map.on('moveend zoomend', updateMarkers)
})

function openLocation() {
  if (selectedLocation.value) {
    router.push(`/explore/${selectedLocation.value.slug}`)
  }
}

onBeforeUnmount(() => {
  if (map) {
    map.remove()
    map = null
  }
})
</script>

<template>
  <div class="world-map-container">

    <div ref="mapElement" class="world-map"></div>

    <Transition name="fade">
      <div
        v-if="selectedLocation"
        class="location-preview"
      >
        <button
          class="close-button"
          type="button"
          aria-label="Close location preview"
          @click="selectedLocation = null"
        >
          ×
        </button>

        <img
          :src="selectedLocation.image"
          :alt="selectedLocation.name"
          class="preview-image"
        />

        <div class="preview-content">

          <p class="preview-country">
            {{ selectedLocation.country }}
          </p>

          <h3>{{ selectedLocation.name }}</h3>

          <p class="preview-description">
            {{ selectedLocation.description }}
          </p>

          <button
            class="preview-button"
            type="button"
            @click="openLocation"
          >
            DISCOVER LOCATION →
          </button>

        </div>
      </div>
    </Transition>

  </div>
</template>

<style scoped>
.world-map-container {
  position: relative;
  width: 100%;
}

.world-map {
  width: 100%;
  height: 740px;
  background: #171e1a;
  border: 1px solid rgba(184, 164, 119, 0.3);
}

:deep(.leaflet-container) {
  background: #171e1a;
  font-family: inherit;
}

:deep(.leaflet-tile) {
  filter: grayscale(0.85) invert(1) hue-rotate(180deg) brightness(0.75) contrast(1.05);
}

:deep(.leaflet-control-attribution) {
  background: rgba(16, 19, 18, 0.8);
  color: #b8a477;
}

:deep(.leaflet-control-attribution a) {
  color: #b8a477;
}

:deep(.leaflet-control-zoom a) {
  background: #1c2420;
  color: #b8a477;
  border-color: rgba(184, 164, 119, 0.3);
}

:deep(.leaflet-control-zoom a:hover) {
  background: #29312e;
  color: #f1f0e8;
}

:deep(.leaflet-tooltip) {
  background: #101312;
  border: 1px solid #b8a477;
  color: #f1f0e8;
  box-shadow: none;
}

:deep(.leaflet-tooltip::before) {
  border-top-color: #b8a477;
}

.location-preview {
  position: absolute;
  z-index: 1000;
  bottom: 25px;
  left: 25px;
  display: flex;
  width: min(390px, calc(100% - 50px));
  min-height: 145px;
  background: #1c2420;
  border: 1px solid rgba(184, 164, 119, 0.5);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
}

.preview-image {
  width: 125px;
  object-fit: cover;
}

.preview-content {
  flex: 1;
  padding: 18px;
}

.preview-country {
  color: #b8a477;
  font-size: 10px;
  letter-spacing: 2px;
  margin-bottom: 7px;
}

.preview-content h3 {
  color: #f1f0e8;
  font-family: 'Cormorant Garamond', serif;
  font-size: 25px;
  font-weight: 500;
  margin-bottom: 6px;
}

.preview-description {
  color: #858b85;
  font-size: 11px;
  line-height: 1.6;
  margin-bottom: 15px;
}

.preview-button {
  background: transparent;
  border: none;
  color: #b8a477;
  font-size: 10px;
  letter-spacing: 1.3px;
  padding: 0;
  cursor: pointer;
}

.preview-button:hover {
  color: #f1f0e8;
}

.close-button {
  position: absolute;
  top: 5px;
  right: 8px;
  background: transparent;
  border: none;
  color: #b8a477;
  font-size: 22px;
  cursor: pointer;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 600px) {
  .world-map {
    height: 520px;
  }

  .location-preview {
    left: 12px;
    bottom: 12px;
    width: calc(100% - 24px);
  }

  .preview-image {
    width: 100px;
  }

  .preview-content {
    padding: 14px;
  }
}
</style>
