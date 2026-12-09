<template>
  <div class="main-wrapper" v-if="activity">
    <div class="content-box">

      <div class="top-nav">
        <router-link to="/" class="back-btn">← Назад</router-link>
        <button class="map-btn">На карте <img src="/images/location.png"></button>
      </div>

      <h1 class="page-title">{{ activity.title }}</h1>

      <div class="activity-card-top">
        <div class="activity-photo">
          <img 
            v-if="activity.image" 
            :src="activity.image" 
            :alt="activity.title" 
          />
          <img src="/images/activity1.jpg"/>
        </div>

        <div class="activity-main-info">
          <div class="badge-open">Набор открыт</div>
          <div class="activity-details">
            <div>
              <img src="/images/people.png"/>
              {{ activity.age }}
            </div>
            <div>
              <img src="/images/web.png"/>
              {{ activity.location }}
            </div>
            <div>
             <img src="/images/location.png"/>
              {{ activity.school }}
            </div>
          </div>
        </div>

        <div class="activity-right-column">
          <span :class="activity.priceType === 'free' ? 'badge-free' : 'badge-price'">
            {{ activity.price }}
          </span>
          <button class="btn-enroll">Записаться</button>
        </div>
      </div>

      <div class="info-block">
        <div class="info-sections-row">
          <div class="info-section">
            <div class="section-label">Группы</div>
            <div class="section-content">
              <div class="group-name">{{ activity.groupStage }}</div>
              <div class="info-row">
               <img src="/images/fio.png"/>
                {{ activity.coach }}
              </div>
              <div class="info-row">
                <img src="/images/class.png"/>
                {{ activity.spots }} из {{ activity.totalSpots }}
              </div>
              <div class="info-row">
               <img src="/images/mouth.png"/>
                {{ activity.duration }} месяцев
              </div>
            </div>
          </div>
          <div class="info-section">
            <div class="section-label">Расписание занятий</div>
            <div class="section-content">
              <div class="schedule-row">
              <img src="/images/clock.png"/>
                <span class="schedule-days">{{ activity.scheduleDays1 }}</span>
              </div>
              <div class="schedule-row">
              <img src="/images/clock.png"/>
                <span class="schedule-days">{{ activity.scheduleDays2 }}</span>
                <span v-for="time in activity.scheduleTimes" :key="time" class="time-badge">{{ time }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="description-section">
        <div class="description-title">Описание</div>
        <p class="description-text">{{ activity.description }}</p>
      </div>

      <div class="program-section">
        <div class="program-title-row" @click="programOpen = !programOpen">
          <span class="program-title">Содержание программы</span>
          <span class="program-arrow">{{ programOpen ? '∧' : '∨' }}</span>
        </div>

        <div v-if="programOpen">
          <div class="program-level">
            <div class="program-level-header" @click="openLevels.basic = !openLevels.basic">
              <span class="program-level-name">Базовый уровень</span>
              <span class="program-arrow">{{ openLevels.basic ? '∧' : '∨' }}</span>
            </div>
            <div class="program-level-content" v-if="openLevels.basic">
              <p class="level-title">Базовый уровень сложности первый-второй год обучения, 252 часа.</p>
              <ul class="program-list">
                <li>Обязательные предметные области (количество часов – 15);</li>
                <li>Вариативные предметные области (количество часов – 10);</li>
                <li>Теория (количество часов – 5);</li>
                <li>Практика (количество часов – 216);</li>
                <li>Самостоятельная работа (количество часов – 2);</li>
                <li>Аттестация (количество часов – 4).</li>
              </ul>
              <p class="level-title">Базовый уровень сложности третий-четвертый год обучения, 416 часов.</p>
              <ul class="program-list">
                <li>Обязательные предметные области (количество часов – 25);</li>
                <li>Вариативные предметные области (количество часов – 15);</li>
                <li>Теория (количество часов – 7);</li>
                <li>Практика (количество часов – 36);</li>
                <li>Самостоятельная работа (количество часов – 4);</li>
                <li>Аттестация (количество часов – 4).</li>
              </ul>
              <p class="level-title">Базовый уровень сложности пятый-шестой год обучения, 420 часов.</p>
              <ul class="program-list">
                <li>Обязательные предметные области (количество часов – 27);</li>
                <li>Вариативные предметные области (количество часов – 15);</li>
                <li>Теория (количество часов – 8);</li>
                <li>Практика (количество часов – 360);</li>
                <li>Самостоятельная работа (количество часов – 6);</li>
                <li>Аттестация (количество часов – 4).</li>
              </ul>
            </div>
          </div>
          <div class="program-level">
            <div class="program-level-header" @click="openLevels.advanced = !openLevels.advanced">
              <span class="program-level-name advanced-name">Углублённый уровень</span>
              <span class="program-arrow">{{ openLevels.advanced ? '∧' : '∨' }}</span>
            </div>
            <div class="program-level-content" v-if="openLevels.advanced">
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue';
import { useRoute } from 'vue-router';
import { activities } from '../data/mockData';

const route = useRoute();
const activity = computed(() => activities.find(a => a.id === parseInt(route.params.id)));
const programOpen = ref(true);
const openLevels = reactive({ basic: true, advanced: false });
</script>