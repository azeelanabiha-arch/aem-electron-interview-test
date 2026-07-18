import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';

import { SharedModule } from '../shared/shared.module';
import { TaggingInputRoutingModule } from './tagging-input-routing.module';
import { TaggingInputPageComponent } from './tagging-input-page/tagging-input-page.component';

@NgModule({
  declarations: [
    TaggingInputPageComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    TaggingInputRoutingModule
  ]
})
export class TaggingInputModule {}