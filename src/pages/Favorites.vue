<template>
  <main class="page">
    <h1>我的收藏</h1>
    <EmptyState v-if="!spotStore.favoriteSpots.length" title="还没有收藏" :description="messages.emptyFavorites" />
    <section class="grid">
      <SpotCard
        v-for="spot in spotStore.favoriteSpots"
        :key="spot.id"
        :spot="spot"
        :is-fav="true"
        @favorite="spotStore.removeFavorite"
        @add="addSpot"
      />
    </section>
  </main>
</template>
<script setup lang="ts">
import { useTripStore } from '../stores/tripStore';
import { useSpotStore } from '../stores/spotStore';
import { useDayPlanStore } from '../stores/dayPlanStore';
import SpotCard from '../components/common/SpotCard.vue';
import EmptyState from '../components/common/EmptyState.vue';
import { messages } from '../constants/messages';
const tripStore = useTripStore();
const spotStore = useSpotStore();
const dayPlanStore = useDayPlanStore();
function addSpot(id: string) {
  const tripId = tripStore.trips[0]?.id || tripStore.createTrip();
  dayPlanStore.addSpot(tripId, id, 1);
}
</script>
