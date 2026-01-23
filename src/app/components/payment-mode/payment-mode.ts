// 1. Ensure you have the Component import
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-payment-mode',
  standalone: true,
  imports: [CommonModule], // Add CommonModule here to fix the *ngFor warning
  templateUrl: './payment-mode.html',
  styleUrls: ['./payment-mode.css']
})
export class PaymentMode {
  // --- ADD THE VARIABLE HERE (Above the constructor) ---
  selectedMethod: any = null; 
  paymentMethods: string[] = ['Credit Card', 'UPI', 'Net Banking']; // Example data

  constructor() {}

  // --- ADD THE METHODS HERE (Below the constructor) ---

  // This fixes the 'selectMethod' error
  selectMethod(method: any) {
    this.selectedMethod = method;
    console.log('Method selected:', method);
  }

  // This fixes the 'payNow' error
  payNow() {
    if (this.selectedMethod) {
      alert('Processing payment for: ' + this.selectedMethod);
    } else {
      alert('Please select a payment method first!');
    }
  }
}