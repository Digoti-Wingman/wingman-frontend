import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentAssumptionsComponent } from './document-assumptions.component';

describe('DocumentAssumptionsComponent', () => {
  let component: DocumentAssumptionsComponent;
  let fixture: ComponentFixture<DocumentAssumptionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DocumentAssumptionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocumentAssumptionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
