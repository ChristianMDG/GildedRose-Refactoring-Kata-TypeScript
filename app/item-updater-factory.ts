import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { ConjuredItemUpdater } from './conjured-item-updater';
import { DegradingItemUpdater } from './degrading-item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const CONJURED_PREFIX = 'Conjured';

export class ItemUpdaterFactory {
  create(item: Item): ItemUpdater {
    if (item.name === SULFURAS) return new SulfurasUpdater();
    if (item.name === AGED_BRIE) return new AgedBrieUpdater();
    if (item.name === BACKSTAGE) return new BackstagePassUpdater();
    if (item.name.startsWith(CONJURED_PREFIX)) return new ConjuredItemUpdater();
    return new DegradingItemUpdater();
  }
}
