<template>
  <q-layout view="lHh Lpr lFf">

    <!-- Sidebar / Drawer -->
    <q-drawer show-if-above bordered v-model="drawerOpen" width="250">
      <q-toolbar class="bg-grey-9 text-white">
        <q-avatar square size="40px" class="q-mr-sm">
          <img src="https://i.pravatar.cc/50" alt="User" />
        </q-avatar>
        <div>
          <div class="text-weight-bold">Louis Carter</div>
          <q-btn flat dense label="Editar" color="yellow" class="text-xs" />
        </div>
      </q-toolbar>

      <q-list padding>
        <q-item clickable v-ripple>
          <q-item-section avatar>📊</q-item-section>
          <q-item-section>Dashboard</q-item-section>
        </q-item>
        <q-item clickable v-ripple>
          <q-item-section avatar>⚡</q-item-section>
          <q-item-section>Activity</q-item-section>
        </q-item>
        <q-item clickable v-ripple>
          <q-item-section avatar>📅</q-item-section>
          <q-item-section>Schedule</q-item-section>
        </q-item>
        <q-item clickable v-ripple>
          <q-item-section avatar>⚙️</q-item-section>
          <q-item-section>Settings</q-item-section>
        </q-item>
      </q-list>

      <div class="q-pa-md">
        <q-toggle
          v-model="darkMode"
          label="🌙 Dark"
          color="yellow"
          checked-icon="check"
        />
      </div>
    </q-drawer>

    <!-- Header -->
    <q-header elevated class="bg-grey-9 text-white">
      <q-toolbar>
        <q-btn flat dense round icon="menu" @click="drawerOpen = !drawerOpen" />
        <q-toolbar-title>Statistics</q-toolbar-title>
        <q-input
          dense
          rounded
          filled
          placeholder="Search..."
          v-model="search"
          class="q-mx-md bg-grey-8 text-white"
        />
        <q-btn color="yellow" label="Upgrade" />
      </q-toolbar>
    </q-header>

    <!-- Contenedor de páginas -->
    <q-page-container>
      <q-page class="q-pa-md bg-grey-2">

        <!-- Grid de Cards -->
        <q-card-section class="q-gutter-md">
          <q-card class="bg-grey-9 text-white">
            <q-card-section>
              <div class="text-subtitle2">Website Traffic</div>
              <div class="text-h4 text-yellow">12k</div>
              <div class="q-mt-md">
                <div class="q-mb-xs flex justify-between text-caption">
                  <span>Social Media</span>
                  <span>78%</span>
                </div>
                <q-linear-progress color="yellow" value="0.78" class="q-mb-sm" />
                <div class="q-mb-xs flex justify-between text-caption">
                  <span>Organic Search</span>
                  <span>22%</span>
                </div>
                <q-linear-progress color="yellow" value="0.22" />
              </div>
            </q-card-section>
          </q-card>

          <q-card class="bg-grey-9 text-white flex flex-center q-pa-md">
            <div class="text-center">
              <div class="text-subtitle2 q-mb-sm">Full Report / 2023</div>
              <q-btn color="yellow" label="Download Report" />
            </div>
          </q-card>

          <q-card class="bg-grey-9 text-white q-pa-md">
            <div class="text-subtitle2">Bounce Rate</div>
            <div class="text-h4 q-mt-sm">23%</div>
            <div class="text-caption text-grey-5">+10% since last day</div>
          </q-card>

          <q-card class="bg-grey-9 text-white q-pa-md">
            <div class="text-subtitle2">ROI</div>
            <div class="text-h4 text-yellow q-mt-sm">283%</div>
            <div class="text-caption text-grey-5">Return On Investment</div>
            <div class="q-mt-md bg-grey-8 q-pa-md text-grey-5 flex justify-center items-center" style="height:80px;">
              📈 (Aquí puedes integrar un gráfico real)
            </div>
          </q-card>

          <q-card class="bg-grey-9 text-white flex flex-center q-pa-md">
            <div class="text-center">
              <img src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200"
                class="rounded-lg q-mb-sm" alt="AI" />
              <q-badge color="yellow" class="text-black">Web Score with AI</q-badge>
            </div>
          </q-card>

          <q-card class="bg-grey-9 text-white q-pa-md">
            <div class="text-subtitle2">Customer Churn Rate</div>
            <div class="q-mt-md bg-grey-8 q-pa-md text-grey-5 flex justify-center items-center" style="height:160px;">
              📊 (Aquí puedes integrar un gráfico real)
            </div>
          </q-card>
        </q-card-section>

      </q-page>
    </q-page-container>

  </q-layout>
</template>

<script setup>
import { ref } from 'vue'

const drawerOpen = ref(true)
const darkMode = ref(false)
const search = ref('')
</script>

<style scoped>
.bg-yellow {
  color: #facc15;
}
</style>
