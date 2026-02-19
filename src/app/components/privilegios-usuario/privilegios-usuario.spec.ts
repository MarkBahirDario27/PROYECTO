import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivilegiosUsuarioComponent } from './privilegios-usuario';

describe('PrivilegiosUsuario', () => {
  let component: PrivilegiosUsuarioComponent;
  let fixture: ComponentFixture<PrivilegiosUsuarioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrivilegiosUsuarioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrivilegiosUsuarioComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
