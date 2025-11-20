import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

/**
 * Contact page component - displays a contact form with validation.
 * Form submission is client-side only (no backend integration).
 */
@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contactForm: FormGroup;
  submitted = false;
  submissionSuccess = false;

  constructor(private formBuilder: FormBuilder) {
    this.contactForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', [Validators.required, Validators.minLength(3)]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  submitForm(): void {
    this.submitted = true;

    if (this.contactForm.valid) {
      // Simulate form submission
      console.log('Form submitted:', this.contactForm.value);
      this.submissionSuccess = true;
      
      // Reset form after 2 seconds
      setTimeout(() => {
        this.contactForm.reset();
        this.submitted = false;
        this.submissionSuccess = false;
      }, 2000);
    }
  }

  getFieldError(fieldName: string): string {
    const control = this.contactForm.get(fieldName);
    if (!control || !control.errors || !this.submitted) {
      return '';
    }
    
    if (control.errors['required']) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
    }
    if (control.errors['email']) {
      return 'Please enter a valid email';
    }
    if (control.errors['minlength']) {
      return `${fieldName} must be at least ${control.errors['minlength'].requiredLength} characters`;
    }
    return 'Invalid input';
  }
}
