// 1. Ensure you have the Component import
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-payment-mode',
  standalone: true,
  imports: [CommonModule, MatIconModule], // Add CommonModule here to fix the *ngFor warning
  templateUrl: './payment-mode.html',
  styleUrls: ['./payment-mode.css']
})
export class PaymentModeComponent {
  // --- ADD THE VARIABLE HERE (Above the constructor) ---
  selectedMethod: any = null;
  paymentMethods: string[] = ['Credit Card', 'UPI', 'Net Banking', 'PayPal', 'Debit Card']; // Example data

  constructor(private router: Router, private location: Location) {}

  // --- ADD THE METHODS HERE (Below the constructor) ---

  // This fixes the 'selectMethod' error
  selectMethod(method: any) {
    this.selectedMethod = method;
    console.log('Method selected:', method);
  }

  // This fixes the 'payNow' error
  payNow() {
    if (this.selectedMethod) {
      alert('Processing payment for: ' + this.selectedMethod + '\nPayment successful!');
      this.router.navigate(['/success']);
    } else {
      alert('Please select a payment method first!');
    }
  }

  goBack() {
    this.location.back();
  }

  goHome() {
    this.router.navigate(['/']);
  }
}