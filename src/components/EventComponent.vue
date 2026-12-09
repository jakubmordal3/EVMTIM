<script setup lang="ts">
import {
  timeOutline,
  starOutline,
  arrowForwardOutline,
  shareSocialOutline,
  locationOutline,
  checkmarkOutline,
} from 'ionicons/icons';
import { computed, ref } from 'vue';
import { useEventStore } from '@/stores/eventStore';
import type { Event } from '@/types/Event';
const store = useEventStore();

const props = defineProps<{
  event: Event;
}>();

const copied = ref(false);

async function copyLink() {
  await navigator.clipboard.writeText(`${window.location.origin}/events/${props.event.id}`);
  copied.value = true;
  setTimeout(() => (copied.value = false), 2000);
}
</script>

<template>
  <div v-if="event" class="app-container">
    <ion-card class="app-card post-card">
      <div class="post-cover">
        <img :src="event.img" :alt="event.venue.name" class="post-cover-img" />

        <span class="cover-badge">{{ event.eventType }}</span>
      </div>

      <ion-item lines="none" class="author-item">
        <ion-avatar slot="start" class="author-avatar">
          <span>{{ event.venue.city.slice(0, 2).toUpperCase() }}</span>
        </ion-avatar>
        <ion-label>
          <p class="author-meta"><ion-icon :icon="timeOutline" class="meta-icon"></ion-icon> {{ event.date }}</p>
          <p class="author-meta">
            <ion-icon :icon="locationOutline" class="meta-icon"></ion-icon> {{ event.venue.city }}
          </p>
        </ion-label>
      </ion-item>

      <ion-card-header class="post-header">
        <ion-card-title class="post-title"> {{ event.name }} </ion-card-title>
      </ion-card-header>

      <ion-card-content class="post-body">
        {{ event.description }}
        <ion-button
          expand="block"
          shape="round"
          size="large"
          class="cta-btn"
          :router-link="{ name: 'particular', params: { id: event.id } }"
        >
          Bilet
          <ion-icon slot="end" :icon="arrowForwardOutline"></ion-icon>
        </ion-button>

        <!-- Pasek reakcji -->
        <div class="reactions-bar">
          <ion-button fill="clear" size="small" color="danger">
            <ion-icon slot="start" :icon="starOutline"></ion-icon>
            Obserwuj
          </ion-button>
          <ion-button fill="clear" size="small" :color="copied" @click="copyLink">
            <ion-icon slot="start" :icon="copied ? checkmarkOutline : shareSocialOutline"></ion-icon>
            {{ copied ? 'Skopiowano' : 'Udostępnij link' }}
            <ion-toast :is-open="copied" message="Skopiowano link do schowka" :duration="2000" />
          </ion-button>
        </div>
      </ion-card-content>
    </ion-card>
  </div>
</template>
