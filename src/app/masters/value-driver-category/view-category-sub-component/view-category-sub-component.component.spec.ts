import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewCategorySubComponentComponent } from './view-category-sub-component.component';

describe('ViewCategorySubComponentComponent', () => {
  let component: ViewCategorySubComponentComponent;
  let fixture: ComponentFixture<ViewCategorySubComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewCategorySubComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewCategorySubComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
