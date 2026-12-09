<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import {
  calendarOutline,
  closeOutline,
  locationOutline,
  funnelOutline,
  refreshOutline,
} from 'ionicons/icons';
import DateRangeCalendar from '@/components/DateRangeCalendar.vue';
import EventComponent from '@/components/EventComponent.vue';
import { useEventStore } from '@/stores/eventStore';
import type { EventFilter } from '@/types/EventFilter';

const store = useEventStore();
const activeFilter = ref<EventFilter>({
  location: '',
});

const events = computed(() => store.events);
const isDateModalOpen = ref(false);

onMounted(() => {
  store.getAllEvents();
  store.getAllEventTypes();
  store.getAllCities();
});

watch(activeFilter, (newFilters) => store.getEventsByFilter(newFilters), { deep: true });

// Formatowanie ISO "2026-10-21" -> "21.10.2026"
function formatPlDate(iso?: string): string {
  if (!iso) return '';
  const [y, m, d] = iso.slice(0, 10).split('-');
  return y && m && d ? `${d}.${m}.${y}` : iso;
}

function handleApplyDates(payload: { dateFrom?: string; dateTo?: string }) {
  activeFilter.value.dateFrom = payload.dateFrom;
  activeFilter.value.dateTo = payload.dateTo;
  isDateModalOpen.value = false;
}

function clearDateFilter() {
  activeFilter.value.dateFrom = undefined;
  activeFilter.value.dateTo = undefined;
}

function resetAllFilters() {
  activeFilter.value = {
    location: '',
    eventType: undefined,
    dateFrom: undefined,
    dateTo: undefined,
  };
}

const dateButtonLabel = computed(() => {
  const { dateFrom, dateTo } = activeFilter.value;
  if (!dateFrom) return 'Dowolna data';
  if (!dateTo || dateFrom === dateTo) return formatPlDate(dateFrom);
  return `${formatPlDate(dateFrom).slice(0, 5)} – ${formatPlDate(dateTo)}`;
});

const hasAnyFilter = computed(
  () => Boolean(activeFilter.value.eventType || activeFilter.value.location || activeFilter.value.dateFrom)
);
</script>

<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button color="primary"></ion-menu-button>
        </ion-buttons>
        <ion-title>Wydarzenia</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding" :fullscreen="true">
      <div class="app-container">
        <!-- Karta filtrów (Dark Navy / Coral Theme) -->
        <ion-card class="app-card filters-card">
          <div class="filters-card-top">
            <div class="filters-badge">
              <ion-icon :icon="funnelOutline"></ion-icon>
              <span>Filtry wydarzeń</span>
            </div>

            <div class="top-right-meta">
              <button
                v-if="hasAnyFilter"
                type="button"
                class="reset-all-btn"
                @click="resetAllFilters"
              >
                <ion-icon :icon="refreshOutline"></ion-icon>
                Wyczyść
              </button>
              <span class="filters-count">{{ events.length }} pozycji</span>
            </div>
          </div>

          <div class="filters-card-body">
            <!-- 1. Kategorie -->
            <div class="filters-row">
              <button
                type="button"
                class="filter-pill"
                :class="{ 'filter-pill-active': !activeFilter.eventType }"
                @click="activeFilter.eventType = undefined"
              >
                Wszystkie
              </button>

              <button
                v-for="item in store.eventTypes"
                :key="item"
                type="button"
                class="filter-pill"
                :class="{ 'filter-pill-active': activeFilter.eventType === item }"
                @click="activeFilter.eventType = item"
              >
                {{ item }}
              </button>
            </div>

            <!-- 2. Miasto + Zakres dat / pojedyncza data -->
            <div class="secondary-filters-row">
              <!-- Dropdown Miasto -->
              <div
                class="control-box"
                :class="{ 'control-box-active': Boolean(activeFilter.location) }"
              >
                <ion-icon :icon="locationOutline" class="control-icon"></ion-icon>
                <ion-select
                  v-model="activeFilter.location"
                  interface="popover"
                  placeholder="Wszystkie miasta"
                  class="filter-select"
                >
                  <ion-select-option value="">Wszystkie miasta</ion-select-option>
                  <ion-select-option v-for="city in store.filteredCities" :key="city" :value="city">
                    {{ city }}
                  </ion-select-option>
                </ion-select>
              </div>

              <!-- Przycisk otwierający jedno okno kalendarza (1 data lub Od - Do) -->
              <div
                class="control-box date-control-box"
                :class="{ 'control-box-active': Boolean(activeFilter.dateFrom) }"
              >
                <button type="button" class="date-trigger-btn" @click="isDateModalOpen = true">
                  <ion-icon :icon="calendarOutline" class="control-icon"></ion-icon>
                  <span class="date-label">{{ dateButtonLabel }}</span>
                </button>

                <button
                  v-if="activeFilter.dateFrom"
                  type="button"
                  class="clear-date-btn"
                  aria-label="Wyczyść datę"
                  @click.stop="clearDateFilter"
                >
                  <ion-icon :icon="closeOutline"></ion-icon>
                </button>
              </div>
            </div>
          </div>
        </ion-card>

        <!-- Jedno okno kalendarza (obsługuje 1 datę lub zakres Od - Do) -->
        <ion-modal
          :is-open="isDateModalOpen"
          class="date-picker-modal"
          @didDismiss="isDateModalOpen = false"
        >
          <DateRangeCalendar
            v-if="isDateModalOpen"
            :start-date="activeFilter.dateFrom"
            :end-date="activeFilter.dateTo"
            @apply="handleApplyDates"
            @close="isDateModalOpen = false"
          />
        </ion-modal>

        <!-- Lista wydarzeń lub pusty stan -->
        <template v-if="events.length > 0">
          <event-component v-for="e in events" :key="e.id" :event="e" />
        </template>

        <ion-card v-else class="app-card empty-state-card">
          <div class="empty-state-body">
            <ion-icon :icon="calendarOutline" class="empty-icon"></ion-icon>
            <h3>Brak pasujących wydarzeń</h3>
            <p>Spróbuj zmienić wybrane miasto, kategorię lub zakres dat.</p>
            <ion-button shape="round" class="cta-btn empty-reset-btn" @click="resetAllFilters">
              Pokaż wszystkie wydarzenia
            </ion-button>
          </div>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<style scoped>
