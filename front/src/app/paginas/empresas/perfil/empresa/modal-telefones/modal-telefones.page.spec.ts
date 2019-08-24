import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalTelefonesPage } from './modal-telefones.page';

describe('ModalTelefonesPage', () => {
  let component: ModalTelefonesPage;
  let fixture: ComponentFixture<ModalTelefonesPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalTelefonesPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalTelefonesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
