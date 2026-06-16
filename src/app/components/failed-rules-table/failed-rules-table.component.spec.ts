import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FailedRulesTableComponent } from './failed-rules-table.component';

describe('FailedRulesTableComponent', () => {
  let component: FailedRulesTableComponent;
  let fixture: ComponentFixture<FailedRulesTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FailedRulesTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FailedRulesTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
