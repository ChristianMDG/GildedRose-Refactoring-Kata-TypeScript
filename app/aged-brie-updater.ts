import type { Item } from './gilded-rose';
import { BaseItemUpdater } from './base-item-updater';

export class AgedBrieUpdater extends BaseItemUpdater {
  protected updateQuality(item: Item): void {
    this.increaseQuality(item);
  }

  protected updateExpired(item: Item): void {
    this.increaseQuality(item);
  }
}
