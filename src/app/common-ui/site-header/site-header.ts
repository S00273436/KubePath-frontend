import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header>
      <nav class="navbar navbar-light" aria-label="Main navigation">
        <div class="container">
          <a class="navbar-brand" routerLink="/" aria-label="KubePath home">
            <img class="navbar-logo" src="kubernetes.svg" alt="" width="32" height="32" />
            KubePath
          </a>
          <ul class="navbar-nav">
            <li class="nav-item">
              <a class="nav-link" routerLink="/" routerLinkActive="active"
                 [routerLinkActiveOptions]="{ exact: true }" ariaCurrentWhenActive="page">
                Lesson list
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/about" routerLinkActive="active"
                 ariaCurrentWhenActive="page">About us</a>
            </li>
          </ul>
          <button class="btn-primary" type="button"
                  (click)="signedIn() ? signOut.emit() : signIn.emit()">
            {{ signedIn() ? 'Sign out' : 'Sign in' }}
          </button>
        </div>
      </nav>
    </header>
  `,
  styleUrl: './site-header.scss',
})
export class SiteHeader {
  readonly signedIn = input(false);
  readonly signIn = output<void>();
  readonly signOut = output<void>();
}
