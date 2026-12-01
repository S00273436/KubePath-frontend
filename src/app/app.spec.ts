import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { Header } from './common-ui/header/header';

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
    const link = page.querySelector<HTMLAnchorElement>('header .nav-link[href="/lessons"]')!;
    expect(link.textContent).toContain('Lesson list');
    link.focus();
    expect(document.activeElement).toBe(link);
    link.click();
    await fixture.whenStable();
    expect(page.querySelector('main h1')?.textContent).toBe('Lesson list');
    expect(page.querySelectorAll('app-lesson-card article')).toHaveLength(4);
    expect(page.querySelector('app-lesson-card h2')?.textContent).toBe('Kubernetes basics');
    const start = page.querySelector<HTMLAnchorElement>(
      'app-lesson-card a[href="/lessons/kubernetes-basics"]',
    )!;
    expect(start.querySelector('svg')).toBeTruthy();
    start.click();
    await fixture.whenStable();
    expect(page.querySelector('main h1')?.textContent).toBe('Kubernetes basics');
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
    expect(page.querySelector('main h1')?.textContent).toBe('Learn Kubernetes with KubePath');
  });

  it('opens both account previews without changing session state', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    const signIn = page.querySelector<HTMLButtonElement>('header button')!;
    signIn.click();
    await fixture.whenStable();
    expect(page.querySelector('main h1')?.textContent).toBe('Sign in');

    page.querySelector<HTMLAnchorElement>('main a[href="/register"]')!.click();
    await fixture.whenStable();
    expect(page.querySelector('main h1')?.textContent).toBe('Create an account');

    const form = page.querySelector<HTMLFormElement>('main form')!;
    form.querySelector<HTMLInputElement>('#account-name')!.value = 'Test Learner';
    form.querySelector<HTMLInputElement>('#account-email')!.value = 'learner@example.com';
    form.querySelector<HTMLInputElement>('#account-password')!.value = 'preview-password';
    expect(form.checkValidity()).toBe(true);
    form.requestSubmit();
    await fixture.whenStable();
    expect(form.querySelector('[role="status"]')?.textContent).toContain('Registration will be available');
    expect(signIn.textContent?.trim()).toBe('Sign in');
  });

  it('renders and emits the action for the supplied session state', async () => {
    const fixture = TestBed.createComponent(Header);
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
