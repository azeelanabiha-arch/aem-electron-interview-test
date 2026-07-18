import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TaggingInputPageComponent } from './tagging-input-page/tagging-input-page.component';

const routes: Routes = [
  {
    path: '',
    component: TaggingInputPageComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TaggingInputRoutingModule {}