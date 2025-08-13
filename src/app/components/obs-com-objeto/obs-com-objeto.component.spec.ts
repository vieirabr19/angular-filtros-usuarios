import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObsComObjetoComponent } from './obs-com-objeto.component';

describe('ObsComObjetoComponent', () => {
  let component: ObsComObjetoComponent;
  let fixture: ComponentFixture<ObsComObjetoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ObsComObjetoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObsComObjetoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
