import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './sidebar/sidebar.component';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { RouterModule } from '@angular/router'; // ✅ Add this

@NgModule({
  declarations: [
    SidebarComponent,
    NavbarComponent,
    FooterComponent
  ],
  imports: [
    CommonModule,
    RouterModule // ✅ Must be in imports
  ],
  exports: [
    SidebarComponent,
    NavbarComponent,
    FooterComponent,
    RouterModule // ✅ Optional: export if used outside
  ]
})
export class ComponentsModule { }
