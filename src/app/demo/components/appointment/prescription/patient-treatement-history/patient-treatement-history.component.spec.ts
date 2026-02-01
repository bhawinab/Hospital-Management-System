import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientTreatementHistoryComponent } from './patient-treatement-history.component';

describe('PatientTreatementHistoryComponent', () => {
  let component: PatientTreatementHistoryComponent;
  let fixture: ComponentFixture<PatientTreatementHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientTreatementHistoryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PatientTreatementHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
