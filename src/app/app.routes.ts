import { Routes } from '@angular/router';
import { UserComponent } from './components/user/user.component';

export const routes: Routes = [
      {
  path: "",
  redirectTo: '' ,
  pathMatch: "full",
},
{
  path: "",
  component:UserComponent
},
{
  path: "admin",
  loadChildren: () =>
    import("../app/components/admin/admin.module").then((m) => m.AdminModule),
},
];
