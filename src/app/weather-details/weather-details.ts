import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface WeatherRecord {
  name: string;
  temperature: string;
  wind: string;
  humidity: string;
}

@Component({
  selector: 'app-weather-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather-details.html',
  styleUrls: ['./weather-details.css'],
})
export class WeatherDetailsComponent {
  @Input() weatherData: WeatherRecord[] = [];

  query = '';
  selected: WeatherRecord | null = null;
  showNoResults = false;
  suggestions: WeatherRecord[] = [];

  onInput(value: string) {
    this.query = value;

    const q = value.trim().toLowerCase();
    if (!q) {
      this.selected = null;
      this.showNoResults = false;
      this.suggestions = [];
      return;
    }

    // suggestions (nice UX): show cities that contain the typed text
    this.suggestions = this.weatherData.filter(w =>
      w.name.toLowerCase().includes(q)
    );

    // exact match drives the actual output for tests
    const exact = this.weatherData.find(w => w.name.toLowerCase() === q) || null;

    this.selected = exact;
    this.showNoResults = !exact;
  }

  pickCity(name: string) {
    this.onInput(name);
  }
}