import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { SponsormePage } from './sponsorme.page';

describe('SponsormePage', () => {
  let component: SponsormePage;
  let fixture: ComponentFixture<SponsormePage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SponsormePage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(SponsormePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
