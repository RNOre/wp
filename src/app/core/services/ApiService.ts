import { Observable } from 'rxjs';
import {Sport, Spot, Event} from '../interfaces/global.interface';

export abstract class SportsApiService {
  abstract getSports(): Observable<Sport[]>;
  abstract getSpots(sportId: number): Observable<Spot[]>;
  abstract getEvents(spotId: number): Observable<Event[]>;
}
