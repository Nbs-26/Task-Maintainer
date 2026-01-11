import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TaskBookService } from '../../services/task-book/task-book.service';
import { TaskBook } from '../../interfaces/task-book';
import { MenuItem, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { NavbarComponent } from '../navbar/navbar.component';
import { TaskBookCardComponent } from '../task-book-card/task-book-card.component';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { FormBuilder, FormGroup, FormArray, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TaskRecord } from '../../interfaces/task-record';
import { TableModule } from 'primeng/table';
import { TaskRecordService } from '../../services/task-record/task-record.service';
import { DropdownOption } from '../../interfaces/dropDownOption';
import { DropdownModule } from 'primeng/dropdown';
import { TextareaModule } from 'primeng/textarea';
import { BreadcrumbModule } from 'primeng/breadcrumb';

@Component({
  selector: 'app-task-container-body',
  imports: [NavbarComponent, ButtonModule, TaskBookCardComponent, DialogModule, InputTextModule, FormsModule, CommonModule, ReactiveFormsModule, TableModule, DropdownModule, TextareaModule, BreadcrumbModule],
  templateUrl: './task-container-body.component.html',
  styleUrl: './task-container-body.component.css'
})
export class TaskContainerBodyComponent implements OnInit {
  containerName: string = '';
  userEmail: string = '';
  taskBookName: string = '';
  description: string = '';
  taskBooksList: TaskBook[] = [];
  visible: boolean = false;
  isTaskRecordsDialogVisible: boolean = false;
  recordsForm!: FormGroup;
  records!: FormArray;
  selectedTaskBook: string = '';
  assignorStatusOptions!: DropdownOption[];
  assigneeStatusOptions!: DropdownOption[];
  breadCrumbItems!: MenuItem[];
  home!: MenuItem;

  constructor(private route: ActivatedRoute, private taskBookService: TaskBookService, private messageService: MessageService, private fb: FormBuilder, private taskRecordService: TaskRecordService) {
    this.recordsForm = this.fb.group({
      records: this.fb.array<TaskRecord>([])
    })
  }

  ngOnInit(): void {
    // 1. Using snapshot (good for one-time load)
    this.containerName = this.route.snapshot.paramMap.get('container-id') || '';
    console.log('Container Name:', this.containerName);
    this.userEmail = localStorage.getItem('userEmail') || '';
    // 2. Or Subscribe if the param might change while on the same page
    // this.route.paramMap.subscribe(params => {
    //   this.containerName = params.get('container-id');
    // });
    this.home = { icon: 'pi pi-home', routerLink: '/dashboard' };
    this.breadCrumbItems = [
      { label: `${this.containerName}`, routerLink: `/dashboard/containers/${this.containerName}` }
    ];
    this.assignorStatusOptions = [
      {
        label: "Pending",
        value: "Pending"
      },
      {
        label: "Verified",
        value: "Verified"
      }
    ];

    this.assigneeStatusOptions = [
      {
        label: "Pending",
        value: "Pending"
      },
      {
        label: "Completed",
        value: "Completed"
      }
    ];

    this.records = this.recordsForm.get('records') as FormArray;
    // console.log(this.recordsForm.get('records'))
    this.getTaskBooks();

  }
  getTaskBooks() {
    this.taskBookService.getTaskBooks(this.userEmail, this.containerName).subscribe({
      next: (res) => {
        console.log(res);
        this.taskBooksList = res.map((element) => {
          return {
            task_book_name: element.task_book_name,
            createdAt: this.formatISOString_DD_MON_YYYY(element.createdAt),
            description: element.description
          }
        });
      },
      error: (err) => {
        this.messageService.add({ severity: 'error', summary: 'error', detail: err.error?.message || 'Unable to fetch the task-books', life: 5000 });
      }
    })
  }
  addTaskBook() {
    this.taskBookService.addTaskBook(this.userEmail, this.containerName, this.taskBookName, this.description).subscribe({
      next: (res) => {
        this.messageService.add({ severity: 'success', summary: 'Success', detail: res.message, life: 3000 });
        this.ngOnInit();
        this.visible = false;
      },
      error: (err) => {
        this.messageService.add({ severity: 'error', summary: 'error', detail: err.error?.message || 'Error in adding the task-book', life: 5000 });
        this.visible = false;
      }
    })
  }
  showDialog() {
    this.visible = true;
  }
  cancel() {
    this.taskBookName = "";
    this.visible = false;
  }
  cancel_taskRecordWindow() {
    this.isTaskRecordsDialogVisible = false;

  }

  openTaskBookBody(taskBookName: string) {
    // alert(taskBookName)
    // this.records = [];
    this.selectedTaskBook = taskBookName;
    this.taskRecordService.getTaskRecords(this.userEmail, this.containerName, taskBookName).subscribe({
      next: (taskRecordsList) => {
        console.log(taskRecordsList)
        const mappedRecords = taskRecordsList.map((record) =>
          this.fb.group({
            id: [record.id],
            task: [record.task],
            ETA: [this.formatISOString_YYYY_MM_DD(record.ETA)],
            assignor: [record.assignor],
            assignor_status: [record.assignor_status],
            assignee: [record.assignee],
            assignee_status: [record.assignee_status],
            comments: [record.comments]
          })
        );

        this.records = this.fb.array(mappedRecords);
        this.recordsForm.setControl('records', this.records);
        this.isTaskRecordsDialogVisible = true;
      },
      error: (err) => {
        console.error(err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error?.message || 'Error in opening the task-book', life: 5000 });
      }
    })
  }

  formatISOString_YYYY_MM_DD(isoString: string) {
    if (!isoString) return null;
    const date = new Date(isoString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear());
    return `${year}-${month}-${day}`;
  }

  formatISOString_DD_MON_YYYY(isoString: string | null) {
    if (!isoString) return null;
    const date = new Date(isoString);
    console.log(date);
    const day = String(date.getDate()).padStart(2, '0');
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
    const month = monthNames[date.getMonth()];
    const year = String(date.getFullYear());
    return `${day}-${month}-${year}`;
  }

  addRow() {
    // this.records = this.recordsForm.get('records') as FormArray;
    this.records.push(
      this.fb.group({
        id: [''],
        task: [''],
        ETA: [null],
        assignor: [''],
        assignee: [''],
        assignor_status: ['PENDING'],
        assignee_status: ['PENDING'],
        comments: ['']
      })
    );
    console.log(this.records);
  }
  saveTaskRecords() {
    // console.log(this.recordsForm.get('records')?.value)
    // console.log(this.records.controls);

    this.taskRecordService.saveTaskRecords(this.userEmail, this.containerName, this.selectedTaskBook, this.recordsForm.get('records')?.value).subscribe({
      next: (res) => {
        this.messageService.add({ severity: 'success', summary: 'Success', detail: res.message, life: 3000 });
        this.isTaskRecordsDialogVisible = false;
      },
      error: (err) => {
        this.messageService.add({ severity: 'error', summary: 'error', detail: err.error?.message || 'Error in adding the task-book', life: 5000 });
      }
    })
  }

}
