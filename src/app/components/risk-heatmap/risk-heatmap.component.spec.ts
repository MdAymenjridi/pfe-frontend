import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RiskHeatmapComponent } from './risk-heatmap.component';

describe('RiskHeatmapComponent', () => {
  let component: RiskHeatmapComponent;
  let fixture: ComponentFixture<RiskHeatmapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RiskHeatmapComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RiskHeatmapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
