<template>
  <div class="sections">
    <div v-for="(section, index) in sections" :key="index" class="category-section">
      <h2 class="category-title">{{ section.title }}</h2>
      <ActivityCard 
        v-for="activity in section.activities" 
        :key="activity.id"
        :activity="activity"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { activities } from '../data/mockData';
import ActivityCard from './ActivityCard.vue';

const sections = computed(() => {
  const grouped = {};
  
  activities.forEach(activity => {
    if (!grouped[activity.category]) {
      grouped[activity.category] = {
        title: activity.category,
        activities: []
      };
    }
    grouped[activity.category].activities.push(activity);
  });
  
  return Object.values(grouped);
});
</script>