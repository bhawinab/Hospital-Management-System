import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewPetientDialogComponent } from './new-petient-dialog.component';

describe('NewPetientDialogComponent', () => {
  let component: NewPetientDialogComponent;
  let fixture: ComponentFixture<NewPetientDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewPetientDialogComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NewPetientDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
