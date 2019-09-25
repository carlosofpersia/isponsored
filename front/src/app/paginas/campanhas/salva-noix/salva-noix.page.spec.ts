import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SalvaNoixPage } from './salva-noix.page';

describe('SalvaNoixPage', () => {
  let component: SalvaNoixPage;
  let fixture: ComponentFixture<SalvaNoixPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SalvaNoixPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SalvaNoixPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
