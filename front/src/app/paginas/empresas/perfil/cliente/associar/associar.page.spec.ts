import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AssociarPage } from './associar.page';

describe('AssociarPage', () => {
  let component: AssociarPage;
  let fixture: ComponentFixture<AssociarPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AssociarPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AssociarPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
