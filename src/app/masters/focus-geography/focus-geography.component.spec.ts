import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FocusGeographyComponent } from './focus-geography.component';

describe('FocusGeographyComponent', () => {
  let component: FocusGeographyComponent;
  let fixture: ComponentFixture<FocusGeographyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FocusGeographyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FocusGeographyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
