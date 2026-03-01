import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShappingadressComponent } from './shappingadress.component';

describe('ShappingadressComponent', () => {
  let component: ShappingadressComponent;
  let fixture: ComponentFixture<ShappingadressComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShappingadressComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShappingadressComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
