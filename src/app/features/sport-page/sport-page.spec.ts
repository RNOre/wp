import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SportPage } from './sport-page';

describe('SportPage', () => {
  let component: SportPage;
  let fixture: ComponentFixture<SportPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SportPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SportPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
