<template>
  <div class="main-wrapper">
    <div class="top-row">
      <SearchBar />
    </div>

    <div class="home-layout">
      <div class="home-content">
        <div class="category-section">
          <h2 class="category-title">Силовой спорт</h2>
          <ActivityCard 
            v-for="activity in forceActivities" 
            :key="activity.id" 
            :activity="activity" 
          />
        </div>

        <template v-for="(group, index) in martialArtsGroups" :key="index">
          <div class="category-section">
            <h2 class="category-title">Единоборства</h2>
            <ActivityCard 
              v-for="activity in group" 
              :key="activity.id" 
              :activity="activity" 
            />
          </div>
        </template>
      </div>

      <div class="home-sidebar">
        <FilterSidebar />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { activities } from '../data/mockData';
import SearchBar from '../components/SearchBar.vue';
import ActivityCard from '../components/ActivityCard.vue';
import FilterSidebar from '../components/FilterSidebar.vue';

const forceActivities = computed(() => 
  activities.filter(a => a.category === 'Силовой спорт')
);

const martialArtsGroups = computed(() => {
  const martialArts = activities.filter(a => a.category === 'Единоборства');
  const groups = [];
  for (let i = 0; i < martialArts.length; i += 2) {
    groups.push(martialArts.slice(i, i + 2));
  }
  return groups;
});
</script>

<style scoped>
.top-row {
  margin-bottom: 10px;
}

.home-layout {
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.home-content {
  flex: 1;
  min-width: 0;
}

.home-sidebar {
  width: 280px;
  flex-shrink: 0;
}

.category-section {
  margin-bottom: 24px;
}

.category-title {
  font-size: 18px;
  font-weight: 700;
  color: #222;
  margin-bottom: 12px;
  margin-top: 0;
}
</style>