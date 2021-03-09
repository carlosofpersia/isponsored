import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { IonicStorageModule } from '@ionic/storage';



@NgModule({
  exports: [
    CommonModule,
    ReactiveFormsModule,
    IonicModule,
    HttpClientModule,
    IonicStorageModule,
  ]
})
export class SharedModule { }
