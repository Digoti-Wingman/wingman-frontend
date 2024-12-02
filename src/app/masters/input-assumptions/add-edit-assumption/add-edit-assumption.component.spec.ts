import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditAssumptionComponent } from './add-edit-assumption.component';

describe('AddEditAssumptionComponent', () => {
  let component: AddEditAssumptionComponent;
  let fixture: ComponentFixture<AddEditAssumptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddEditAssumptionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditAssumptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
