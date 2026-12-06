import type { Item } from './gilded-rose';
import { BaseItemUpdater } from './base-item-updater';

export class SulfurasUpdater extends BaseItemUpdater {
  protected updateQuality(_item: Item): void {}

  protected ageOneDay(_item: Item): void {}

  protected updateExpired(_item: Item): void {}
}
