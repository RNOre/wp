import {inject, Injectable} from '@angular/core';
import {SportsApiService} from './ApiService';
import {delay, map, Observable} from 'rxjs';
import {Sport, Spot, Event} from '../interfaces/global.interface';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class MockApi extends SportsApiService {
  private readonly BASE_URL = 'assets/mocks';
  private $http = inject(HttpClient);

  getSports(): Observable<Sport[]> {
    return this.$http.get<Sport[]>(`${this.BASE_URL}/sports.json`).pipe(delay(300));
  }

  getSpots(sportId: number): Observable<Spot[]> {
    return this.$http.get<Spot[]>(`${this.BASE_URL}/sports.json`).pipe(
      delay(300),
      map(spot => spot.filter(v => v.sport.id === sportId))
    );
  }

  getEvents(spotId: number): Observable<Event[]> {
    return this.$http.get<Event[]>(`${this.BASE_URL}/sports.json`).pipe(
      delay(300),
      map(e=> e.filter(v => v.spot.id === spotId))
    )
  }
}
