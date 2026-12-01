import { Component } from '@angular/core';

@Component({
  template: `
    <main>
      <h1>About us</h1>
      <p>KubePath helps learners build Kubernetes skills through lessons and hands-on labs.</p>
    </main>
  `,
  styles: `
    main {
      max-inline-size: 72ch;
      margin-inline: auto;
      padding: 1.5rem 1rem;
      color: #2d2d2d;
      font-family: Inter, system-ui, sans-serif;
    }
  `,
})
export class About {}
