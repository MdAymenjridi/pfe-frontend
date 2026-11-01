import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemediationsPageComponent } from './remediations-page.component';

describe('RemediationsPageComponent', () => {
  let component: RemediationsPageComponent;
  let fixture: ComponentFixture<RemediationsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemediationsPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RemediationsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
