import { Component } from '@angular/core';
import { AdminComponent } from './sidebar/admin/admin.component';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
// 
@Component({
  selector: 'app-root',
  imports: [AdminComponent, RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'post-builder-app';
  isAdminDashboard = false;
  constructor(
    private router: Router,
  ) {
  }
  ngAfterContentChecked() {
    let currentRoute = this.router.url;
    if (currentRoute.startsWith("/login") || currentRoute.startsWith("/auth") || !currentRoute.startsWith("/admin")) {
      this.isAdminDashboard = false;
    } else if (currentRoute.startsWith("/admin")) {
      this.isAdminDashboard = true;
    }


  }

}
