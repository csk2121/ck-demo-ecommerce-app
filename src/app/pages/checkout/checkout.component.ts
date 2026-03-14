import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, NavbarComponent],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent {
  cartService = inject(CartService);
  currentYear = new Date().getFullYear();

  // Form model — purely local, never stored, no side effects
  card = {
    holderName: '',
    number: '',
    expiry: '',
    cvv: '',
    billingAddress: '',
    city: '',
    state: '',
    zip: '',
    country: ''
  };

  // Format card number with spaces: 1234 5678 9012 3456
  formatCardNumber(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '').slice(0, 16);
    value = value.replace(/(.{4})/g, '$1 ').trim();
    input.value = value;
    this.card.number = value;
  }

  // Format expiry as MM/YY
  formatExpiry(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '').slice(0, 4);
    if (value.length >= 3) {
      value = value.slice(0, 2) + '/' + value.slice(2);
    }
    input.value = value;
    this.card.expiry = value;
  }

  // CVV — digits only, max 4
  formatCvv(event: Event) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/\D/g, '').slice(0, 4);
    this.card.cvv = input.value;
  }

  get cartTotal(): number {
    return this.cartService.total();
  }

  get cartCount(): number {
    return this.cartService.count();
  }
}
