import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedRoutingModule } from './shared-routing.module';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    SharedRoutingModule,
    FormsModule,
    RouterLink
  ],
  exports:[
    CommonModule,
    SharedRoutingModule,
    FormsModule,
    RouterLink
  ]
})
export class SharedModule { }
