import { TestBed } from '@angular/core/testing';
import { InvoiceService } from './invoice.service';
import { Invoice } from '../models/invoice.model';

describe('InvoiceService', () => {
  let service: InvoiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [InvoiceService]
    });
    service = TestBed.inject(InvoiceService);
  });

  it('should seed initial data on construction', () => {
    const invoices = service.getInvoices();
    expect(invoices.length).toBeGreaterThan(0);
  });

  it('should prevent duplicate seeding of data', () => {
    const invoicesBeforeReseed = service.getInvoices();
    const countBefore = invoicesBeforeReseed.length;
    
    service.seedInitialData();
    
    const invoicesAfterReseed = service.getInvoices();
    const countAfter = invoicesAfterReseed.length;
    
    expect(countAfter).toBe(countBefore);
    expect(invoicesAfterReseed).toEqual(invoicesBeforeReseed);
  });

  it('should add a new invoice', () => {
    const newInvoice = {
      client: 'Test Client',
      attn: 'Test Attention',
      due_date: '2024-03-01',
      notes: 'Test Notes',
      projects: [],
      services: []
    };

    const result = service.addInvoice(newInvoice);

    expect(result.id).toBeDefined();
    expect(result.created_at).toBeDefined();
    expect(result.client).toBe(newInvoice.client);
    
    const savedInvoice = service.getInvoice(result.id);
    expect(savedInvoice).toBeDefined();
    expect(savedInvoice?.client).toBe(newInvoice.client);
  });

  it('should handle adding a new invoice while maintaining existing state', () => {
    const existingInvoices = service.getInvoices();
    const existingCount = existingInvoices.length;
    const existingFirstInvoice = existingInvoices[0];

    const newInvoice = {
      client: 'New Client',
      attn: 'Someone Else',
      due_date: '2024-03-15',
      notes: '',
      projects: [],
      services: []
    };

    const addedInvoice = service.addInvoice(newInvoice);
    const allInvoices = service.getInvoices();
    
    expect(allInvoices.length).toBe(existingCount + 1);
    expect(allInvoices[0]).toEqual(existingFirstInvoice);
    expect(allInvoices).toContain(addedInvoice);
    expect(service.getInvoice(addedInvoice.id)).toBe(addedInvoice);
  });
});
