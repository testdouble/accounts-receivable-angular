import { Component, OnDestroy } from "@angular/core";
import { RouterModule, Router, NavigationEnd } from "@angular/router";
import { CommonModule } from "@angular/common";
import { filter } from "rxjs/operators";
import { Subscription } from "rxjs";

@Component({
  selector: "app-breadcrumbs",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="bg-gray-100 border-gray-200 border-b border-t">
      <div class="container mx-auto px-4">
        <nav class="py-3 text-sm" aria-label="Breadcrumb">
          <ol id="breadcrumbs" class="flex items-center space-x-2">
            <li>
              <a routerLink="/" class="text-gray-500 hover:text-gray-700"> Home </a>
            </li>
            <li class="text-gray-400">/</li>
            <li>
              <a routerLink="/invoices" class="text-gray-500 hover:text-gray-700"> Invoices </a>
            </li>
            <ng-container *ngFor="let crumb of crumbs">
              <ng-container *ngIf="crumb.label.toLowerCase() !== 'invoices'">
                <li class="text-gray-400">/</li>
                <li class="text-gray-700">{{ crumb.label }}</li>
              </ng-container>
            </ng-container>
          </ol>
        </nav>
      </div>
    </div>
  `,
  styles: [],
})
export class BreadcrumbsComponent implements OnDestroy {
  crumbs: { path: string; label: string }[] = [];
  private routerSubscription: Subscription;

  constructor(private router: Router) {
    this.routerSubscription = this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateCrumbs();
      });

    this.updateCrumbs();
  }

  private updateCrumbs() {
    const pathSegments = this.router.url.split("/").filter(Boolean);
    this.crumbs = pathSegments.map((segment, index) => {
      const path = `/${pathSegments.slice(0, index + 1).join("/")}`;
      return {
        path,
        label: segment.charAt(0) + segment.slice(1),
      };
    });
  }

  ngOnDestroy() {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }
}
