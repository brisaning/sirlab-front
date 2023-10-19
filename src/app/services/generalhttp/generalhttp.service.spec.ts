import { TestBed } from '@angular/core/testing';

import { GeneralhttpService } from './generalhttp.service';

describe('GeneralhttpService', () => {
  let service: GeneralhttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GeneralhttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
