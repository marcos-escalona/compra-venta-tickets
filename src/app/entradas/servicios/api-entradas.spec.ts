import { TestBed } from '@angular/core/testing';

import { ApiEntradas } from './api-entradas';

describe('ApiEntradas', () => {
  let service: ApiEntradas;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiEntradas);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
