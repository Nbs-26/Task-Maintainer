import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { TaskContainerBodyComponent } from '../components/task-container-body/task-container-body.component';

const routes: Routes = [
  { path: "", component: DashboardComponent },
  { path: "containers/:container-id", component: TaskContainerBodyComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
