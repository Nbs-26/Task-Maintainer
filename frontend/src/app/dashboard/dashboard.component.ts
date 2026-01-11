import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../components/navbar/navbar.component';
import { ButtonModule } from 'primeng/button';
import { TaskContainerComponent } from '../components/task-container/task-container.component';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { TaskContainer } from '../interfaces/task-container';
import { TaskContainerService } from '../services/task-container/task-container.service';
import { Toast } from 'primeng/toast';
import { MenuItem, MessageService } from 'primeng/api';
import { CommonModule } from '@angular/common';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-dashboard',
  imports: [NavbarComponent, ButtonModule, TaskContainerComponent, DialogModule, InputTextModule, FormsModule, Toast, CommonModule, BreadcrumbModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  visible: boolean = false;
  taskContainerName: string = '';
  taskContainersList: TaskContainer[] = [];
  userEmail: string = '';
  breadCrumbItems!: MenuItem[];
  home!: MenuItem;
  constructor(private taskContainerService: TaskContainerService, private messageService: MessageService, private router: Router, private route: ActivatedRoute) {

  }
  ngOnInit(): void {
    this.taskContainerName = '';
    this.userEmail = localStorage.getItem('userEmail') || '';
    this.breadCrumbItems = [];
    this.home = { icon: 'pi pi-home', routerLink: '/dashboard' };
    this.getTaskContainers();
  }

  showDialog() {
    // alert("Hey")
    this.visible = true;
  }
  addTaskContainer() {
    this.taskContainerService.addTaskContainer(this.userEmail, this.taskContainerName).subscribe({
      next: (res) => {
        this.messageService.add({ severity: 'success', summary: 'Success', detail: res.message, life: 3000 })
        this.visible = false;
        this.ngOnInit();
      },
      error: (err) => {
        // console.error(err);
        // console.log(err.error?.message);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error?.message || 'Error in adding the task-container', life: 5000 })
        this.visible = false;
      }
    })
  }
  cancel() {
    this.taskContainerName = "";
    this.visible = false;
  }
  formatISOString(isoString: string | null) {
    if (!isoString) return null;
    const date = new Date(isoString);
    console.log(date);
    const day = String(date.getDate()).padStart(2, '0');
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
    const month = monthNames[date.getMonth()];
    // console.log(month);
    // console.log(date.getMonth());
    const year = String(date.getFullYear());
    return `${day}-${month}-${year}`;
  }

  getTaskContainers() {
    this.taskContainerService.getTaskContainers(this.userEmail).subscribe({
      next: (res) => {
        // this.taskContainersList = res;
        this.taskContainersList = res.map((element) => {
          return {
            container_name: element.container_name,
            createdAt: this.formatISOString(element.createdAt)
          }
        })
        console.log(this.taskContainersList);
      },
      error: () => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Unable to fetch the task-containers created by the user', life: 5000 })
      }
    })
  }
  openTaskContainerBody(containerName: string) {
    this.router.navigate(['containers', containerName], { relativeTo: this.route });
  }

}