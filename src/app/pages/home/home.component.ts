import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  auth = inject(AuthService);
  router = inject(Router);

  featured = this.productService.getFeatured();
  categories = this.productService.getCategories();
  currentYear = new Date().getFullYear();

  toastMessage = signal('');
  showToast = signal(false);

  addToCart(product: Product) {
    this.cartService.addToCart(product);
    this.showToastMsg(`${product.name} added to cart`);
  }

  private showToastMsg(msg: string) {
    this.toastMessage.set(msg);
    this.showToast.set(true);
    setTimeout(() => this.showToast.set(false), 2500);
  }

  goToProducts(category?: string) {
    this.router.navigate(['/products']);
  }

  getStars(rating: number): string[] {
    return Array.from({ length: 5 }, (_, i) =>
      i < Math.floor(rating) ? 'full' : i < rating ? 'half' : 'empty'
    );
  }
}
