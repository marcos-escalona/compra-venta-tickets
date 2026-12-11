import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReseteoContra } from './reseteo-contra';

describe('ReseteoContra', () => {
  let component: ReseteoContra;
  let fixture: ComponentFixture<ReseteoContra>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReseteoContra]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReseteoContra);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
