import { Component } from '@angular/core';

@Component({
  selector: 'maintenance-header',
  imports: [],
  template: `
    <nav class="limited-container flex justify-center lg:justify-between items-center">
      <div class="logo">
        <img src="assets/static/logo.svg" alt="">
      </div>
      <div class="aside hidden lg:block">
        <ng-content select="email-chip"></ng-content>
      </div>
    </nav>
  `,
  styles: ``
})
export class HeaderComponent {

}
