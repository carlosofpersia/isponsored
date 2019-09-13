import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalAddFundosPage } from './modal-add-fundos.page';

describe('ModalProdutosPage', () => {
  let component: ModalAddFundosPage;
  let fixture: ComponentFixture<ModalAddFundosPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ModalAddFundosPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalAddFundosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
