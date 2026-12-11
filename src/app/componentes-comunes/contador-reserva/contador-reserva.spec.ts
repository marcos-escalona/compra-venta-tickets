import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContadorReserva } from './contador-reserva';

describe('ContadorReserva', () => {
  let component: ContadorReserva;
  let fixture: ComponentFixture<ContadorReserva>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContadorReserva]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContadorReserva);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
