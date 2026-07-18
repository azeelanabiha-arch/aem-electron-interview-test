import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaggingInputPageComponent } from './tagging-input-page.component';

describe('TaggingInputPageComponent', () => {
  let component: TaggingInputPageComponent;
  let fixture: ComponentFixture<TaggingInputPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TaggingInputPageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaggingInputPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
