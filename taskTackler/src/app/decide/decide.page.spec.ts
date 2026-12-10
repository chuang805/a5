import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DecidePage } from './decide.page';

describe('DecidePage', () => {
  let component: DecidePage;
  let fixture: ComponentFixture<DecidePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DecidePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
