import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Articoli } from './articoli';

describe('Articoli', () => {
  let component: Articoli;
  let fixture: ComponentFixture<Articoli>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Articoli]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Articoli);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
