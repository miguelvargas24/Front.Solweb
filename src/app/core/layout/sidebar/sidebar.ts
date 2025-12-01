import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SharedModule } from '../../../shared/shared-module';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [SharedModule, RouterLink],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  @Input() isCollapsed = false;
}
