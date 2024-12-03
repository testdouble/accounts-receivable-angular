import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { InvoiceService } from "../store/invoice.service";

@Component({
  selector: "app-invoice-add",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <main class="container mx-auto px-4 py-8">
      <header class="mb-6">
        <h1 class="text-2xl font-bold text-gray-900 mb-2">Add New Invoice</h1>
      </header>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="bg-white shadow-sm rounded-lg p-6 max-w-2xl">
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1" for="client">
              Client
            </label>
            <select
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              id="client"
              formControlName="client"
              [attr.disabled]="isSubmitting"
            >
              <option value="">--</option>
              <option value="CircleCi">CircleCi</option>
              <option value="New Relic">New Relic</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1" for="attn">
              Attention To
            </label>
            <input
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              id="attn"
              type="text"
              formControlName="attn"
              [attr.disabled]="isSubmitting"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1" for="due_date">
              Due Date
            </label>
            <input
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              id="due_date"
              type="date"
              formControlName="due_date"
              [attr.disabled]="isSubmitting"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1" for="notes">
              Notes
            </label>
            <textarea
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              id="notes"
              rows="3"
              formControlName="notes"
              [attr.disabled]="isSubmitting"
            ></textarea>
          </div>

          <div class="pt-4">
            <button
              type="submit"
              [disabled]="isSubmitting || !form.valid"
              class="
                w-full sm:w-auto px-6 py-2 bg-blue-500 text-white rounded-md
                hover:bg-blue-600 disabled:bg-blue-300
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                disabled:cursor-not-allowed disabled:opacity-75
                relative flex items-center justify-center"
            >
              <ng-container *ngIf="isSubmitting; else submitText">
                <span class="flex items-center">
                  <svg
                    class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                    <path
                      class="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Saving...
                </span>
              </ng-container>
              <ng-template #submitText>
                Add Invoice
              </ng-template>
            </button>
          </div>
        </div>
      </form>
    </main>
  `,
  styles: []
})
export class InvoiceAddComponent {
  private invoiceService = inject(InvoiceService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  isSubmitting = false;

  form: FormGroup = this.fb.group({
    client: ["", Validators.required],
    attn: ["", Validators.required],
    due_date: ["", Validators.required],
    notes: ["", Validators.required]
  });

  async onSubmit() {
    if (this.form.valid) {
      this.isSubmitting = true;

      try {
        await new Promise(resolve => setTimeout(resolve, 2000));

        const newInvoice = {
          ...this.form.value,
          id: crypto.randomUUID(),
          projects: [],
          services: []
        };

        const addedInvoice = this.invoiceService.addInvoice(newInvoice);
        this.router.navigate(['/invoices', addedInvoice.id]);
      } catch (error) {
        console.error("Error adding invoice:", error);
      } finally {
        this.isSubmitting = false;
      }
    }
  }
}
