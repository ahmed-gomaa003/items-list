import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ItemsComponent } from './items/items.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule, ItemsComponent],
  template: `
    <div class="app-container">
      <header>
        <h1>Project 1 — Items List</h1>
      </header>
      <main>
        <app-items></app-items>
      </main>
    </div>
  `,
  styles: [`
    .app-container { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
    header { background: #3f51b5; color: white; padding: 16px; border-radius: 8px; margin-bottom: 24px; }
    h1 { margin: 0; }
  `]
})
export class AppComponent {}