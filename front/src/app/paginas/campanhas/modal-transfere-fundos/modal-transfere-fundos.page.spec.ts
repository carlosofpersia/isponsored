import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalTransfereFundosPage } from './modal-transfere-fundos.page';

describe('ModalTransfereFundosPage', () => {
  let component: ModalTransfereFundosPage;
  let fixture: ComponentFixture<ModalTransfereFundosPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ModalTransfereFundosPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalTransfereFundosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
