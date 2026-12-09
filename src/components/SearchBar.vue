<template>
  <div class="search-bar">
    <div class="search-input-wrapper">
      <span class="search-icon">
        <img src="/images/search.png"/>
      </span>
      <input 
        type="text" 
        class="search-input" 
        placeholder="Поиск" 
        v-model="searchQuery" 
      />
    </div>

    <div class="filter-tabs">
      <button 
        class="filter-tab" 
        :class="{ active: activeTab === 'all' }" 
        @click="activeTab = 'all'"
      >
        Все
      </button>
      <button 
        class="filter-tab" 
        :class="{ active: activeTab === 'paid' }" 
        @click="activeTab = 'paid'"
      >
        Платные
      </button>
      <button 
        class="filter-tab" 
        :class="{ active: activeTab === 'free' }" 
        @click="activeTab = 'free'"
      >
        Бесплатные
      </button>
    </div>

    <button class="map-btn-top">
      На карте
      <img src="/images/location.png"/>
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const searchQuery = ref('');
const activeTab = ref('all');
</script>