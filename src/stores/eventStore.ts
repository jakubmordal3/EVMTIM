import { defineStore} from 'pinia';
import {ref } from 'vue';

import { ApiEventRepository } from '@/repository/ApiEventRepository';
// import { JsonEventRepository } from '@/repository/JsonEventRepository';
import type {Event} from '@/types/Event';
import type { EventFilter } from '@/types/EventFilter';

// const repository= new JsonEventRepository();
const repository= new ApiEventRepository();

export const useEventStore=defineStore('Event',()=>{
  const events = ref<Event[]>([]);
  const currentEvent = ref<Event | null>(null);
  const filteredCities=ref<string[]>([])
  const eventTypes=ref<string[]>([])

  async function getAllEvents() {
    events.value = await repository.getAllEvents();
  }
  async function getEventById(id: number) {
    currentEvent.value = await repository.getEventById(id);
  }
  async function getEventsByFilter(filter?: EventFilter) {
    events.value = await repository.getEventByFilter(filter);
  }
  async function getAllCities(){
    filteredCities.value= await repository.getAllCities();
  }

  async function getAllEventTypes(){
    eventTypes.value= await repository.getAllEventTypes()
  }

  return {
    events,
    currentEvent,
    filteredCities,
    eventTypes,
    getAllEvents,
    getEventById,
    getEventsByFilter,
    getAllCities,
    getAllEventTypes,
  };

})
