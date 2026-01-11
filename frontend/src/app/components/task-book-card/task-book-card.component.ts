import { Component, Input } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-task-book-card',
  imports: [CardModule, ButtonModule],
  templateUrl: './task-book-card.component.html',
  styleUrl: './task-book-card.component.css'
})
export class TaskBookCardComponent {
  @Input() taskBookName!: string;
  @Input() createdAt!: string | null;
  @Input() description!: string;
}