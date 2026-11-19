<script setup lang="ts">
import {
  IonApp,
  IonRouterOutlet,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonIcon,
  IonLabel,
  IonMenuToggle,
  IonSplitPane,
  IonAvatar,
} from '@ionic/vue';
import { homeOutline, personOutline, documentTextOutline } from 'ionicons/icons';
import { useRoute } from 'vue-router';

const route = useRoute();

const menuItems = [
  { title: 'Profil', routeName: 'profile', to: { name: 'profile', params: { id: 1 } }, icon: personOutline },
  { title: 'Wydarzenia', routeName: 'post', to: { name: 'post', params: { id: 1 } }, icon: documentTextOutline },
];
</script>

<template>
  <ion-app>
    <ion-split-pane content-id="main-content">
      <ion-menu content-id="main-content" side="start" type="overlay">
        <ion-header>
          <ion-toolbar class="menu-toolbar">
            <ion-title>Nav</ion-title>
          </ion-toolbar>
        </ion-header>

        <ion-content class="ion-padding">

          <!-- Lista linków -->
          <ion-list lines="none" class="menu-list">
            <ion-menu-toggle :auto-hide="false" v-for="item in menuItems" :key="item.title">
              <ion-item
                button
                :router-link="item.to"
                router-direction="root"
                :class="{ 'selected-item': route.name === item.routeName }"
                class="menu-item"
              >
                <ion-icon slot="start" :icon="item.icon"></ion-icon>
                <ion-label>{{ item.title }}</ion-label>
              </ion-item>
            </ion-menu-toggle>
          </ion-list>
        </ion-content>
      </ion-menu>

      <ion-router-outlet id="main-content" />
    </ion-split-pane>
  </ion-app>
</template>

<style scoped>
.menu-user-box {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  margin-bottom: 16px;
  border-radius: 16px;
  background: rgba(var(--ion-color-primary-rgb), 0.08);
}

.menu-avatar {
  width: 44px;
  height: 44px;
  background: linear-gradient(135deg, var(--ion-color-primary), var(--ion-color-secondary));
  color: #ffffff;
  font-weight: 700;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.menu-user-info {
  display: flex;
  flex-direction: column;
}

.menu-user-info strong {
  font-size: 0.95rem;
  color: var(--ion-text-color);
}

.menu-user-info span {
  font-size: 0.75rem;
  color: var(--ion-color-medium);
}

.menu-list {
  background: transparent;
}

.menu-item {
  --border-radius: 12px;
  --background: transparent;
  margin-bottom: 4px;
  font-weight: 600;
}

.menu-item.selected-item {
  --background: rgba(var(--ion-color-primary-rgb), 0.12);
  --color: var(--ion-color-primary);
}

.menu-item.selected-item ion-icon {
  color: var(--ion-color-primary);
}
</style>