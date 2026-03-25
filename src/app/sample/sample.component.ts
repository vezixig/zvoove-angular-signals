import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoggingService } from '../logging/logging.service';
import { ProductCard } from '../models/product-card';

@Component({
  selector: 'app-sample',
  imports: [FormsModule],
  templateUrl: './sample.component.html',
  styleUrl: './sample.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SampleComponent implements OnInit {
  private readonly loggingService = inject(LoggingService);

  protected userAlias = '';
  protected products: ProductCard[] = [
    { id: 1, name: 'Premium Catnip Bundle', price: 49, amount: 1 },
    { id: 2, name: 'Laser Pointer Pro', price: 29, amount: 0 },
    { id: 3, name: 'Cloud Plush Bed', price: 89, amount: 0 },
  ];
  protected total = 0;
  protected adjustedTotal = 0;

  ngOnInit() {
    this.recalculateTotal();
  }

  increaseAmount(productId: number) {
    const product = this.products.find((item) => item.id === productId);
    product!.amount += 1;
    this.recalculateTotal();
  }

  decreaseAmount(productId: number) {
    const product = this.products.find((item) => item.id === productId);
    if (!product || product.amount <= 0) {
      return;
    }

    product.amount -= 1;
    this.recalculateTotal();
  }

  onAmountInput(productId: number, rawValue: string) {
    const parsed = Number.parseInt(rawValue, 10);
    const product = this.products.find((item) => item.id === productId);
    if (!product) {
      return;
    }

    product.amount = parsed;
    this.recalculateTotal();
  }

  getDisplayName() {
    return this.userAlias || 'Mystery Cat Parent';
  }

  private recalculateTotal() {
    this.total = this.products.reduce((sum, product) => sum + product.price * product.amount, 0);
    this.adjustedTotal = this.total;
    this.loggingService.info(`Total is now ${this.total} treats.`);
  }
}
