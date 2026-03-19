<template>
  <div class="shell">
    <aside class="sidebar">
      <div>
        <div class="brand">DIMITRA</div>
        <div class="sidebar-section-title">Admin Panel</div>
        <nav class="nav-list">
          <button
            v-for="item in items"
            :key="item"
            class="nav-item"
            :class="{ active: item === activeTab }"
            type="button"
            @click="$emit('change-tab', item)"
          >
            {{ item }}
          </button>
        </nav>
      </div>
      <div class="sidebar-footer">Bahamas Agriculture Admin</div>
    </aside>

    <main class="content">
      <header class="topbar">
        <div>
          <h1>{{ title }}</h1>
          <p>{{ subtitle }}</p>
        </div>
        <div class="user-pill">
          <div class="avatar">AB</div>
          <div>
            <strong>Ayden Admin</strong>
            <small>System Manager</small>
          </div>
        </div>
      </header>

      <slot />
    </main>
  </div>
</template>

<script setup>
import { navItems as items } from '../data'

defineProps({
  title: String,
  subtitle: String,
  activeTab: String
})

defineEmits(['change-tab'])
</script>
