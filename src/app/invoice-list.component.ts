import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink, RouterLinkActive, Router } from "@angular/router";
import { Invoice } from "../models/invoice.model";
import { InvoiceService } from "../store/invoice.service";

@Component({
  selector: "app-invoice-list",
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <div class="space-y-3">
      <div class="mb-4">
        <h2 class="text-md font-normal text-gray-600">Invoices</h2>
      </div>
      <ul id="invoice-list" class="space-y-2">
        <li *ngFor="let invoice of invoices; trackBy: trackInvoice">
          <a
            [routerLink]="['/invoices', invoice.id]"
            routerLinkActive="bg-blue-50 border-blue-200 shadow-sm"
            [routerLinkActiveOptions]="{exact: true}"
            class="block p-4 rounded-lg border transition-all duration-200 hover:shadow-md bg-white border-gray-200 hover:border-gray-300"
          >
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <!-- Document Icon SVG -->
                <svg class="h-5 w-5 text-gray-400 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                </svg>
                <span 
                  class="font-medium"
                  [ngClass]="isSelected(invoice.id) ? 'text-blue-900' : 'text-gray-900'"
                >
                  {{ invoice.client }}
                </span>
              </div>
              <!-- Chevron Right Icon SVG -->
              <svg 
                class="h-5 w-5 transition-colors"
                [ngClass]="isSelected(invoice.id) ? 'text-blue-600' : 'text-gray-400'"
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke-width="1.5" 
                stroke="currentColor"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </div>
          </a>
        </li>
      </ul>
    </div>
  `
})
export class InvoiceListComponent {
  invoices: Invoice[] = [];

  constructor(
    private invoiceService: InvoiceService,
    private router: Router
  ) {
    this.invoices = this.invoiceService.getInvoices();
  }

  trackInvoice(index: number, invoice: Invoice) {
    return invoice.id;
  }

  isSelected(invoiceId: string): boolean {
    return this.router.url === `/invoices/${invoiceId}`;
  }
}
