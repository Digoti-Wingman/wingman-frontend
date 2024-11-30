import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditCategorySubComponentComponent } from './add-edit-category-sub-component.component';

describe('AddEditCategorySubComponentComponent', () => {
  let component: AddEditCategorySubComponentComponent;
  let fixture: ComponentFixture<AddEditCategorySubComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddEditCategorySubComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditCategorySubComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
