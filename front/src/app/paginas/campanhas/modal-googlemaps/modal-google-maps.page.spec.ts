import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalGoogleMapsPage } from './modal-google-maps.page';

describe('ModalGoogleMapsPage', () => {
  let component: ModalGoogleMapsPage;
  let fixture: ComponentFixture<ModalGoogleMapsPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalGoogleMapsPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalGoogleMapsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
