import { Component } from "@angular/core";
import { RouterModule } from "@angular/router";

@Component({
  selector: "app-invoice-welcome",
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="w-full bg-white rounded-xl shadow p-10 border border-gray-100">
      <h2 class="text-2xl font-semibold text-gray-900 text-left">Select an invoice to view details</h2>
      <p class="mt-2 text-gray-500 text-left">
        Choose an invoice from the list to see client information, line items, and totals. You can also create a new
        invoice or update your preferences.
      </p>
      <ul role="list" class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <li class="flow-root">
          <a
            routerLink="/invoices/add"
            class="relative flex items-start space-x-4 rounded-xl p-4 focus-within:ring-2 focus-within:ring-blue-500 hover:bg-gray-50 w-full text-left cursor-pointer"
          >
            <div class="bg-blue-500 flex size-14 shrink-0 items-center justify-center rounded-lg mt-0.5">
              <svg class="size-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </div>
            <div class="flex flex-col justify-start">
              <h3 class="text-base font-medium text-gray-900 leading-6">
                Add Invoice <span aria-hidden="true">→</span>
              </h3>
              <p class="mt-1 text-sm text-gray-500 leading-5">Create your first invoice to get started.</p>
            </div>
          </a>
        </li>
        <li class="flow-root">
          <a
            routerLink="/preferences"
            class="relative flex items-start space-x-4 rounded-xl p-4 focus-within:ring-2 focus-within:ring-indigo-500 hover:bg-gray-50 w-full text-left cursor-pointer"
          >
            <div class="bg-indigo-500 flex size-14 shrink-0 items-center justify-center rounded-lg mt-0.5">
              <svg class="size-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>
            </div>
            <div class="flex flex-col justify-start">
              <h3 class="text-base font-medium text-gray-900 leading-6">
                Configure Preferences <span aria-hidden="true">→</span>
              </h3>
              <p class="mt-1 text-sm text-gray-500 leading-5">Set your preferred currency and other settings.</p>
            </div>
          </a>
        </li>
      </ul>
    </div>
  `
})
export class InvoiceWelcomeComponent {}
