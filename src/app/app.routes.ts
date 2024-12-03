import { Component } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { InvoiceComponent } from "./invoice.component";
import { InvoiceListComponent } from "./invoice-list.component";
import { InvoiceAddComponent } from "./invoice-add.component";
import { InvoiceWelcomeComponent } from "./invoice-welcome.component";
import { UserPreferencesComponent } from "./user-preferences.component";

@Component({
  selector: "app-invoice-layout",
  standalone: true,
  imports: [RouterModule, InvoiceListComponent],
  template: `
    <div class="flex flex-col md:flex-row gap-8">
      <div class="w-full md:w-1/5">
        <app-invoice-list></app-invoice-list>
      </div>
      <div class="w-full md:w-4/5">
        <router-outlet></router-outlet>
      </div>
    </div>
  `
})
export class InvoiceLayoutComponent {}

export const routes: Routes = [
  {
    path: "preferences",
    component: UserPreferencesComponent,
  },
  {
    path: "invoices/add",
    component: InvoiceAddComponent,
  },
  {
    path: "invoices",
    component: InvoiceLayoutComponent,
    children: [
      {
        path: ":id",
        component: InvoiceComponent,
      },
      {
        path: "",
        component: InvoiceWelcomeComponent,
      },
    ],
  },
  {
    path: "",
    redirectTo: "/invoices",
    pathMatch: "full",
  },
];
