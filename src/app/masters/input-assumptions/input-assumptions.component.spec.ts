import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputAssumptionsComponent } from './input-assumptions.component';

describe('InputAssumptionsComponent', () => {
  let component: InputAssumptionsComponent;
  let fixture: ComponentFixture<InputAssumptionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InputAssumptionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputAssumptionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
