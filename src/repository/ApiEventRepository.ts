import type { EventRepository } from '@/repository/EventRepository';
import type { Event } from '@/types/Event'
import type { EventFilter } from "@/types/EventFilter";
// import type { EventFilter } from '@/types/EventFilter';

function toIsoDate(dateStr: string): string {
  const clean = dateStr.slice(0, 10);
  if (/^\d{2}\.\d{2}\.\d{4}$/.test(clean)) {
    const [day, month, year] = clean.split('.');
    return `${year}-${month}-${day}`;
  }
  return clean;
}

const apiUrl = 'http://localhost:3001';

export class ApiEventRepository implements EventRepository {
  async getAllEvents(): Promise<Event[]> {
    const result = await fetch(`${apiUrl}/events`);
    if (!result.ok) {
      throw new Error(`${result.status}`);
    }
    return result.json();
  }
  async getEventById(id: number): Promise<Event | null> {
    const result = await fetch(`${apiUrl}/events/${id}`);
    if (result.status === 404) return null;
    if (!result.ok) {
      throw new Error(`${result.status}`);
    }
    return result.json();
  }
  async getAllCities(): Promise<string[]> {
    const result = await this.getAllEvents();
    const mappedCities = Array.from(new Set(result.map((e) => e.venue.city)));
    return mappedCities;
  }

  async getAllEventTypes(): Promise<string[]> {
    const result = await this.getAllEvents();
    const filterd = Array.from(new Set(result.map((e) => e.eventType)));
    return filterd;
  }
  async getEventByFilter(filter?: EventFilter): Promise<Event[]> {
    const params = new URLSearchParams();
    if (filter?.eventType) {
      params.append('eventType', filter.eventType);
    }
    const query = params.toString();
    const res = await fetch(query ? `${apiUrl}/events?${query}` : `${apiUrl}/events`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const events: Event[] = await res.json();
    if (!filter) return events;
    const search = filter.search?.trim().toLowerCase();
    const fromIso = filter.dateFrom ? toIsoDate(filter.dateFrom) : undefined;
    const toIso = filter.dateTo ? toIsoDate(filter.dateTo) : undefined;

    return events.filter((e) => {
      const eventIso = toIsoDate(e.date);
      if (filter.location && e.venue.city !== filter.location) return false;
      if (fromIso && eventIso < fromIso) return false;
      if (toIso && eventIso > toIso) return false;
      if (filter.onlyAvailable && e.numberOfTakenPlaces >= e.numberOfPlaces) return false;
      if (
        search &&
        !e.name.toLowerCase().includes(search) &&
        !e.venue.name.toLowerCase().includes(search) &&
        !e.venue.city.toLowerCase().includes(search)
      ) {
        return false;
      }
      return true;
    });
  }
}

