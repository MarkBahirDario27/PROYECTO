import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisAlojamientos } from './mis-alojamientos';

describe('MisAlojamientos', () => {
  let component: MisAlojamientos;
  let fixture: ComponentFixture<MisAlojamientos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisAlojamientos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisAlojamientos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
