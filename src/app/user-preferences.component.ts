import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Currency {
  code: string;
  name: string;
  symbol: string;
}

@Component({
  selector: 'app-user-preferences',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="divide-y divide-gray-900/10">
      <div class="grid grid-cols-1 gap-x-8 gap-y-8 py-10 md:grid-cols-3">
        <div class="px-4 sm:px-0">
          <h2 class="text-base/7 font-semibold text-gray-900">Preferences</h2>
          <p class="mt-1 text-sm/6 text-gray-600">
            Set your currency and other preferences. Your selection will be saved on this device.
          </p>
        </div>
        <form (ngSubmit)="handleSave($event)" class="bg-white shadow-sm ring-1 ring-gray-900/5 sm:rounded-xl md:col-span-2">
          <div class="px-4 py-6 sm:p-8">
            <div class="grid max-w-2xl grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
              <div class="sm:col-span-4">
                <label for="currency" class="block text-sm/6 font-medium text-gray-900">
                  Preferred Currency
                </label>
                <div class="mt-2 relative">
                  <select
                    id="currency"
                    [(ngModel)]="currency"
                    name="currency"
                    (ngModelChange)="onCurrencyChange()"
                    class="block w-full appearance-none rounded-md bg-white py-1.5 pl-3 pr-8 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                  >
                    <option *ngFor="let c of currencies" [value]="c.code">
                      {{ c.symbol }} {{ c.name }}
                    </option>
                  </select>
                  <svg class="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 size-5 text-gray-500 sm:size-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path fill-rule="evenodd" d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" />
                  </svg>
                </div>
                <p *ngIf="saved" class="mt-3 text-sm/6 text-green-600">Preferences saved!</p>
              </div>
            </div>
          </div>
          <div class="flex items-center justify-end gap-x-6 border-t border-gray-900/10 px-4 py-4 sm:px-8">
            <button
              type="submit"
              class="inline-block bg-blue-500 text-white px-4 py-2 text-sm font-semibold rounded hover:bg-blue-600 transition cursor-pointer"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: []
})
export class UserPreferencesComponent implements OnInit {
  currencies: Currency[] = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  ];

  currency: string = 'USD';
  saved: boolean = false;

  ngOnInit() {
    const savedCurrency = localStorage.getItem('preferredCurrency');
    if (savedCurrency) {
      this.currency = savedCurrency;
    }
  }

  onCurrencyChange() {
    this.saved = false;
  }

  handleSave(event: Event) {
    event.preventDefault();
    localStorage.setItem('preferredCurrency', this.currency);
    this.saved = true;
  }
}