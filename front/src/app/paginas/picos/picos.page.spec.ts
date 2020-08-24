import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { PicosPage } from './picos.page';

describe('PicosPage', () => {
  let component: PicosPage;
  let fixture: ComponentFixture<PicosPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PicosPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(PicosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
