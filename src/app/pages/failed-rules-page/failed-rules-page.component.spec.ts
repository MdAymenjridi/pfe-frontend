import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FailedRulesPageComponent } from './failed-rules-page.component';

describe('FailedRulesPageComponent', () => {
  let component: FailedRulesPageComponent;
  let fixture: ComponentFixture<FailedRulesPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FailedRulesPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FailedRulesPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
