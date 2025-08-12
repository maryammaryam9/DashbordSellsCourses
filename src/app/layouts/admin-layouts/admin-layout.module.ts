import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Angular Material Modules
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatRippleModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

import { CKEditorModule } from '@ckeditor/ckeditor5-angular';

// Components
import { AdminLayoutRoutes } from './admin-layout.routing';
import { DashboardComponent } from '../../dashboard/dashboard.component';
import { UserComponent } from 'src/app/pages/user/user.component';
import { AdminComponent } from 'src/app/pages/admin/admin.component';
import { CheckInComponent } from 'src/app/pages/check-in/check-in.component';
import { CheckoutComponent } from 'src/app/pages/checkout/checkout.component';
import { DailyviewComponent } from 'src/app/pages/dailyview/dailyview.component';
import { FilterPipe } from 'src/app/filter.pipe';
@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(AdminLayoutRoutes),
    FormsModule,
    ReactiveFormsModule,
    // FilterPipe,
    // Angular Material Modules
    MatButtonModule,
    MatRippleModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatTooltipModule,
    MatPaginatorModule,
    MatTableModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatDatepickerModule,
    MatNativeDateModule,

    // CKEditor
    CKEditorModule
  ],
  declarations: [
    DashboardComponent,
    UserComponent,
    AdminComponent,
    CheckInComponent,
    CheckoutComponent,
    DailyviewComponent
  ]
})
export class AdminLayoutModule { }
