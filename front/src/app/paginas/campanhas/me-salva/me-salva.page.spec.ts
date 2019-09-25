import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MeSalvaPage } from './me-salva.page';

describe('MeSalvaPage', () => {
  let component: MeSalvaPage;
  let fixture: ComponentFixture<MeSalvaPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MeSalvaPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MeSalvaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
