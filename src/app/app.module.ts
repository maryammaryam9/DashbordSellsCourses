import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { AdminLayoutsComponent } from './layouts/admin-layouts/admin-layouts.component';
import { RouterModule } from '@angular/router';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { ComponentsModule } from './components/components.module'; 
import { AppRoutingModule } from './app.routing';
import { ApiserviceService } from './services/apiservice.service';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { LoginComponent } from './login/login.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { ReportsComponent } from './pages/reports/reports.component';
import { CategoryComponent } from './pages/category/category.component';
import { FilterPipe } from './filter.pipe';
import { OrdersComponent } from './pages/orders/orders.component';
import { ProductsComponent } from './pages/products/products.component';
// import { NgxDaterangepickerMd } from 'ngx-daterangepicker-material';

@NgModule({
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    // FilterPipe,
    HttpClientModule,
    // Angular Material Modules
    MatFormFieldModule,
    MatInputModule,
    // NgxDaterangepickerMd,
    MatCardModule,
    MatIconModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressSpinnerModule,
    // CKEditor
    CKEditorModule,
    ComponentsModule,
    AppRoutingModule
  ],
  
  declarations: [
    AppComponent,
    AdminLayoutsComponent,
    LoginComponent,
    ProfileComponent,
    SettingsComponent,
    ReportsComponent,
    CategoryComponent,
    FilterPipe,
    OrdersComponent,
    ProductsComponent
  
  ],
  providers: [ApiserviceService],
  bootstrap: [AppComponent]
})
export class AppModule {}
