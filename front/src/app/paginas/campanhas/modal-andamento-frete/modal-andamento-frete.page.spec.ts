import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalAndamentoFretePage } from './modal-andamento-frete.page';

describe('ModalAndamentoFretePage', () => {
  let component: ModalAndamentoFretePage;
  let fixture: ComponentFixture<ModalAndamentoFretePage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ModalAndamentoFretePage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalAndamentoFretePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
