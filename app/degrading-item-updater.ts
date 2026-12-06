import type { Item } from './gilded-rose';
import { BaseItemUpdater } from './base-item-updater';

export class DegradingItemUpdater extends BaseItemUpdater {
  protected updateQuality(item: Item): void {
    this.decreaseQuality(item);
  }

  protected updateExpired(item: Item): void {
    this.decreaseQuality(item);
  }
}
