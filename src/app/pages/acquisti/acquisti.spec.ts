import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Acquisti } from './acquisti';

describe('Acquisti', () => {
  let component: Acquisti;
  let fixture: ComponentFixture<Acquisti>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Acquisti]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Acquisti);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
