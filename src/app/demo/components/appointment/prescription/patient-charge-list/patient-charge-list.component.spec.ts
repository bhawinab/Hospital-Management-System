import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientChargeListComponent } from './patient-charge-list.component';

describe('PatientChargeListComponent', () => {
  let component: PatientChargeListComponent;
  let fixture: ComponentFixture<PatientChargeListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientChargeListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PatientChargeListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
