import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiSecurityInsightsComponent } from './ai-security-insights.component';

describe('AiSecurityInsightsComponent', () => {
  let component: AiSecurityInsightsComponent;
  let fixture: ComponentFixture<AiSecurityInsightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiSecurityInsightsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AiSecurityInsightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
