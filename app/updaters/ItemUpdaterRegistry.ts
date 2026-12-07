import type { Item } from '../gilded-rose';
import { AgedBrieUpdater } from './AgedBrieUpdater';
import { BackstagePassUpdater } from './BackstagePassUpdater';
import { ConjuredItemUpdater } from './ConjuredItemUpdater';
import { ItemUpdater } from './ItemUpdater';
import { NormalItemUpdater } from './NormalItemUpdater';
import { SulfurasUpdater } from './SulfurasUpdater';

export class ItemUpdaterRegistry {
  private updaters: ItemUpdater[];

  constructor(updaters: ItemUpdater[]) {
    this.updaters = updaters;
  }

  static withDefaults(): ItemUpdaterRegistry {
    return new ItemUpdaterRegistry([
      new SulfurasUpdater(),
      new AgedBrieUpdater(),
      new BackstagePassUpdater(),
      new ConjuredItemUpdater(),
      new NormalItemUpdater(),
    ]);
  }

  update(item: Item): void {
    for (const updater of this.updaters) {
      if (updater.supports(item)) {
        updater.update(item);

        return;
      }
    }
  }
}
