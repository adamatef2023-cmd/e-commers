import { TestBed } from '@angular/core/testing';

import { WishlisService } from './wishlis.service';

describe('WishlisService', () => {
  let service: WishlisService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WishlisService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
