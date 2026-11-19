<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonBadge,
  IonItem,
  IonLabel,
  IonList,
  IonIcon,
  IonChip,
  IonAvatar,
} from '@ionic/vue';
import {
  personOutline,
  documentTextOutline,
  arrowForwardOutline,
  sparklesOutline,
} from 'ionicons/icons';
</script>

<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button color="primary"></ion-menu-button>
        </ion-buttons>
        <ion-title>Dashboard</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding" :fullscreen="true">
      <div class="app-container">


        <!-- 4. Przycisk główny z router-link -->
        <ion-button
          expand="block"
          shape="round"
          size="large"
          class="cta-btn"
          :router-link="{ name: 'profile', params: { id: 1 } }"
        >
          Wyszukaj
          <ion-icon slot="end" :icon="arrowForwardOutline"></ion-icon>
        </ion-button>

      </div>
    </ion-content>
  </ion-page>
</template>

<style scoped>
.hero-card {
  --background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #db2777 100%);
  --color: #ffffff;
  box-shadow: 0 12px 28px -6px rgba(79, 70, 229, 0.35);
}
.chips-wrapper ion-chip {
  margin: 0;
  font-weight: 600;
}

.item-heading {
  font-weight: 700;
  font-size: 0.95rem;
}

.item-sub {
  font-size: 0.8rem;
  margin-top: 2px;
}

.avatar-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-icon ion-icon {
  font-size: 22px;
}

.avatar-indigo {
  background-color: rgba(79, 70, 229, 0.14);
  color: #4f46e5;
}

.avatar-purple {
  background-color: rgba(124, 58, 237, 0.14);
  color: #7c3aed;
}

.cta-btn {
  --box-shadow: 0 8px 20px -4px rgba(var(--ion-color-primary-rgb), 0.4);
  font-weight: 700;
}
</style>