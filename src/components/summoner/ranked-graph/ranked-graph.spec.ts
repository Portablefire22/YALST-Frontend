import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RankedGraph } from './ranked-graph';

describe('RankedGraph', () => {
  let component: RankedGraph;
  let fixture: ComponentFixture<RankedGraph>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RankedGraph],
    }).compileComponents();

    fixture = TestBed.createComponent(RankedGraph);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
