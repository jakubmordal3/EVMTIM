<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonChip,
  IonLabel,
  IonAvatar,
  IonItem,
  IonIcon,
  IonButton,
} from '@ionic/vue';
import {
  heartOutline,
  chatbubbleOutline,
  shareSocialOutline,
  timeOutline,
  starOutline,
  arrowForwardOutline,
} from 'ionicons/icons';
import { useRoute } from 'vue-router';

const route = useRoute();
</script>

<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home" text="Wróć"></ion-back-button>
        </ion-buttons>
        <ion-title>Artykuł #{{ route.params.id }}</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding" :fullscreen="true">
      <div class="app-container">
        <!-- Główna karta artykułu -->
        <ion-card  vclass="app-card post-card">
          <div class="post-cover">
            <span class="cover-badge">Koncert</span>
          </div>

          <ion-item lines="none" class="author-item">
            <ion-avatar slot="start" class="author-avatar">
              <span></span>
            </ion-avatar>
            <ion-label>
              <h3 class="author-name">Organizator</h3>
              <p class="author-meta">
                <ion-icon :icon="timeOutline" class="meta-icon">{{}}</ion-icon>
              </p>
            </ion-label>
          </ion-item>

          <ion-card-header class="post-header">
            <ion-card-title class="post-title"> HappySad </ion-card-title>
          </ion-card-header>

          <ion-card-content class="post-body">
            <p>W sobotę 12.12.2026 Warszawa Koncert Happy sad w twoim mieście</p>
            <ion-button
              expand="block"
              shape="round"
              size="large"
              class="cta-btn"
              :router-link="{ name: 'profile', params: { id: 1 } }"
            >
              Bilet
              <ion-icon slot="end" :icon="arrowForwardOutline"></ion-icon>
            </ion-button>

            <!-- Pasek reakcji -->
            <div class="reactions-bar">
              <ion-button fill="clear" size="small" color="danger">
                <ion-icon slot="start" :icon="starOutline"></ion-icon>
                124
              </ion-button>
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
.post-card {
  overflow: hidden;
}

.post-cover {
  height: 150px;
  background: linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%);
  position: relative;
  display: flex;
  align-items: flex-end;
  padding: 16px;
}

.cover-badge {
  background: rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(8px);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 5px 12px;
  border-radius: 999px;
}

.author-item {
  --padding-start: 16px;
  --padding-top: 10px;
  --background: transparent;
}

.author-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--ion-color-primary);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.author-name {
  font-weight: 700;
  font-size: 0.92rem;
}

.author-meta {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  color: var(--ion-color-medium, #64748b);
  margin-top: 2px;
}

.meta-icon {
  font-size: 13px;
}

.post-header {
  padding-top: 6px;
}

.post-category {
  font-weight: 700;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.post-title {
  font-size: 1.3rem;
  font-weight: 800;
  line-height: 1.3;
  margin-top: 4px;
}

.post-body p {
  font-size: 0.92rem;
  line-height: 1.6;
  margin: 0;
}

.post-paragraph {
  margin-top: 12px !important;
}

.post-body code {
  background: rgba(99, 102, 241, 0.12);
  color: var(--ion-color-primary);
  padding: 2px 6px;
  border-radius: 6px;
  font-size: 0.82rem;
}

.tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 18px;
}

.tags-row ion-chip {
  margin: 0;
  height: 28px;
  font-size: 0.78rem;
  font-weight: 600;
}

.reactions-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 18px;
  padding-top: 12px;
  border-top: 1px solid rgba(148, 163, 184, 0.2);
}

.reactions-bar ion-button {
  margin: 0;
  font-weight: 600;
}
</style>