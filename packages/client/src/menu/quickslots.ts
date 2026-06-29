import { Opcodes } from '@kaetram/common/network';

import { onDragDrop } from '../utils/press';
import SkillEffectsController from './skill-effects';

import type Player from '../entity/character/player/player';

interface QuickSlotElement extends HTMLElement {
    key?: string;
    itemKey?: string;
    shortcutType?: QuickSlotType;
}

interface QuickSlotConfig {
    type: QuickSlotType;
    key: string;
}

type QuickSlotType = 'ability' | 'item';
type ItemSelectCallback = (key: string) => boolean;

const AbilityTooltips: Record<string, string> = {
    intimidate: 'Intimidate - offensive melee pressure.',
    thickskin: 'Thick Skin - temporary damage reduction.',
    secretcalling: 'Secret Calling - offensive magic pressure.',
    hotshot: 'Hot Shot - offensive ranged pressure.',
    run: 'Run - temporary movement boost.',
    dualistsmark: "Duelist's Mark - temporary attack speed boost.",
    awareness: 'Awareness - passive awareness training.',
    precognition: 'Precognition - passive defensive instinct.',
    slash: 'Slash - golpe rapido corpo a corpo.',
    powerstrike: 'Power Strike - golpe pesado corpo a corpo.',
    ironbody: 'Iron Body - defesa temporaria.',
    taunt: 'Taunt - provoca o alvo com efeito de terror.',
    magicbolt: 'Magic Bolt - disparo magico rapido.',
    fireball: 'Fireball - magia de fogo com dano em area curta.',
    heal: 'Heal - recupera vida.',
    frost: 'Frost - magia de gelo que reduz movimento.',
    arrowshot: 'Arrow Shot - disparo rapido de arco.',
    powershot: 'Power Shot - disparo forte de arco.',
    hunterstep: 'Hunter Step - mobilidade temporaria.',
    slowarrow: 'Slow Arrow - flecha que aplica gelo.'
};

const AbilityCooldowns: Record<string, number> = {
    slash: 6000,
    powerstrike: 12000,
    ironbody: 45000,
    taunt: 18000,
    magicbolt: 6500,
    fireball: 14000,
    heal: 16000,
    frost: 18000,
    arrowshot: 6500,
    powershot: 13000,
    hunterstep: 42000,
    slowarrow: 17000
};

export type SelectCallback = (type: Opcodes.Ability, key: string, index?: number) => void;

export default class QuickSlots {
    private static readonly StorageKey = 'kaetram:ability-quickslots';

    private abilityBar: HTMLElement = document.querySelector('#ability-shortcut')!;

    private selectCallback?: SelectCallback;
    private itemSelectCallback?: ItemSelectCallback;
    private skillEffects: SkillEffectsController;

    /**
     * The quick slots are used by the special abilities. This is the menu
     * at the bottom of the screen that is displayed when a player first
     * acquires an ability.
     */

    public constructor(private player: Player) {
        this.skillEffects = new SkillEffectsController(this.player);

        this.player.onAbility(this.handleAbility.bind(this));
        this.player.onAbilityToggle(this.toggleAbility.bind(this));

        this.loadConfiguration();

        for (let [index, child] of [...this.abilityBar.children].entries()) {
            (child as HTMLElement).dataset.index = `${index}`;
            child.addEventListener('click', () =>
                this.handleAction(parseInt(child.id.slice(-1)) - 1)
            );

            onDragDrop(
                child as HTMLElement,
                this.handleHold.bind(this),
                () => !(child as QuickSlotElement).shortcutType
            );
        }
    }

    /**
     * Handles the clicking on the quick slot menu.
     * @param index The index of the quick slot that was clicked.
     */

    private handleAction(index: number): void {
        // Received invalid index somehow.
        if (isNaN(index)) return;

        let element = this.abilityBar.children[index] as QuickSlotElement;

        if (!element?.shortcutType) return;

        this.flash(element);

        if (element.shortcutType === 'item') {
            if (!element.itemKey || !this.itemSelectCallback?.(element.itemKey))
                this.invalid(element);

            return;
        }

        if (element.key) this.selectCallback?.(Opcodes.Ability.Use, element.key);
    }

