import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NavbarComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent {
  private productService = inject(ProductService);
  cartService = inject(CartService);

  // State
  searchQuery   = signal('');
  selectedCat   = signal('All');
  sortBy        = signal<SortOption>('featured');
  showCart      = signal(false);
  toastMessage  = signal('');
  showToast     = signal(false);
  addedIds      = signal<Set<number>>(new Set());

  categories = ['All', ...this.productService.getCategories()];
  currentYear = new Date().getFullYear();

  // Derived / filtered product list
  filteredProducts = computed(() => {
    let list = this.productService.getAll();

    const q = this.searchQuery().toLowerCase().trim();
    if (q) {
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    const cat = this.selectedCat();
    if (cat !== 'All') {
      list = list.filter(p => p.category === cat);
    }

    switch (this.sortBy()) {
      case 'price-asc':  return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price);
      case 'rating':     return [...list].sort((a, b) => b.rating - a.rating);
      default:           return list;
    }
  });

  addToCart(product: Product) {
    this.cartService.addToCart(product);

    // Flash the checkmark
    const ids = new Set(this.addedIds());
    ids.add(product.id);
    this.addedIds.set(ids);
    setTimeout(() => {
      const updated = new Set(this.addedIds());
      updated.delete(product.id);
      this.addedIds.set(updated);
    }, 1400);

    this.showToastMsg(`${product.name} added to cart`);
  }

  removeFromCart(id: number) {
    this.cartService.removeFromCart(id);
  }

  updateQty(id: number, qty: number) {
    this.cartService.updateQuantity(id, qty);
  }

  clearCart() {
    this.cartService.clearCart();
  }

  toggleCart() {
    this.showCart.update(v => !v);
  }

  private showToastMsg(msg: string) {
    this.toastMessage.set(msg);
    this.showToast.set(true);
    setTimeout(() => this.showToast.set(false), 2500);
  }

  getStars(rating: number): string[] {
    return Array.from({ length: 5 }, (_, i) =>
      i < Math.floor(rating) ? 'full' : 'empty'
    );
  }

  isAdded(id: number): boolean {
    return this.addedIds().has(id);
  }

  get cartTotal(): number {
    return this.cartService.total();
  }
}
