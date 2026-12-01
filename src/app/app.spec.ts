import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { SiteHeader } from './common-ui/site-header/site-header';

describe('App', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    });
  });

  it('renders the shared header and a focusable lesson-list link', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('.navbar-brand')?.textContent?.trim()).toBe('KubePath');
    const link = page.querySelector<HTMLAnchorElement>('header .nav-link[href="/"]')!;
    expect(link.textContent).toContain('Lesson list');
    link.focus();
    expect(document.activeElement).toBe(link);
  });

  it('opens About us and returns home through the logo link', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLAnchorElement>('a[href="/about"]')!.click();
    await fixture.whenStable();
    expect(page.querySelector('main h1')?.textContent).toBe('About us');

    const brand = page.querySelector<HTMLAnchorElement>('a.navbar-brand')!;
    expect(brand.querySelector('img')?.getAttribute('src')).toBe('kubernetes.svg');
    brand.focus();
    expect(document.activeElement).toBe(brand);
    brand.click();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/');
  });

  it('renders and emits the action for the supplied session state', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    const actions: string[] = [];
    fixture.componentInstance.signIn.subscribe(() => actions.push('sign in'));
    fixture.componentInstance.signOut.subscribe(() => actions.push('sign out'));
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    const button = page.querySelector<HTMLButtonElement>('button')!;
    expect(button.textContent?.trim()).toBe('Sign in');
    button.click();

    fixture.componentRef.setInput('signedIn', true);
    await fixture.whenStable();
    expect(button.textContent?.trim()).toBe('Sign out');
    button.click();
    expect(actions).toEqual(['sign in', 'sign out']);
  });
});
