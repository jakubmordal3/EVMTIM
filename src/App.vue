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
} from '@ionic/vue';
import { documentTextOutline, personOutline } from 'ionicons/icons';
import { useRoute } from 'vue-router';

const route = useRoute();

const menuItems = [
  { title: 'Wydarzenia', routeName: 'events', to: { name: 'events', params: { id: 1 } }, icon: documentTextOutline },
  { title: 'Profil', routeName: 'profile', to: { name: 'profile', params: { id: 1 } }, icon: personOutline },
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
.menu-toolbar {
  --background: var(--app-sidebar-bg, #0f1521);
  --border-color: #1f2b3d;
}

.menu-list {
  background: transparent;
  padding: 0;
}

.menu-item {
  --border-radius: 10px;
  --background: transparent;
  --background-hover: rgba(255, 255, 255, 0.05);
  --color: #94a3b8;
  --min-height: 44px;
  margin-bottom: 4px;
  font-size: 0.9rem;
  font-weight: 600;
}

.menu-item ion-icon {
  font-size: 19px;
  color: #7c8ea8;
}

.menu-item.selected-item {
  --background: var(--app-accent-blue, #3366d6);
  --color: #ffffff;
  font-weight: 700;
}

.menu-item.selected-item ion-icon {
  color: #ffffff;
}
</style>
