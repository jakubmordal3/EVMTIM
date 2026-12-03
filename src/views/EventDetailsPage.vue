<script setup lang="ts">
import { computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { storeToRefs } from 'pinia';
import {
  calendarOutline,
  locationOutline,
  businessOutline,
  peopleOutline,
  ticketOutline,
  shareSocialOutline,
  checkmarkCircleOutline,
  alertCircleOutline,
} from 'ionicons/icons';
import { useEventStore } from '@/stores/eventStore';

const route = useRoute();
const store = useEventStore();
const { currentEvent: event } = storeToRefs(store);

// Ładuje wydarzenie po wejściu oraz przy każdej zmianie :id w adresie URL
watch(
  () => route.params.id,
  (newId) => {
    if (newId !== undefined) {
      store.getCurrentEventById(Number(newId));
    }
  },
  { immediate: true }
);

const availablePlaces = computed(() => {
  if (!event.value) return 0;
  return Math.max(0, event.value.numberOfPlaces - event.value.numberOfTakenPlaces);
});

const occupancyPercent = computed(() => {
  if (!event.value || event.value.numberOfPlaces === 0) return 0;
  return Math.round((event.value.numberOfTakenPlaces / event.value.numberOfPlaces) * 100);
});

const isSoldOut = computed(() => availablePlaces.value === 0);
</script>

<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/events" text="Wróć"></ion-back-button>
        </ion-buttons>
        <ion-title>{{ event ? event.name : 'Szczegóły wydarzenia' }}</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding" :fullscreen="true">
      <div v-if="event" class="app-container">
        <!-- Główna karta szczegółów wydarzenia -->
        <ion-card class="app-card post-card details-card">
          <div class="post-cover details-cover">
            <img :src="event.img" :alt="event.venue.name" class="post-cover-img" />
            <div class="cover-badges-row">
              <span class="cover-badge">{{ event.eventType }}</span>
              <span
                class="status-badge"
                :class="isSoldOut ? 'status-soldout' : 'status-available'"
              >
                <ion-icon :icon="isSoldOut ? alertCircleOutline : checkmarkCircleOutline"></ion-icon>
                {{ isSoldOut ? 'Wyprzedane' : `Wolne miejsca: ${availablePlaces}` }}
              </span>
            </div>
          </div>

          <ion-card-header class="details-header">
            <p class="event-id-label">ID WYDARZENIA #{{ event.id }}</p>
            <ion-card-title class="post-title details-title">
              {{ event.name }}
            </ion-card-title>
          </ion-card-header>

          <ion-card-content class="post-body details-body">
            <!-- Opis wydarzenia -->
            <div class="description-box">
              <h4 class="box-subtitle">Opis wydarzenia</h4>
              <p>{{ event.description }}</p>
            </div>

            <!-- Siatka szczegółowych informacji (Data, Miasto, Obiekt) -->
            <div class="info-grid">
              <div class="info-tile">
                <div class="tile-icon">
                  <ion-icon :icon="calendarOutline"></ion-icon>
                </div>
                <div class="tile-content">
                  <span class="tile-label">Data</span>
                  <strong class="tile-value">{{ event.date }}</strong>
                </div>
              </div>

              <div class="info-tile">
                <div class="tile-icon">
                  <ion-icon :icon="locationOutline"></ion-icon>
                </div>
                <div class="tile-content">
                  <span class="tile-label">Miasto</span>
                  <strong class="tile-value">{{ event.venue.city }}</strong>
                </div>
              </div>

              <div class="info-tile info-tile-wide">
                <div class="tile-icon">
                  <ion-icon :icon="businessOutline"></ion-icon>
                </div>
                <div class="tile-content">
                  <span class="tile-label">Miejsce / Obiekt (Venue)</span>
                  <strong class="tile-value">{{ event.venue.name }}</strong>
                  <strong class="tile-value">{{ event.venue.address }}</strong>
                </div>
              </div>
            </div>

            <!-- Sekcja puli miejsc i zapełnienia obiektu -->
            <div class="capacity-panel">
              <div class="capacity-header">
                <div class="capacity-title">
                  <ion-icon :icon="peopleOutline"></ion-icon>
                  <span>Zapełnienie obiektu</span>
                </div>
                <span class="capacity-percent">{{ occupancyPercent }}%</span>
              </div>

              <div class="progress-track">
                <div
                  class="progress-fill"
                  :class="{ 'progress-full': isSoldOut }"
                  :style="{ width: `${occupancyPercent}%` }"
                ></div>
              </div>

              <div class="capacity-stats">
                <div class="cap-stat">
                  <span class="cap-label">Całkowita pula</span>
                  <strong class="cap-val">{{ event.numberOfPlaces }}</strong>
                </div>
                <div class="cap-divider"></div>
                <div class="cap-stat">
                  <span class="cap-label">Zajęte miejsca</span>
                  <strong class="cap-val">{{ event.numberOfTakenPlaces }}</strong>
                </div>
                <div class="cap-divider"></div>
                <div class="cap-stat">
                  <span class="cap-label">Pozostało wolnych</span>
                  <strong class="cap-val" :class="isSoldOut ? 'text-danger' : 'text-coral'">
                    {{ availablePlaces }}
                  </strong>
                </div>
              </div>
            </div>

            <!-- Przycisk zakupu biletu -->
            <ion-button
              expand="block"
              shape="round"
              size="large"
              class="cta-btn"
              :disabled="isSoldOut"
            >
              <ion-icon slot="start" :icon="ticketOutline"></ion-icon>
              {{ isSoldOut ? 'Brak wolnych biletów' : 'Kup bilet na wydarzenie' }}
            </ion-button>

            <div class="reactions-bar">
              <span class="organizer-note">Organizator zweryfikowany</span>
              <ion-button fill="clear" size="small" color="medium">
                <ion-icon slot="start" :icon="shareSocialOutline"></ion-icon>
                Udostępnij
              </ion-button>
            </div>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<style scoped>
.details-cover {
  height: 220px;
}

.cover-badges-row {
  position: relative;
  z-index: 3;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 5px 11px;
  border-radius: 999px;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.status-available {
  background: rgba(16, 185, 129, 0.18);
  border: 1px solid rgba(52, 211, 153, 0.45);
  color: #34d399;
}

.status-soldout {
  background: rgba(248, 113, 113, 0.2);
  border: 1px solid rgba(248, 113, 113, 0.45);
  color: #f87171;
}

.details-header {
  padding-bottom: 8px;
}

.event-id-label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #64748b;
  margin: 0 0 4px;
}

.details-title {
  font-size: 1.5rem;
}

.details-body {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.description-box {
  padding: 14px;
  border-radius: 12px;
  background: var(--app-surface-recessed, #121a26);
  border: var(--app-border, 1px solid #253347);
}

.box-subtitle {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: #8c9db5;
  margin: 0 0 6px;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.info-tile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--app-surface-recessed, #121a26);
  border: var(--app-border, 1px solid #253347);
}

.info-tile-wide {
  grid-column: span 2;
}

.tile-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: rgba(51, 102, 214, 0.16);
  border: 1px solid rgba(51, 102, 214, 0.35);
  color: #93c5fd;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.tile-content {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.tile-label {
  font-size: 0.68rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #8c9db5;
}

.tile-value {
  font-size: 0.92rem;
  font-weight: 700;
  color: #f8fafc;
  margin-top: 2px;
}

/* Panel zapełnienia miejsc */
.capacity-panel {
  padding: 16px;
  border-radius: 12px;
  background: var(--app-surface-recessed, #121a26);
  border: var(--app-border, 1px solid #253347);
}

.capacity-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.capacity-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #f8fafc;
}

.capacity-title ion-icon {
  color: #f5966e;
  font-size: 17px;
}

.capacity-percent {
  font-size: 0.88rem;
  font-weight: 800;
  color: #f5966e;
}

.progress-track {
  width: 100%;
  height: 8px;
  border-radius: 999px;
  background: #1e2a3c;
  overflow: hidden;
  margin-bottom: 14px;
}

.progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #3366d6, #f5966e);
  transition: width 0.35s ease;
}

.progress-full {
  background: #f87171;
}

.capacity-stats {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid #253347;
}

.cap-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  text-align: center;
}

.cap-label {
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #8c9db5;
}

.cap-val {
  font-size: 1.08rem;
  font-weight: 800;
  color: #f8fafc;
  margin-top: 3px;
}

.cap-divider {
  width: 1px;
  height: 28px;
  background: #253347;
}

.text-coral {
  color: #f5966e;
}

.text-danger {
  color: #f87171;
}

.organizer-note {
  font-size: 0.75rem;
  color: #64748b;
}
</style>
