import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionComplianceComponent } from './section-compliance.component';

describe('SectionComplianceComponent', () => {
  let component: SectionComplianceComponent;
  let fixture: ComponentFixture<SectionComplianceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionComplianceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectionComplianceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
