import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValueDriverCategoryComponent } from './value-driver-category.component';

describe('ValueDriverCategoryComponent', () => {
  let component: ValueDriverCategoryComponent;
  let fixture: ComponentFixture<ValueDriverCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ValueDriverCategoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValueDriverCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
