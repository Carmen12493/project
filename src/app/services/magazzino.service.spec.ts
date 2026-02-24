import { TestBed } from '@angular/core/testing';

import { Magazzino } from './magazzino.service';

describe('Magazzino', () => {
  let service: Magazzino;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Magazzino);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
