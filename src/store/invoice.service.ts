import { Injectable, signal } from "@angular/core";
import { Invoice } from "../models/invoice.model";
import seedData from "../data/seed.json";

@Injectable({
  providedIn: "root"
})
export class InvoiceService {
  private invoices = signal<Invoice[]>([]);
  private seeded = false;

  constructor() {
    this.seedInitialData();
  }

  getInvoices(): Invoice[] {
    return this.invoices();
  }

  getInvoice(id: string): Invoice | undefined {
    return this.invoices().find(invoice => invoice.id === id);
  }

  addInvoice(invoice: Omit<Invoice, "id" | "created_at">): Invoice {
    const newInvoice: Invoice = {
      ...invoice,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    
    this.invoices.update((invoices: Invoice[]) => [...invoices, newInvoice]);
    return newInvoice;
  }

  seedInitialData(): void {
    if (!this.seeded) {
      this.invoices.set(seedData.invoices);
      this.seeded = true;
    }
  }
}
