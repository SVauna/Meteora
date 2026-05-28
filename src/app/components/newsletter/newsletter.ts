import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './newsletter.html',
  styleUrl: './newsletter.scss'
})
export class NewsletterComponent {
  email = '';
  submitted = false;

  onSubmit(event: Event) {
    event.preventDefault();
    if (this.email) {
      this.submitted = true;
    }
  }
}
