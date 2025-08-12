// src/app/layouts/admin-layouts/admin-layouts.component.ts
import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  ViewChild
} from '@angular/core';

@Component({
  selector: 'app-admin-layouts',
  templateUrl: './admin-layouts.component.html',
  styleUrls: ['./admin-layouts.component.scss']
})
export class AdminLayoutsComponent implements OnInit {
  isSidebarOpen = false;
  isMobile = false;

  @ViewChild('sidebarWrapper', { read: ElementRef }) sidebarWrapper!: ElementRef;
  @ViewChild('navbarWrapper', { read: ElementRef }) navbarWrapper!: ElementRef;

  ngOnInit() {
    this.updateLayout(window.innerWidth);
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.updateLayout(event.target.innerWidth);
  }

  updateLayout(width: number) {
    this.isMobile = width < 768;
    this.isSidebarOpen = !this.isMobile;
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  /** 🔹 THIS is the method missing in your build 🔹 */
  onSidebarItemClicked(): void {
    if (this.isMobile) {
      this.isSidebarOpen = false;
    }
  }

  get shouldShowToggleIcon(): boolean {
    return this.isMobile;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as Node;
    const clickedInsideSidebar = this.sidebarWrapper?.nativeElement.contains(target);
    const clickedInsideNavbar  = this.navbarWrapper?.nativeElement.contains(target);

    if (
      this.isSidebarOpen &&
      this.isMobile &&
      !clickedInsideSidebar &&
      !clickedInsideNavbar
    ) {
      this.isSidebarOpen = false;
    }
  }
}
