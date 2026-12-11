import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColaVirtual } from './cola-virtual';

describe('ColaVirtual', () => {
  let component: ColaVirtual;
  let fixture: ComponentFixture<ColaVirtual>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColaVirtual]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ColaVirtual);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
