import type { Item } from './gilded-rose';
import { BaseItemUpdater } from './base-item-updater';

export class ConjuredItemUpdater extends BaseItemUpdater {
  protected updateQuality(item: Item): void {
    this.decreaseQuality(item);
    this.decreaseQuality(item);
  }

  protected updateExpired(item: Item): void {
    this.decreaseQuality(item);
    this.decreaseQuality(item);
  }
}
