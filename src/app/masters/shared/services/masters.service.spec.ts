import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { HttpClientModule } from '@angular/common/http';
import { MastersService } from './masters.service';

describe('myService', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [MastersService],
    }),
  );

  it('should be created', () => {
    const service: MastersService = TestBed.get(MastersService);
    expect(service).toBeTruthy();
  });

  // it('should have getApi function', () => {
  //   const service: MastersService = TestBed.get(MastersService);
  //   expect(service.getApi).toBeTruthy();
  // });
});
