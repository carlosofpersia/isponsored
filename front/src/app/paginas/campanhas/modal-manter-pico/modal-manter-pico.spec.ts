import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalManterPicoPage } from './modal-manter-pico.page';

describe('ModalManterPicoPage', () => {
  let component: ModalManterPicoPage;
  let fixture: ComponentFixture<ModalManterPicoPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ModalManterPicoPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalManterPicoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
