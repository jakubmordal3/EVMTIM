<script setup lang="ts">
import {
  mailOutline,
  locationOutline,
  codeSlashOutline,
  personAddOutline,
  chatbubbleOutline,
  personOutline,
  documentTextOutline,
} from 'ionicons/icons';
import { useRoute } from 'vue-router';
import {
  IonAvatar,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
} from '@ionic/vue';

const route = useRoute();
</script>

<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home" text="Wróć"></ion-back-button>
        </ion-buttons>
        <ion-title>Profil #{{ route.params.id }}</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding" :fullscreen="true">
      <div class="app-container">
        <!-- Karta z awatarem i statystykami -->
        <ion-card class="app-card profile-card">
          <ion-card-content class="profile-header">
            <div class="avatar-ring">
              <ion-avatar class="profile-avatar">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80"
                  alt="Avatar użytkownika"
                />
              </ion-avatar>
              <ion-badge color="success" class="online-badge">Online</ion-badge>
            </div>

            <h1 class="profile-name">Jakub Mordal</h1>
            <!-- Statystyki -->
            <div class="stats-grid">
              <div class="stat-item">
                <span class="stat-value">42</span>
                <span class="stat-label">Wydarzenia</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <span class="stat-value">289</span>
                <span class="stat-label">Obserwuje</span>
              </div>
            </div>
          </ion-card-content>
        </ion-card>

        <ion-card class="app-card-welcome hero-card-welcome">
          <ion-card-header>
            <div class="hero-top-row">
              <ion-card-subtitle class="hero-subtitle">Ekran Główny</ion-card-subtitle>
            </div>
            <ion-card-subtitle class="hero-title">Witaj ponownie! 👋</ion-card-subtitle>
          </ion-card-header>

          <ion-card-content class="hero-content"> hej </ion-card-content>
        </ion-card>

        <!-- Szczegóły profilu -->
        <div>
          <h4 class="app-section-title">Informacje</h4>
          <ion-list :inset="true" class="app-list">
            <ion-item>
              <ion-icon slot="start" :icon="locationOutline" color="secondary"></ion-icon>
              <ion-label>
                <p class="info-label">Lokalizacja</p>
                <h3 class="info-value">Polska</h3>
              </ion-label>
            </ion-item>

            <ion-item lines="none">
              <ion-icon slot="start" :icon="mailOutline" color="tertiary"></ion-icon>
              <ion-label>
                <p class="info-label">Kontakt</p>
                <h3 class="info-value">jakub@example.com</h3>
              </ion-label>
            </ion-item>

            <div>
              <ion-list :inset="true" class="app-list">

                <ion-item button :detail="true" lines="none" :router-link="{ name: 'post', params: { id: 1 } }">
                  <ion-avatar slot="start" class="avatar-icon avatar-purple">
                    <ion-icon :icon="documentTextOutline"></ion-icon>
                  </ion-avatar>
                  <ion-label>
                    <h2 class="item-heading">Twoje zamówienia</h2>
                    <p class="item-sub">Przejdź do zamówień</p>
                  </ion-label>
                </ion-item>
              </ion-list>
            </div>
          </ion-list>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<style scoped>
.profile-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 28px 20px 24px;
}

.avatar-ring {
  position: relative;
  padding: 4px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--ion-color-primary), var(--ion-color-secondary));
  margin-bottom: 14px;
}

.profile-avatar {
  width: 92px;
  height: 92px;
  border: 3px solid var(--ion-card-background, #ffffff);
}

.online-badge {
  position: absolute;
  bottom: 2px;
  right: -6px;
  font-size: 0.65rem;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 999px;
  border: 2px solid var(--ion-card-background, #ffffff);
}

.profile-name {
  font-size: 1.35rem;
  font-weight: 800;
  margin: 0;
  color: var(--ion-text-color);
}

.profile-role {
  font-size: 0.85rem;
  color: var(--ion-color-medium, #64748b);
  margin: 4px 0 20px;
}

.stats-grid {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 14px 8px;
  border-radius: 16px;
  background: rgba(148, 163, 184, 0.1);
  margin-bottom: 20px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}

.stat-value {
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--ion-text-color);
}

.stat-label {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--ion-color-medium, #64748b);
  margin-top: 2px;
}

.stat-divider {
  width: 1px;
  height: 28px;
  background: rgba(148, 163, 184, 0.25);
}

.actions-row {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.action-btn {
  margin: 0;
  font-weight: 600;
  --box-shadow: none;
}

.info-label {
  font-size: 0.75rem;
  color: var(--ion-color-medium, #64748b);
}

.info-value {
  font-size: 0.95rem;
  font-weight: 600;
  margin-top: 2px;
}

.hero-top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.hero-subtitle {
  --color: rgba(255, 255, 255, 0.85);
  font-weight: 600;
  letter-spacing: 0.06em;
  font-size: 0.72rem;
  text-transform: uppercase;
}

.hero-badge {
  --color: #4f46e5;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
}

.hero-title {
  --color: #ffffff;
  font-size: 1.55rem;
  font-weight: 800;
}

.hero-content {
  color: rgba(255, 255, 255, 0.92);
  font-size: 0.92rem;
  line-height: 1.5;
}

.chips-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>