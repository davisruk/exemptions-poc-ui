import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SPACard } from './spacard';

describe('SPACard', () => {
  let component: SPACard;
  let fixture: ComponentFixture<SPACard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SPACard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SPACard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
