import { TestBed } from '@angular/core/testing';

import { LiveData } from './live-data';

describe('LiveData', () => {
  let service: LiveData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LiveData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
