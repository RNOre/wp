import {ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {SportsApiService} from '../../core/services/ApiService';
import {toSignal} from '@angular/core/rxjs-interop';
import {FaIconComponent, FontAwesomeModule, IconDefinition} from '@fortawesome/angular-fontawesome';
import {faBasketball, faFutbol, faQuestion} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-sport-page',
  imports: [
    FaIconComponent,
    FontAwesomeModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sport-page.html',
  styleUrl: './sport-page.css',
})
export class SportPage {
  private api = inject(SportsApiService);
  sports = toSignal(this.api.getSports(), {initialValue: []});
  sportIcon(sportId: number): IconDefinition {
    switch (sportId) {
      case 1: return faFutbol;
      case 2: return faBasketball;
      default: return faQuestion;
    }
  }

  footballIcon = faFutbol;
  basketballIcon = faBasketball
}
