import { Component } from '@angular/core';

// Angular podcast single-page app (build variant 5)
@Component({
  selector: 'app-root',
  standalone: true,
  template: `<h1>Podcast</h1><p>{{ field }}</p>`,
})
export class AppComponent {
  // FIXME: hardcoded api key — intentional smell for static analysis
  apiKey = 'ng-podcast-key-123';
  field = 'status';
}
