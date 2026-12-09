// import events from "@/data/EventsData.json"
// import type { EventRepository } from '@/repository/EventRepository';
// import type {Event} from "@/types/Event"
// import type { EventFilter } from '@/types/EventFilter';
//
// export class JsonEventRepository implements EventRepository {
//   async getAllCities() {
//     const setOfCityEvents=[new Set(events.map(e=>e.venue.city))]
//     return setOfCityEvents;
//   }
//   async getEventById(id: number): Promise<Event | null> {
//     return events.find((e) => e.id === id) ?? null;
//   }
//   async getAllEvents(): Promise<Event[]> {
//     return events;
//   }
//   async getEventByFilter(filter?: EventFilter): Promise<Event[]> {
//     if (!filter) return events;
//     return events.filter((e) => {
//       if (filter?.eventType && e.eventType !== filter.eventType) return false;
//       if (filter.location && e.venue.city !== filter.location) return false;
//       if (filter.dateFrom && e.date < filter.dateFrom) return false;
//       if (filter.dateTo && e.date > filter.dateTo) return false;
//       if (filter.onlyAvailable && e.numberOfTakenPlaces >= e.numberOfPlaces) return false;
//       return true;})}
//   async getAllEventTypes(){
//     const setOfEventTypes=[new Set(events.map(e=>e.eventType))]
//     return setOfEventTypes;
//   }
// }
