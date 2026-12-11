import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Taquilla } from './taquilla';

describe('Taquilla', () => {
  let component: Taquilla;
  let fixture: ComponentFixture<Taquilla>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Taquilla]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Taquilla);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
