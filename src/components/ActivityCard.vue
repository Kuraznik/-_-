<template>
  <div class="list-card">
    <!-- Placeholder изображение -->
    <div class="list-card-image">
      <img src="/images/empty.png"/>
    </div>

    <!-- Контент -->
    <div class="list-card-content">
      <h3 class="list-card-title">{{ activity.title }}</h3>
      <div class="list-card-hashtag">{{ activity.hashtag }}</div>
      
      <div class="list-card-info">
        <div class="info-row">
          <span class="info-icon">
          <img src="/images/people.png"/>
          </span>
          <span>{{ activity.age }}</span>
        </div>
        <div class="info-row">
          <span class="info-icon">
          <img src="/images/web.png"/>
          </span>
          <span>{{ activity.location }}</span>
        </div>
        <div class="info-row">
          <span class="info-icon">
          <img src="/images/location.png"/>
          </span>
          <span>{{ activity.school }}</span>
        </div>
      </div>

      <div class="list-card-footer">
        <span class="day-tag">
          <span class="info-icon">
          <img src="/images/clock.png"/>
          </span>
          {{ activity.days.join(', ') }}
        </span>
        <span v-for="time in activity.times" :key="time" class="time-tag">{{ time }}</span>
      </div>
    </div>

    <div class="list-card-right">
      <div class="badge-row">
        <span v-if="activity.priceType === 'first-free'" class="badge-first-free">Первое бесплатно</span>
        <span :class="activity.priceType === 'free' ? 'badge-free' : 'badge-price'">
          {{ activity.price }}
        </span>
      </div>
      <router-link :to="`/activity/${activity.id}`" class="btn-details">Подробнее</router-link>
    </div>
  </div>
</template>

<script setup>
defineProps({
  activity: { type: Object, required: true }
});
</script>