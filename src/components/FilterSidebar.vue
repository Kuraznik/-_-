<template>
  <div class="fs-sidebar">
    <h3 class="fs-title">Фильтры</h3>

    <div class="fs-cards">
      <!-- Возраст -->
      <div class="fs-card">
        <div class="fs-card-title">Возраст</div>
        <div class="fs-select-wrap">
          <select class="fs-select">
            <option>Любой</option>
            <option>6-10 лет</option>
            <option>10-14 лет</option>
            <option>14-18 лет</option>
          </select>
        </div>
      </div>

      <!-- Пол -->
      <div class="fs-card">
        <div class="fs-card-title">Пол</div>
        <div class="fs-checks">
          <label class="fs-check">
            <input type="checkbox" checked>
            <span>Мужской</span>
          </label>
          <label class="fs-check">
            <input type="checkbox" checked>
            <span>Женский</span>
          </label>
        </div>
      </div>

      <!-- Каталог -->
      <div class="fs-card">
        <div class="fs-card-title">Каталог</div>

        <div v-for="cat in categories" :key="cat.name" class="fs-cat">
          <div class="fs-cat-header" @click="cat.open = !cat.open">
            <span class="fs-cat-name">
              {{ cat.name }}
              <span class="fs-cat-count" v-if="cat.count > 0">{{ cat.count }}</span>
            </span>
            <span class="fs-arrow">{{ cat.open ? '∧' : '∨' }}</span>
          </div>

          <div v-if="cat.open && cat.subcategories.length" class="fs-subs">
            <div v-for="sub in cat.subcategories" :key="sub.name" class="fs-sub">
              <span class="fs-sub-dot">•</span>
              <span class="fs-sub-name">{{ sub.name }}</span>
              <span class="fs-sub-count">{{ sub.count }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue';

const categories = reactive([
  { name: "Силовой спорт", count: 3, open: true, subcategories: [{ name: "Тяжелая атлетика", count: 3 }, { name: "Пауэрлифтинг", count: 1 }] },
  { name: "Единоборства", count: 2, open: true, subcategories: [{ name: "Вольная борьба", count: 1 }, { name: "Дзюдо", count: 1 }] },
  { name: "ДПИ и ремесла", count: 0, open: false, subcategories: [] },
  { name: "Техническое конструирование", count: 0, open: false, subcategories: [] },
  { name: "Словесность", count: 0, open: false, subcategories: [] },
  { name: "Иностранные языки", count: 0, open: false, subcategories: [] },
  { name: "Развитие интеллекта", count: 0, open: false, subcategories: [] },
  { name: "Информационные технологии", count: 0, open: false, subcategories: [] },
  { name: "История и Традиции", count: 0, open: false, subcategories: [] },
  { name: "Педагогика", count: 0, open: false, subcategories: [] },
  { name: "Музыка и звук", count: 0, open: false, subcategories: [] },
  { name: "Пение", count: 0, open: false, subcategories: [] },
  { name: "Хореография(танцы)", count: 0, open: false, subcategories: [] },
  { name: "Зрелищные искусства", count: 0, open: false, subcategories: [] },
  { name: "Мода и стиль", count: 0, open: false, subcategories: [] },
  { name: "Познавательные развлечения", count: 0, open: false, subcategories: [] },
  { name: "Туризм", count: 0, open: false, subcategories: [] },
  { name: "Естественные науки", count: 0, open: false, subcategories: [] },
  { name: "Люди и животные", count: 0, open: false, subcategories: [] },
  { name: "Эстетические виды спорта", count: 0, open: false, subcategories: [] },
  { name: "Технические виды спорта", count: 0, open: false, subcategories: [] },
  { name: "Командно-игровой спорт", count: 0, open: false, subcategories: [] },
  { name: "Индивидуально игровой спорт", count: 0, open: false, subcategories: [] },
  { name: "Водные виды спорта", count: 0, open: false, subcategories: [] },
  { name: "Лёгкая атлетика и гимнастика", count: 0, open: false, subcategories: [] },
  { name: "Физкультура", count: 0, open: false, subcategories: [] }
]);
</script>
<style scoped>
.fs-sidebar {
  width: 100%;
}

.fs-title {
  font-size: 20px;
  font-weight: 700;
  color: #222;
  margin-bottom: 0;
  margin-top: 0;
  padding-left: 4px;
}

.fs-cards {
  background: white;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  border-top: 3px solid #6b2c3e;
  margin-top: 8px;
}

.fs-card {
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 14px 0;
  margin-bottom: 10px;
  width: 100%;
}

.fs-card:last-child {
  margin-bottom: 0;
}

.fs-card-title {
  font-size: 16px;
  font-weight: 700;
  color: #333;
  margin-bottom: 12px;
}

.fs-select-wrap {
  position: relative;
  width: 100%;
}

.fs-select {
  width: 100%;
  padding: 10px 28px 10px 4px;
  border: none;
  border-bottom: 1px solid #ccc;
  border-radius: 0;
  font-size: 15px;
  font-family: inherit;
  background: white;
  color: #333;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  cursor: pointer;
}

.fs-select:focus {
  outline: none;
  border-bottom-color: #6b2c3e;
}

.fs-select-wrap::after {
  content: '∨';
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  color: #666;
  font-size: 14px;
  pointer-events: none;
}

.fs-checks {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  width: 100%;
}

.fs-check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #555;
  cursor: pointer;
}

.fs-check input {
  cursor: pointer;
  accent-color: #6b2c3e;
  width: 16px;
  height: 16px;
}

.fs-cat {
  border-bottom: none;
  width: 100%;
}

.fs-cat:last-child {
  border-bottom: none;
}

.fs-cat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 7px 0;
  cursor: pointer;
  font-size: 14px;
  color: #333;
  user-select: none;
  width: 100%;
}

.fs-cat-header:hover {
  color: #6b2c3e;
}

.fs-cat-name {
  flex: 1;
}

.fs-cat-count {
  color: #d4788a;
  font-size: 13px;
  margin-left: 6px;
  font-weight: 500;
}



.fs-arrow {
  font-size: 14px;
  color: #666;
}

.fs-subs {
  padding-left: 16px;
  padding-bottom: 8px;
  width: 100%;
}

.fs-sub {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #666;
  padding: 4px 0;
}

.fs-sub-dot {
  margin-right: 8px;
  color: #999;
}

.fs-sub-name {
  flex: 1;
}

.fs-sub-count {
  color: #d4788a;
  font-size: 13px;
  margin-left: 6px;
  font-weight: 500;
}
</style>