<template>
  <div class="panel map-panel">
    <div class="panel-header compact">
      <div>
        <h2>Crops Overview Map</h2>
        <p>Hover over any point to see the farmer or cooperative name.</p>
      </div>
    </div>

    <div class="map-area">
      <div class="map-water"></div>
      <div class="map-island island-a"></div>
      <div class="map-island island-b"></div>
      <div class="map-island island-c"></div>

      <div
        v-for="point in points"
        :key="point.key"
        class="map-point"
        :style="{ top: `${point.top}%`, left: `${point.left}%` }"
      >
        <div class="point-dot" :class="point.kind"></div>
        <div class="point-tooltip">
          <strong>{{ point.name }}</strong>
          <span>{{ point.kindLabel }}</span>
        </div>
      </div>
    </div>

    <div class="map-legend">
      <span><i class="legend-dot farmer"></i> Farmers</span>
      <span><i class="legend-dot cooperative"></i> Cooperatives</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  farmers: Array,
  cooperatives: Array
})

const points = computed(() => [
  ...props.cooperatives.map((item) => ({
    key: `c-${item.id}`,
    name: item.name,
    top: item.top,
    left: item.left,
    kind: 'cooperative',
    kindLabel: 'Cooperative'
  })),
  ...props.farmers.map((item) => ({
    key: `f-${item.id}`,
    name: item.name,
    top: item.top,
    left: item.left,
    kind: 'farmer',
    kindLabel: 'Farmer'
  }))
])
</script>
