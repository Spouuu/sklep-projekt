
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  showAd = false;

  openAd() {
    this.showAd = true;
  }

  closeAd() {
    this.showAd = false;
  }
}
