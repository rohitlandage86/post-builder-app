import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PostsComponent } from './posts/posts.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { AddUpdatePostComponent } from './posts/add-update-post/add-update-post.component';

const routes: Routes = [
    { path: "", redirectTo: "admin", pathMatch: "full" },
  {
    path: "admin-dashboard",
    component: AdminDashboardComponent,
    pathMatch: "full",
    outlet: "admin_menu",
  },
  {
    path: "post",
    component: PostsComponent,
    pathMatch: "full",
    outlet: "admin_menu",
  },
  {
    path: "add-post",
    component: AddUpdatePostComponent,
    pathMatch: "full",
    outlet: "admin_menu",
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
