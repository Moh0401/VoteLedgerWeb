import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditAlert } from './audit-alert';
describe('AuditAlert', () => {
  let component: AuditAlert;
  let fixture: ComponentFixture<AuditAlert>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditAlert],
    }).compileComponents();

    fixture = TestBed.createComponent(AuditAlert);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
