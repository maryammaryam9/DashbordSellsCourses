import { Component, EventEmitter, OnInit, Output } from '@angular/core';

interface RouteInfo {
  path: string;
  title: string;
  icon: string;
  class: string;
}

export const ROUTES: RouteInfo[] = [
  { path: '/dashboard', title: 'Dashboard', icon: 'dashboard', class: '' },
  { path: '/admin', title: 'Instructures', icon: 'supervisor_account', class: '' },
  { path: '/user', title: 'Users', icon: 'person', class: '' },
  // { path: "/checkin", title: "Activities", icon: "login", class: "" },
  // { path: "/reports", title: "Reports", icon: "assessment", class: "" },
  { path: '/profile', title: 'Profile', icon: 'account_circle', class: '' },
  { path: '/category', title: 'Categories', icon: 'category', class: '' },
  { path: '/orders', title: 'Orders', icon: 'shopping_cart', class: '' },
  { path: '/course', title: 'Courses', icon: 'inventory', class: '' },
  // { path: '/setting', title: 'Settings', icon: 'settings', class: '' },
];

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent implements OnInit {
  @Output() itemClicked = new EventEmitter<void>();

  menuItems: RouteInfo[] = [];
  userType: string = '';

  ngOnInit() {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    this.userType = userData?.type;
    this.filterRoutesByRole();
  }

  filterRoutesByRole() {
    this.menuItems = ROUTES;
  }

  // ✅ Add this method
  onItemClick() {
    this.itemClicked.emit();
  }
}