    /**
     * Responsible for handling updates in the quick slot menu. Generally when we want
     * to update which ability is in a quick slot, it must pass through this function
     * in order to organize it.
     * @param key The key of the ability we are updating.
     * @param level The level of the ability we are updating.
     * @param quickSlot The quick slot index we are updating.
     */

    private handleAbility(key: string, level: number, quickSlot = -1): void {
        this.abilityBar.hidden = false;

        // This is in order to give the ability bar a fade in effect when it first appears.
        setTimeout(() => (this.abilityBar.style.opacity = '1'), 100);

        let configuredIndex = this.getConfiguredIndex('ability', key);

        // No quick slot identification. Use the first open slot so new active
        // abilities are visible even when the server did not assign a slot yet.
        if (quickSlot === -1) quickSlot = configuredIndex ?? this.getFirstOpenSlot();
        else if (configuredIndex !== undefined) quickSlot = configuredIndex;

        if (quickSlot === -1) return;

        // We use the quickslot index to determine which ability to update.
        let quickSlotIndex = this.abilityBar.children[quickSlot] as QuickSlotElement;

        if (!quickSlotIndex) return;

        // Remove the old ability icon from other icons.
        this.clean('ability', key);

        // Append information onto the slot.
        quickSlotIndex.key = key;
        quickSlotIndex.itemKey = undefined;
        quickSlotIndex.shortcutType = 'ability';
        quickSlotIndex.title = AbilityTooltips[key] || key;

        // Reset to default class.
        quickSlotIndex.className = 'ability-quickslot';

        // Add the ability icon based on the key provided.
        quickSlotIndex.classList.add(`quickslot-icon-${key}`);

        this.saveConfiguration();
    }

    public setItem(index: number, key: string, name?: string): void {
        let quickSlotIndex = this.abilityBar.children[index] as QuickSlotElement;

        if (!quickSlotIndex || !key) return;

        this.abilityBar.hidden = false;
        this.abilityBar.style.opacity = '1';

        this.clean('item', key);
        this.reset(quickSlotIndex);

        quickSlotIndex.itemKey = key;
        quickSlotIndex.shortcutType = 'item';
        quickSlotIndex.title = `${name || key} - item shortcut`;
        quickSlotIndex.style.backgroundImage = `url('/img/sprites/items/${key}.png')`;
        quickSlotIndex.classList.add('quickslot-item');

        this.saveConfiguration();
    }

    public trigger(index: number): void {
        this.handleAction(index);
    }

    private handleHold(clone: HTMLElement, target: HTMLElement): void {
        let fromIndex = clone.dataset.index,
            targetSlot = target.closest('.ability-quickslot') as HTMLElement | null;

        if (!fromIndex || !targetSlot?.dataset.index) return;

        this.move(parseInt(fromIndex), parseInt(targetSlot.dataset.index));
    }

    /**
     * Toggles the `active` status of an ability to stay in sync with the ability menu.
     * @param key The key of the ability we are toggling.
     * @param active The status of the ability.
     */

    public toggleAbility(key: string, active = false): void {
        let element = this.get(key);

        if (!element) return;

        if (active) element.classList.add('active');
        else element.classList.remove('active');

        if (active) {
            this.skillEffects.play(key);
            this.startCooldown(element, AbilityCooldowns[key]);
        }
    }

    /**
     * Looks through the quick slots for the key element and returns it.
     * @param key The key of the ability we are looking for.
     * @returns An HTMLElement if found otherwise undefined.
     */

    private get(key: string): HTMLElement | undefined {
        for (let child of this.abilityBar.children)
            if (child.classList.contains(`quickslot-icon-${key}`)) return child as HTMLElement;

        return undefined;
    }

    /**
     * Iterates through all the quick slot abilities and checks if another quick slot
     * already contains the ability icon. This is in order to prevent duplicate icons.
     * @param key The key we are checking for.
     */

    private clean(type: QuickSlotType, key: string): void {
        for (let child of this.abilityBar.children)
            if (
                (type === 'ability' && (child as QuickSlotElement).key === key) ||
                (type === 'item' && (child as QuickSlotElement).itemKey === key)
            )
                this.reset(child as QuickSlotElement);
    }

