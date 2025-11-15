import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarqueDetailComponent } from './marque-detail.component';

describe('MarqueDetailComponent', () => {
  let component: MarqueDetailComponent;
  let fixture: ComponentFixture<MarqueDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MarqueDetailComponent]
    });
    fixture = TestBed.createComponent(MarqueDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
