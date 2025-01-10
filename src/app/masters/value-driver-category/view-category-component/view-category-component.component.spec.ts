import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewCategoryComponentComponent } from './view-category-component.component';

describe('ViewCategorySubComponentComponent', () => {
  let component: ViewCategoryComponentComponent;
  let fixture: ComponentFixture<ViewCategoryComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewCategoryComponentComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewCategoryComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
