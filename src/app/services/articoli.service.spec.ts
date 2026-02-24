import { TestBed } from '@angular/core/testing';

import { Articoli } from './articoli.service';

describe('Articoli', () => {
  let service: Articoli;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Articoli);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
