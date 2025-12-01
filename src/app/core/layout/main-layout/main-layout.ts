import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';
import { Header } from '../header/header';
import { SharedModule } from '../../../shared/shared-module';

@Component({
    selector: 'app-main-layout',
    standalone: true,
    imports: [RouterOutlet, Sidebar, Header, SharedModule],
    templateUrl: './main-layout.html',
    styleUrl: './main-layout.css'
})
export class MainLayout {
    isCollapsed = false;
}
