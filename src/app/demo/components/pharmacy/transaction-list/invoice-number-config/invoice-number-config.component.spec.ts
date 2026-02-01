import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoiceNumberConfigComponent } from './invoice-number-config.component';

describe('InvoiceNumberConfigComponent', () => {
  let component: InvoiceNumberConfigComponent;
  let fixture: ComponentFixture<InvoiceNumberConfigComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvoiceNumberConfigComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InvoiceNumberConfigComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
