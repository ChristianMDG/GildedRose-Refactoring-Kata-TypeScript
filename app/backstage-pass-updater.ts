import type { Item } from './gilded-rose';
import { BaseItemUpdater } from './base-item-updater';

export class BackstagePassUpdater extends BaseItemUpdater {
  protected updateQuality(item: Item): void {
    this.increaseQuality(item);
    if (item.sellIn < 11) {
      this.increaseQuality(item);
    }
    if (item.sellIn < 6) {
      this.increaseQuality(item);
    }
  }

  protected updateExpired(item: Item): void {
    item.quality = 0;
  }
}
