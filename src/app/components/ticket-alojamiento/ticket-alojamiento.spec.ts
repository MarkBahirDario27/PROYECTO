import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TicketAlojamientoComponent } from './ticket-alojamiento';

describe('TicketAlojamiento', () => {
  let component: TicketAlojamientoComponent;
  let fixture: ComponentFixture<TicketAlojamientoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketAlojamientoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketAlojamientoComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
