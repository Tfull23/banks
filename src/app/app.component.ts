import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BanksComponent } from './banks/banks.component';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BanksComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Investment Banking ';
}
