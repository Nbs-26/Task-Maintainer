import { Component, Input } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
@Component({
  selector: 'app-task-container',
  imports: [CardModule, ButtonModule],
  templateUrl: './task-container.component.html',
  styleUrl: './task-container.component.css'
})
export class TaskContainerComponent {
  @Input() containerName!: string;
  @Input() createdAt!: string | null;
}
