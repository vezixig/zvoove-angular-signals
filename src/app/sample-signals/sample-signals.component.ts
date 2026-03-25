import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  linkedSignal,
  model,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoggingService } from '../logging/logging.service';
import { ProductCard } from '../models/product-card';

@Component({
  selector: 'app-sample-signals',
  imports: [FormsModule],
  templateUrl: './sample-signals.component.html',
  styleUrl: './sample-signals.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SampleSignalsComponent {
  private readonly loggingService = inject(LoggingService);

  protected readonly userAlias = model('');
  protected readonly products = signal<ProductCard[]>([
    { id: 1, name: 'Premium Catnip Bundle', price: 49, amount: 1 },
    { id: 2, name: 'Laser Pointer Pro', price: 29, amount: 0 },
    { id: 3, name: 'Cloud Plush Bed', price: 89, amount: 0 },
  ]);
  protected readonly total = computed(() =>
    this.products().reduce((sum, product) => sum + product.price * product.amount, 0),
  );
  protected readonly adjustedTotal = linkedSignal(() => this.total());
  protected readonly displayName = computed(() => this.userAlias() || 'Mystery Cat Parent');

  private readonly totalChanged = effect(() =>
    this.loggingService.info(`Total is now ${this.total()} treats.`),
  );

  increaseAmount(productId: number) {
    this.products.update((products) =>
      products.map((item) => (item.id === productId ? { ...item, amount: item.amount + 1 } : item)),
    );
  }

  decreaseAmount(productId: number) {
    const product = this.products().find((item) => item.id === productId);
    if (!product || product.amount <= 0) {
      return;
    }

    this.products.update((products) =>
      products.map((item) => (item.id === productId ? { ...item, amount: item.amount - 1 } : item)),
    );
  }

  onAmountInput(productId: number, rawValue: string) {
    const parsed = Number.parseInt(rawValue, 10);
    const product = this.products().find((item) => item.id === productId);
    if (!product) return;

    this.products.update((products) =>
      products.map((item) => (item.id === productId ? { ...item, amount: parsed } : item)),
    );
  }
}
