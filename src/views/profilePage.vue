<script setup lang="ts">
import {
  documentTextOutline,
  locationOutline,
  mailOutline,
  checkmarkCircleOutline,
  ticketOutline,
} from 'ionicons/icons';
</script>

<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button color="primary"></ion-menu-button>
        </ion-buttons>
        <ion-title>Twój Profil</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding" :fullscreen="true">
      <div class="app-container">
        <!-- 1. Główna karta profilu i statystyk -->
        <ion-card class="app-card profile-card">
          <div class="profile-banner">
            <span class="account-badge">
              <ion-icon :icon="checkmarkCircleOutline"></ion-icon>
              Konto aktywne
            </span>
          </div>

          <ion-card-content class="profile-body">
            <div class="avatar-row">
              <div class="avatar-ring">
                <ion-avatar class="profile-avatar">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80"
                    alt="Avatar użytkownika"
                  />
                </ion-avatar>
                <span class="online-dot"></span>
              </div>

              <div class="profile-identity">
                <span class="profile-subtitle">Uczestnik wydarzeń</span>
                <h1 class="profile-name">Jakub Mordal</h1>
                <p class="profile-handle">jakub@example.com</p>
              </div>
            </div>

            <!-- Pasek statystyk KPI (identyczny styl jak w EventDetailsPage) -->
            <div class="stats-grid">
              <div class="stat-item">
                <span class="stat-label">Wydarzenia</span>
                <strong class="stat-value">42</strong>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <span class="stat-label">Obserwuje</span>
                <strong class="stat-value">289</strong>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <span class="stat-label">Aktywne bilety</span>
                <strong class="stat-value text-coral">3</strong>
              </div>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- 2. Szybki skrót: Twoje zamówienia / bilety -->
        <div>
          <h4 class="app-section-title">Bilety i aktywność</h4>
          <ion-list class="app-list">
            <ion-item button :detail="true" lines="none" :router-link="{ name: 'events' }">
              <div slot="start" class="tile-icon tile-icon-coral">
                <ion-icon :icon="ticketOutline"></ion-icon>
              </div>
              <ion-label>
                <h2 class="item-heading">Twoje zamówienia</h2>
                <p class="item-sub">Przejdź do zakupionych biletów i wydarzeń</p>
              </ion-label>
            </ion-item>
          </ion-list>
        </div>

        <!-- 3. Dane profilu / Informacje (spójne kafelki jak w EventDetailsPage) -->
        <div>
          <h4 class="app-section-title">Informacje o koncie</h4>
          <ion-list class="app-list">
            <ion-item>
              <div slot="start" class="tile-icon tile-icon-blue">
                <ion-icon :icon="locationOutline"></ion-icon>
              </div>
              <ion-label>
                <p class="info-label">Lokalizacja</p>
                <h3 class="info-value">Polska</h3>
              </ion-label>
            </ion-item>

            <ion-item lines="none">
              <div slot="start" class="tile-icon tile-icon-blue">
                <ion-icon :icon="mailOutline"></ion-icon>
              </div>
              <ion-label>
                <p class="info-label">Adres e-mail</p>
                <h3 class="info-value">jakub@example.com</h3>
              </ion-label>
            </ion-item>
          </ion-list>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<style scoped>
.profile-card {
  overflow: hidden;
}

.profile-banner {
  height: 84px;
  background: var(--app-surface-hero, linear-gradient(135deg, #1e2f4d 0%, #172338 58%, #131c2c 100%));
  border-bottom: var(--app-border, 1px solid #253347);
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  padding: 14px 16px;
}

.account-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: rgba(16, 185, 129, 0.16);
  border: 1px solid rgba(52, 211, 153, 0.4);
  color: #34d399;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 4px 10px;
  border-radius: 999px;
}

.profile-body {
  padding: 0 18px 18px;
}

.avatar-row {
  display: flex;
  align-items: flex-end;
  gap: 16px;
  margin-top: -32px;
  margin-bottom: 18px;
}

.avatar-ring {
  position: relative;
  padding: 3px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3366d6, #f5966e);
  flex-shrink: 0;
}

.profile-avatar {
  width: 78px;
  height: 78px;
  border: 3px solid var(--app-surface-card, #182230);
}

.online-dot {
  position: absolute;
  bottom: 4px;
  right: 4px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #34d399;
  border: 2.5px solid var(--app-surface-card, #182230);
}

.profile-identity {
  display: flex;
  flex-direction: column;
  padding-bottom: 2px;
}

.profile-subtitle {
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: #93c5fd;
}

.profile-name {
  font-size: 1.35rem;
  font-weight: 800;
  margin: 2px 0 0;
  color: #f8fafc;
  letter-spacing: -0.015em;
}

.profile-handle {
  font-size: 0.8rem;
  color: #8c9db5;
  margin: 2px 0 0;
}

/* Pasek KPI ujednolicony z EventDetailsPage */
.stats-grid {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 10px;
  border-radius: 12px;
  background: var(--app-surface-recessed, #121a26);
  border: var(--app-border, 1px solid #253347);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  text-align: center;
}

.stat-label {
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #8c9db5;
}

.stat-value {
  font-size: 1.15rem;
  font-weight: 800;
  color: #f8fafc;
  margin-top: 3px;
}

.text-coral {
  color: #f5966e;
}

.stat-divider {
  width: 1px;
  height: 28px;
  background: #253347;
}

/* Kafelki ikon ujednolicone z EventDetailsPage */
.tile-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 19px;
  flex-shrink: 0;
  margin-right: 14px;
}

.tile-icon-blue {
  background: rgba(51, 102, 214, 0.16);
  border: 1px solid rgba(51, 102, 214, 0.35);
  color: #93c5fd;
}

.tile-icon-coral {
  background: rgba(245, 150, 110, 0.14);
  border: 1px solid rgba(245, 150, 110, 0.32);
  color: #f5966e;
}

.info-label {
  font-size: 0.68rem;
  color: #8c9db5;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 600;
}

.info-value {
  font-size: 0.94rem;
  font-weight: 700;
  color: #f8fafc;
  margin-top: 2px;
}

.item-heading {
  font-weight: 700;
  font-size: 0.95rem;
  color: #f8fafc;
}

.item-sub {
  font-size: 0.78rem;
  color: #8c9db5;
  margin-top: 2px;
}
</style>
