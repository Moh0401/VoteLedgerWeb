import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditSuccess } from './audit-success';

describe('AuditSuccess', () => {
  let component: AuditSuccess;
  let fixture: ComponentFixture<AuditSuccess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditSuccess],
    }).compileComponents();

    fixture = TestBed.createComponent(AuditSuccess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