.filters-card {
  overflow: hidden;
  background: var(--app-surface-card, #182230);
  border: var(--app-border, 1px solid #253347);
  border-radius: var(--app-radius-card, 14px);
}

.filters-card-top {
  background: var(--app-surface-hero, linear-gradient(135deg, #1e2f4d 0%, #172338 58%, #131c2c 100%));
  border-bottom: var(--app-border, 1px solid #253347);
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.filters-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(245, 150, 110, 0.14);
  border: 1px solid rgba(245, 150, 110, 0.45);
  color: var(--app-accent-coral, #f5966e);
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  padding: 4px 11px;
  border-radius: 999px;
}

.top-right-meta {
  display: flex;
  align-items: center;
  gap: 10px;
}

.reset-all-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: rgba(51, 102, 214, 0.16);
  border: 1px solid rgba(51, 102, 214, 0.4);
  color: #93c5fd;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 4px 9px;
  border-radius: 999px;
  cursor: pointer;
}

.filters-count {
  font-size: 0.75rem;
  font-weight: 700;
  color: #8c9db5;
}

.filters-card-body {
  padding: 14px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.filters-row {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
}

.filter-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 36px;
  padding: 6px 8px;
  border-radius: 10px;
  background: var(--app-surface-recessed, #121a26);
  border: 1px solid #253347;
  color: #cbd5e1;
  font-size: 0.76rem;
  font-weight: 700;
  cursor: pointer;
  user-select: none;
  white-space: nowrap;
  overflow: hidden;
  transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease;
}

.filter-pill:hover {
  border-color: #384d6b;
  color: #f8fafc;
}

.filter-pill-active {
  background: var(--app-accent-coral, #f5966e);
  border-color: var(--app-accent-coral, #f5966e);
  color: #0f172a;
  box-shadow: 0 4px 14px rgba(245, 150, 110, 0.25);
}

.filter-pill-active:hover {
  border-color: var(--app-accent-coral, #f5966e);
  color: #0f172a;
}

/* Drugi rząd: Miasto + Kalendarz */
.secondary-filters-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.control-box {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 12px;
  border-radius: 10px;
  background: var(--app-surface-recessed, #121a26);
  border: 1px solid #253347;
  transition: border-color 0.16s ease, background-color 0.16s ease;
}

.control-box:hover {
  border-color: #384d6b;
}

.control-box-active {
  border-color: rgba(245, 150, 110, 0.65);
  background: rgba(245, 150, 110, 0.08);
}

.control-icon {
  font-size: 16px;
  color: var(--app-accent-coral, #f5966e);
  flex-shrink: 0;
}

.filter-select {
  width: 100%;
  min-height: 38px;
  color: #f1f5f9;
  font-size: 0.78rem;
  font-weight: 700;
  --placeholder-color: #cbd5e1;
  --padding-start: 0;
  --padding-end: 0;
}

.date-control-box {
  justify-content: space-between;
  padding-right: 8px;
}

.date-trigger-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
  height: 38px;
  padding: 0;
  background: transparent;
  border: none;
  color: #f1f5f9;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  text-align: left;
}

.date-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.clear-date-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: rgba(245, 150, 110, 0.15);
  border: none;
  color: #f5966e;
  font-size: 15px;
  cursor: pointer;
  flex-shrink: 0;
}

/* Okno modala kalendarza */
.date-picker-modal {
  --width: 92%;
  --max-width: 390px;
  --height: auto;
  --border-radius: 16px;
  --background: #182230;
  --box-shadow: 0 24px 48px rgba(0, 0, 0, 0.6);
}

/* Pusty stan */
.empty-state-card {
  text-align: center;
}

.empty-state-body {
  padding: 32px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.empty-icon {
  font-size: 36px;
  color: #f5966e;
  margin-bottom: 4px;
}

.empty-state-body h3 {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 800;
  color: #f8fafc;
}

.empty-state-body p {
  margin: 0;
  font-size: 0.82rem;
  color: #8c9db5;
}

.empty-reset-btn {
  margin-top: 10px;
}

@media (max-width: 540px) {
  .filters-card-body {
    padding: 12px;
  }

  .filters-row {
    gap: 5px;
  }

  .filter-pill {
    padding: 6px 2px;
    font-size: 0.68rem;
    letter-spacing: -0.02em;
  }
}
</style>