    private reset(element: QuickSlotElement): void {
        element.className = 'ability-quickslot';
        element.style.backgroundImage = '';
        element.title = '';
        element.key = undefined;
        element.itemKey = undefined;
        element.shortcutType = undefined;
        element.textContent = '';
    }

    private move(fromIndex: number, toIndex: number): void {
        if (fromIndex === toIndex) return;

        let from = this.abilityBar.children[fromIndex] as QuickSlotElement,
            to = this.abilityBar.children[toIndex] as QuickSlotElement,
            fromData = this.getSlotData(from),
            toData = this.getSlotData(to);

        this.applySlotData(to, fromData);
        this.applySlotData(from, toData);
        this.saveConfiguration();
    }

    private getSlotData(element: QuickSlotElement): QuickSlotConfig | undefined {
        if (element.shortcutType === 'ability' && element.key)
            return { type: 'ability', key: element.key };

        if (element.shortcutType === 'item' && element.itemKey)
            return { type: 'item', key: element.itemKey };
    }

    private applySlotData(element: QuickSlotElement, data?: QuickSlotConfig): void {
        this.reset(element);

        if (!data) return;

        if (data.type === 'item') {
            element.itemKey = data.key;
            element.shortcutType = 'item';
            element.title = `${data.key} - item shortcut`;
            element.style.backgroundImage = `url('/img/sprites/items/${data.key}.png')`;
            element.classList.add('quickslot-item');

            return;
        }

        element.key = data.key;
        element.shortcutType = 'ability';
        element.title = AbilityTooltips[data.key] || data.key;
        element.classList.add(`quickslot-icon-${data.key}`);
    }

    private flash(element: HTMLElement): void {
        element.classList.remove('quickslot-used');
        void element.offsetWidth;
        element.classList.add('quickslot-used');
    }

    private startCooldown(element: HTMLElement, duration = 8000): void {
        let previous = element.querySelector('.quickslot-cooldown');

        previous?.remove();

        let cooldown = document.createElement('span');

        cooldown.classList.add('quickslot-cooldown');
        cooldown.style.animationDuration = `${duration}ms`;
        cooldown.addEventListener('animationend', () => cooldown.remove(), { once: true });

        element.append(cooldown);
    }

    private invalid(element: HTMLElement): void {
        element.classList.remove('quickslot-invalid');
        void element.offsetWidth;
        element.classList.add('quickslot-invalid');
    }

    private getFirstOpenSlot(): number {
        for (let i = 0; i < this.abilityBar.children.length; i++) {
            let child = this.abilityBar.children[i] as QuickSlotElement;

            if (!child.shortcutType) return i;
        }

        return -1;
    }

    private getConfiguredIndex(type: QuickSlotType, key: string): number | undefined {
        let configuration = this.getConfiguration();

        for (let i = 0; i < configuration.length; i++)
            if (configuration[i]?.type === type && configuration[i]?.key === key) return i;
    }

    private getConfiguration(): (QuickSlotConfig | undefined)[] {
        try {
            return JSON.parse(localStorage.getItem(QuickSlots.StorageKey) || '[]');
        } catch {
            return [];
        }
    }

    private loadConfiguration(): void {
        for (let [index, slot] of this.getConfiguration().entries()) {
            if (!slot || slot.type !== 'item') continue;

            this.setItem(index, slot.key);
        }
    }

    private saveConfiguration(): void {
        let configuration = [...this.abilityBar.children].map((child) => {
            let slot = child as QuickSlotElement;

            if (slot.shortcutType === 'ability' && slot.key)
                return { type: 'ability', key: slot.key };

            if (slot.shortcutType === 'item' && slot.itemKey)
                return { type: 'item', key: slot.itemKey };

            return undefined;
        });

        localStorage.setItem(QuickSlots.StorageKey, JSON.stringify(configuration));
    }

    /**
     * Callback for when an active ability is selected within the menu.
     * @param callback Contains the key of the ability that was selected.
     */

    public onSelect(callback: SelectCallback): void {
        this.selectCallback = callback;
    }

    public onItemSelect(callback: ItemSelectCallback): void {
        this.itemSelectCallback = callback;
    }
}
