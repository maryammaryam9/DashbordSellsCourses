import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyviewComponent } from './dailyview.component';

describe('DailyviewComponent', () => {
  let component: DailyviewComponent;
  let fixture: ComponentFixture<DailyviewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DailyviewComponent]
    });
    fixture = TestBed.createComponent(DailyviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
