import { Routes } from '@angular/router';
import { DashboardComponent } from 'src/app/dashboard/dashboard.component';
import { LoginComponent } from 'src/app/login/login.component';
import { AdminComponent } from 'src/app/pages/admin/admin.component';
import { CheckInComponent } from 'src/app/pages/check-in/check-in.component';
import { CheckoutComponent } from 'src/app/pages/checkout/checkout.component';
import { UserComponent } from 'src/app/pages/user/user.component';

import { AuthGuard } from '../../pages/guards/auth.guard';
import { LoginGuard } from '../../pages/guards/loginauth.guard';
import { ProfileComponent } from 'src/app/pages/profile/profile.component';
import { DailyviewComponent } from 'src/app/pages/dailyview/dailyview.component';
import { SettingsComponent } from 'src/app/pages/settings/settings.component';
import { ReportsComponent } from 'src/app/pages/reports/reports.component';
import { CategoryComponent } from 'src/app/pages/category/category.component';
import { ProductsComponent } from 'src/app/pages/products/products.component';
import { OrdersComponent } from 'src/app/pages/orders/orders.component';

export const AdminLayoutRoutes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [LoginGuard]
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'user',
    component: UserComponent,
    canActivate: [AuthGuard]
  },
  //   {
  //     path: 'checkin',
  //     component: CheckInComponent,
  //     canActivate: [AuthGuard]
  //   },
  {
    path: 'category',
    component: CategoryComponent,
    canActivate: [AuthGuard]
  },





  // {
  //   path: 'checkout',
  //   component: CheckoutComponent,
  //   canActivate: [AuthGuard]
  // },
  {
    path: 'course',
    component: ProductsComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'orders',
    component: OrdersComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'profile',
    component: ProfileComponent,
    canActivate: [AuthGuard]
  },
  //  {
  //   path: 'dailyView',
  //   component: DailyviewComponent,
  //   canActivate: [AuthGuard]
  // },
  {
    path: 'setting',
    component: SettingsComponent,
    canActivate: [AuthGuard]
  },
  //  {
  //     path: 'reports',
  //     component: ReportsComponent,
  //     canActivate: [AuthGuard]
  //   }



];
