import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute } from "@angular/router";
import { Invoice } from "../models/invoice.model";
import { InvoiceService } from "../store/invoice.service";
import { InvoiceSectionComponent } from "./invoice-section.component";

@Component({
  selector: "app-invoice",
  standalone: true,
  imports: [CommonModule, InvoiceSectionComponent],
  template: `
    <div class="bg-white shadow-sm rounded-lg p-6" *ngIf="invoice">
      <h2 class="text-2xl font-bold text-gray-900 mb-4">{{ invoice.client }} Invoice</h2>

      <div class="space-y-2 mb-6">
        <div>
          <span class="font-medium text-gray-700">Attn: </span>
          <span class="text-gray-600">{{ invoice.attn }}</span>
        </div>
        <div>
          <span class="font-medium text-gray-700">Due Date: </span>
          <span class="text-gray-600">{{ invoice.due_date }}</span>
        </div>
        <div>
          <span class="font-medium text-gray-700">Notes: </span>
          <span class="text-gray-600">{{ invoice.notes }}</span>
        </div>
      </div>

      <div class="space-y-6">
        <div class="projects-section">
          <h3 class="text-lg font-semibold text-gray-900 mb-3">Projects</h3>
          <div class="overflow-x-auto">
            <app-invoice-section 
              title="Projects" 
              [items]="invoice.projects">
            </app-invoice-section>
          </div>
        </div>

        <div class="services-section">
          <h3 class="text-lg font-semibold text-gray-900 mb-3">Services</h3>
          <div class="overflow-x-auto">
            <app-invoice-section 
              title="Services" 
              [items]="invoice.services">
            </app-invoice-section>
          </div>
        </div>

        <div class="total-section">
          <h3 class="text-lg text-gray-900 mb-3"><span class="font-semibold">Total: </span>$1,000,000</h3>
        </div>
      </div>
    </div>
    <div class="text-gray-500" *ngIf="!invoice">
      <h3>Invoice not found.</h3>
    </div>
  `,
  styles: []
})
export class InvoiceComponent implements OnInit {
  invoice?: Invoice;

  constructor(
    private route: ActivatedRoute,
    private invoiceService: InvoiceService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.invoice = this.invoiceService.getInvoice(id);
      }
    });
  }
}
