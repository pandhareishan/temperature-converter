import { Component } from '@angular/core';

@Component({
  selector: 'app-temperature-converter',
  standalone: true,
  templateUrl: './temperature-converter.html',
  styleUrls: ['./temperature-converter.css'],
})
export class TemperatureConverterComponent {
  celsius = '';
  fahrenheit = '';

  private format1Decimal(n: number): string {
    // show up to 1 decimal, but don’t force trailing .0 if integer
    const rounded = Math.round(n * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  }

  onCelsiusInput(value: string) {
    this.celsius = value;
    if (value === '' || value === null) {
      this.fahrenheit = '';
      return;
    }
    const c = Number(value);
    if (Number.isNaN(c)) {
      this.fahrenheit = '';
      return;
    }
    const f = (c * 9) / 5 + 32;
    this.fahrenheit = this.format1Decimal(f);
  }

  onFahrenheitInput(value: string) {
    this.fahrenheit = value;
    if (value === '' || value === null) {
      this.celsius = '';
      return;
    }
    const f = Number(value);
    if (Number.isNaN(f)) {
      this.celsius = '';
      return;
    }
    const c = ((f - 32) * 5) / 9;
    this.celsius = this.format1Decimal(c);
  }
}