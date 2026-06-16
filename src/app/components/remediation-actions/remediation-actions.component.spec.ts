import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemediationActionsComponent } from './remediation-actions.component';

describe('RemediationActionsComponent', () => {
  let component: RemediationActionsComponent;
  let fixture: ComponentFixture<RemediationActionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemediationActionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RemediationActionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
