import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditCategoryComponentComponent } from './add-edit-category-component.component';

describe('AddEditCategorySubComponentComponent', () => {
  let component: AddEditCategoryComponentComponent;
  let fixture: ComponentFixture<AddEditCategoryComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddEditCategoryComponentComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AddEditCategoryComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
