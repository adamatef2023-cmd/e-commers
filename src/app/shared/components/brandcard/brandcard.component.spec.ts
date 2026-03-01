import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrandcardComponent } from './brandcard.component';

describe('BrandcardComponent', () => {
  let component: BrandcardComponent;
  let fixture: ComponentFixture<BrandcardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrandcardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BrandcardComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
