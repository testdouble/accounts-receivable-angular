import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { HeaderComponent } from "./header.component";
import { BreadcrumbsComponent } from "./breadcrumbs.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, BreadcrumbsComponent],
  template: `
    <app-header></app-header>
    <app-breadcrumbs></app-breadcrumbs>
    <main class="container mx-auto px-4 py-8">
      <router-outlet></router-outlet>
    </main>
  `,
})
export class AppComponent {
  constructor() {}
}
