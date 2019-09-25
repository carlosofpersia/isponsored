import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalPatrocinadoresPage } from './modal-patrocinadores.page';

describe('ModalPatrocinadoresPage', () => {
  let component: ModalPatrocinadoresPage;
  let fixture: ComponentFixture<ModalPatrocinadoresPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ModalPatrocinadoresPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalPatrocinadoresPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
