<script setup lang="ts">
import { useRoute } from 'vue-router';
import { computed, onMounted, ref } from 'vue';
import {
  appsOutline,
  musicalNotesOutline,
  easelOutline,
  sparklesOutline,
  micOutline,
} from 'ionicons/icons';
import EventComponent from '@/components/EventComponent.vue';
import { useEventStore } from '@/stores/eventStore';

const route = useRoute();
const store = useEventStore();

// Tylko wizualne zaznaczenie klikniętego przycisku (bez filtrowania listy)
const activeFilter = ref('Wszystkie');

const filterButtons = [
  { label: 'Wszystkie', value: 'Wszystkie', icon: appsOutline },
  { label: 'Koncert', value: 'Koncert', icon: musicalNotesOutline },
  { label: 'Spektakl', value: 'Spektakl', icon: easelOutline },
  { label: 'Festiwal', value: 'Festiwal', icon: sparklesOutline },
  { label: 'Stand-up', value: 'Stand-up', icon: micOutline },
];

const cities=["Warszawa","Krak"];

onMounted(() => store.getEvents());
const events = computed(() => store.events);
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

    <IonContent class="ion-padding" :fullscreen="true">
      <div class="app-container">
        <!-- Karta wyszukiwarki i filtrów -->
        <ion-card class="app-card filters-card">
          <div class="filters-card-top">
            <span class="filters-badge">Filtruj wydarzenia</span>
            <span class="filters-count">{{ events.length }} pozycji</span>
          </div>

          <div class="filters-card-body">
            <ion-searchbar
              class="custom-searchbar"
              placeholder="Szukaj po nazwie, mieście, obiekcie lub dacie"
            ></ion-searchbar>

            <!-- Rząd 5 statycznych przycisków obok siebie — bez przewijania i bez skaczącego wskaźnika -->
            <div class="filters-row">
              <button
                v-for="item in filterButtons"
                :key="item.value"
                type="button"
                class="filter-pill"
                :class="{ 'filter-pill-active': activeFilter === item.value }"
                @click="activeFilter = item.value"
              >
                <ion-icon :icon="item.icon" class="filter-pill-icon"></ion-icon>
                <span>{{ item.label }}</span>
              </button>
            </div>
          </div>
        </ion-card>

        <event-component v-for="e in events" :key="e.id" :event="e" />
      </div>
    </IonContent>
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
}

.filters-badge {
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

.filters-count {
  font-size: 0.75rem;
  font-weight: 700;
  color: #8c9db5;
}

.filters-card-body {
  padding: 14px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.custom-searchbar {
  --background: var(--app-surface-recessed, #121a26);
  --color: #f8fafc;
  --placeholder-color: #64748b;
  --icon-color: #f5966e;
  --clear-button-color: #8c9db5;
  --border-radius: 10px;
  --box-shadow: none;
  padding: 0;
  min-height: 42px;
}

.custom-searchbar::part(container) {
  border: 1px solid #253347;
}

/* 5 równych kafelków obok siebie — zero przewijania, zero skakania */
.filters-row {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
}

.filter-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-height: 38px;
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
  transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
}

/* Na telefonach: ikonka nad napisem, żeby wszystkie 5 kafelków obok siebie mieściło pełny tekst */
@media (max-width: 540px) {
  .filters-card-body {
    padding: 12px;
  }

  .filters-row {
    gap: 5px;
  }

  .filter-pill {
    flex-direction: column;
    gap: 4px;
    padding: 8px 2px;
    font-size: 0.66rem;
    letter-spacing: -0.02em;
  }

  .filter-pill-icon {
    font-size: 17px;
  }
}

.filter-pill:hover {
  border-color: #384d6b;
  color: #f8fafc;
}

.filter-pill-icon {
  font-size: 15px;
  color: #f5966e;
  flex-shrink: 0;
  transition: color 0.16s ease;
}

/* Aktywny przycisk — identyczny koralowy styl jak przycisk "Bilet" */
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

.filter-pill-active .filter-pill-icon {
  color: #0f172a;
}
</style>
