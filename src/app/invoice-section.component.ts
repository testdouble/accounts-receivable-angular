import { Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";
import { LineItem } from "../models/invoice.model";
import { EmptyStateComponent } from "./empty-state.component";

@Component({
  selector: "app-invoice-section",
  standalone: true,
  imports: [CommonModule, EmptyStateComponent],
  template: `
    <ng-container *ngIf="items?.length; else empty">
      <table class="min-w-full divide-y divide-gray-200">
        <thead>
          <tr>
            <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
            <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
            <th class="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Unit Price</th>
            <th class="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
            <th class="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr *ngFor="let item of items" class="hover:bg-gray-50">
            <td class="px-4 py-3 text-sm text-gray-900">{{ item.name }}</td>
            <td class="px-4 py-3 text-sm text-gray-500">{{ item.description }}</td>
            <td class="px-4 py-3 text-sm text-gray-900 text-right">\${{ item.price_cents / 100 }}</td>
            <td class="px-4 py-3 text-sm text-gray-900 text-right">{{ item.quantity }}</td>
            <td class="px-4 py-3 text-sm text-gray-900 font-medium text-right">\${{ (item.price_cents * item.quantity) / 100 }}</td>
          </tr>
        </tbody>
      </table>
    </ng-container>
    <ng-template #empty>
      <app-empty-state 
        [title]="'No ' + title" 
        [description]="'This invoice does not have any ' + title.toLowerCase() + ' yet.'">
      </app-empty-state>
    </ng-template>
  `,
})
export class InvoiceSectionComponent {
  @Input() title!: string;
  @Input() items?: LineItem[];
}
