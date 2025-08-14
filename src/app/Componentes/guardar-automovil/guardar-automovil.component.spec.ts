import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuardarAutomovilComponent } from './guardar-automovil.component';

describe('GuardarAutomovilComponent', () => {
  let component: GuardarAutomovilComponent;
  let fixture: ComponentFixture<GuardarAutomovilComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuardarAutomovilComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GuardarAutomovilComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
