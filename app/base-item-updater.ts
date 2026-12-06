import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';

const MAX_QUALITY = 50;

export abstract class BaseItemUpdater implements ItemUpdater {
  update(item: Item): void {
    this.updateQuality(item);
    this.ageOneDay(item);
    if (item.sellIn < 0) {
      this.updateExpired(item);
    }
  }

  protected ageOneDay(item: Item): void {
    item.sellIn -= 1;
  }

  protected abstract updateQuality(item: Item): void;

  protected abstract updateExpired(item: Item): void;

  protected increaseQuality(item: Item): void {
    if (item.quality < MAX_QUALITY) {
      item.quality += 1;
    }
  }

  protected decreaseQuality(item: Item): void {
    if (item.quality > 0) {
      item.quality -= 1;
    }
  }
}
