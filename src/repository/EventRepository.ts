import type { Event } from '@/types/Event';
import type { EventFilter } from '@/types/EventFilter';

export interface EventRepository {
  getEventById(id: number): Promise<Event | null>;
  getEventByFilter(filter?: EventFilter): Promise<Event[]>;
  getAllEvents(): Promise<Event[]>;
  getAllCities(): Promise<string[]>;
  getAllEventTypes(): Promise<string[]>;
}
