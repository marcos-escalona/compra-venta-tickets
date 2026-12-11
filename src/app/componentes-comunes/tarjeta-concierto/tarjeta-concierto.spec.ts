import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarjetaConcierto } from './tarjeta-concierto';

describe('TarjetaConcierto', () => {
  let component: TarjetaConcierto;
  let fixture: ComponentFixture<TarjetaConcierto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaConcierto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TarjetaConcierto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
