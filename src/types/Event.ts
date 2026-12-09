import type { Venue } from '@/types/Venue';


export interface Event {
  id: number;
  name: string;
  date: string;
  venue: Venue;
  img: string;
  eventType: string;
  description: string;
  numberOfPlaces: number;
  numberOfTakenPlaces: number;
}
