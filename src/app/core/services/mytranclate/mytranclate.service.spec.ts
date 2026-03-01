import { TestBed } from '@angular/core/testing';

import { MytranclateService } from './mytranclate.service';

describe('MytranclateService', () => {
  let service: MytranclateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MytranclateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
