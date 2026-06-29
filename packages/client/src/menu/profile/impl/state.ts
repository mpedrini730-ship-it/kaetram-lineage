import Util from '../../../utils/util';
import Menu from '../../menu';
import { attachTooltip } from '../../../utils/tooltip';

import { Modules } from '@kaetram/common/network';

import type Player from '../../../entity/character/player/player';
import type { CombatClass } from '@kaetram/common/types/combat-class';

type UnequipCallback = (type: Modules.Equipment) => void;
type StyleCallback = (style: Modules.AttackStyle) => void;

export default class State extends Menu {
    // General player information.
    private level: HTMLElement = document.querySelector('#profile-level')!;
    private experience: HTMLElement = document.querySelector('#profile-experience')!;
    private combatClass: HTMLElement = document.querySelector('#profile-combat-class')!;

    // Pet pickup button
    private petPickupButton: HTMLElement = document.querySelector('#pickup-pet-button')!;

    // Attack style element
    private attackStyleList: HTMLUListElement = document.querySelector('#attack-style-list')!;

    private equipmentSlots: HTMLElement = document.querySelector('#profile-equipment-slots')!;

    // Equipment information
    private helmet: HTMLElement = this.equipmentSlots.querySelector(
        '.equipment-slot-helmet > .equipment-slot-image'
    )!;
    private pendant: HTMLElement = this.equipmentSlots.querySelector(
        '.equipment-slot-pendant > .equipment-slot-image'
    )!;
    private arrows: HTMLElement = this.equipmentSlots.querySelector(
        '.equipment-slot-arrows > .equipment-slot-image'
    )!;
    private chestplate: HTMLElement = this.equipmentSlots.querySelector(
        '.equipment-slot-chestplate > .equipment-slot-image'
    )!;
    private weapon: HTMLElement = this.equipmentSlots.querySelector(
        '.equipment-slot-weapon > .equipment-slot-image'
    )!;
    private shield: HTMLElement = this.equipmentSlots.querySelector(
        '.equipment-slot-shield > .equipment-slot-image'
    )!;
    private ring: HTMLElement = this.equipmentSlots.querySelector(
        '.equipment-slot-ring > .equipment-slot-image'
    )!;
    private weaponSkin: HTMLElement = this.equipmentSlots.querySelector(
        '.equipment-slot-weapon-skin > .equipment-slot-image'
    )!;
    private armourSkin: HTMLElement = this.equipmentSlots.querySelector(
        '.equipment-slot-armour-skin > .equipment-slot-image'
    )!;
    private legplates: HTMLElement = this.equipmentSlots.querySelector(
        '.equipment-slot-legplates > .equipment-slot-image'
    )!;
    private cape: HTMLElement = this.equipmentSlots.querySelector(
        '.equipment-slot-cape > .equipment-slot-image'
    )!;
    private boots: HTMLElement = this.equipmentSlots.querySelector(
        '.equipment-slot-boots > .equipment-slot-image'
    )!;

    private unequipCallback?: UnequipCallback;
    private styleCallback?: StyleCallback;
    private pickupCallback?: () => void;

    public constructor(private player: Player) {
        super('#state-page');

        this.petPickupButton.addEventListener('click', () => this.pickupCallback?.());

        this.helmet.addEventListener(
            'click',
            () => this.unequipCallback?.(Modules.Equipment.Helmet)
        );
        this.pendant.addEventListener(
            'click',
            () => this.unequipCallback?.(Modules.Equipment.Pendant)
        );
        this.arrows.addEventListener(
            'click',
            () => this.unequipCallback?.(Modules.Equipment.Arrows)
        );
        this.chestplate.addEventListener(
            'click',
            () => this.unequipCallback?.(Modules.Equipment.Chestplate)
        );
        this.weapon.addEventListener(
            'click',
            () => this.unequipCallback?.(Modules.Equipment.Weapon)
        );
        this.shield.addEventListener(
            'click',
            () => this.unequipCallback?.(Modules.Equipment.Shield)
        );
        this.ring.addEventListener('click', () => this.unequipCallback?.(Modules.Equipment.Ring));
        this.weaponSkin.addEventListener(
            'click',
            () => this.unequipCallback?.(Modules.Equipment.WeaponSkin)
        );
        this.armourSkin.addEventListener(
            'click',
            () => this.unequipCallback?.(Modules.Equipment.ArmourSkin)
        );
        this.legplates.addEventListener(
            'click',
            () => this.unequipCallback?.(Modules.Equipment.Legplates)
        );
        this.cape.addEventListener('click', () => this.unequipCallback?.(Modules.Equipment.Cape));
        this.boots.addEventListener('click', () => this.unequipCallback?.(Modules.Equipment.Boots));
    }

    /**
     * Synchronizes the player data into its respective slots. Takes
     * the player's name, level, experience, and equipment and updates
     * the user interface accordingly.
     */

    public override synchronize(): void {
        this.petPickupButton.hidden = !this.player.hasPet;

        // Synchronize the player's general information
        this.level.textContent = `Nível ${this.player.level}`;
        this.experience.textContent = `${this.player.getTotalExperience()}`;
        this.combatClass.textContent = this.getCombatClassName(this.player.combatClass);

        // Synchronize equipment data
        this.helmet.style.backgroundImage =
            Util.getImageURL(this.player.getHelmet().key) ||
            Util.getEquipmentPlaceholderURL(Modules.Equipment.Helmet);
        this.pendant.style.backgroundImage =
            Util.getImageURL(this.player.getPendant().key) ||
            Util.getEquipmentPlaceholderURL(Modules.Equipment.Pendant);
        this.arrows.style.backgroundImage =
            Util.getImageURL(this.player.getArrows().key) ||
            Util.getEquipmentPlaceholderURL(Modules.Equipment.Arrows);
        this.chestplate.style.backgroundImage =
            Util.getImageURL(this.player.getChestplate().key) ||
            Util.getEquipmentPlaceholderURL(Modules.Equipment.Chestplate);
        this.weapon.style.backgroundImage =
            Util.getImageURL(this.player.getWeapon().key) ||
            Util.getEquipmentPlaceholderURL(Modules.Equipment.Weapon);
        this.shield.style.backgroundImage =
            Util.getImageURL(this.player.getShield().key) ||
            Util.getEquipmentPlaceholderURL(Modules.Equipment.Shield);
        this.ring.style.backgroundImage =
            Util.getImageURL(this.player.getRing().key) ||
            Util.getEquipmentPlaceholderURL(Modules.Equipment.Ring);
        this.weaponSkin.style.backgroundImage =
            Util.getImageURL(this.player.getWeaponSkin().key) ||
            Util.getEquipmentPlaceholderURL(Modules.Equipment.WeaponSkin);
        this.armourSkin.style.backgroundImage =
            Util.getImageURL(this.player.getArmourSkin().key) ||
            Util.getEquipmentPlaceholderURL(Modules.Equipment.ArmourSkin);
        this.legplates.style.backgroundImage =
            Util.getImageURL(this.player.getLegplate().key) ||
            Util.getEquipmentPlaceholderURL(Modules.Equipment.Legplates);
        this.cape.style.backgroundImage =
            Util.getImageURL(this.player.getCape().key) ||
            Util.getEquipmentPlaceholderURL(Modules.Equipment.Cape);
        this.boots.style.backgroundImage =
            Util.getImageURL(this.player.getBoots().key) ||
            Util.getEquipmentPlaceholderURL(Modules.Equipment.Boots);

        // Synchronize the attack styles
        this.loadAttackStyles();
    }

    /**
     * Iterates through all the attack styles currently present on the player's weapon
     * and creates the HTML element for each one of them. The element is then appended
     * onto the attack style list.
     */

    private loadAttackStyles(): void {
        // Clear the attack style list.
        this.attackStyleList.innerHTML = '';

        // Iterate through all the attack styles and create the HTML element for each one.
        for (let style of this.player.getWeapon().attackStyles)
            this.attackStyleList.append(this.createStyle(style));
    }

    /**
     * Creates an attack style list element that is appended onto the
     * attack style list. Each attack style has a different image and
     * that is determined based on the style parameter provided.
     * @param style The attack style we are creating.
     * @returns A list element that contains the attack style image.
     */

    private createStyle(style: Modules.AttackStyle): HTMLLIElement {
        let element = document.createElement('li'),
            image = document.createElement('div');

        // Append the default box onto the list element.
        element.classList.add('attack-style-box');

        attachTooltip(element, this.getTooltip(style));

        // Add the attack style image.
        image.classList.add(
            'attack-style',
            `attack-style-${Modules.AttackStyle[style].toLowerCase()}`
        );

        // If the style is the same as the player's current style, we add the active class.
        if (style === this.player.getWeapon().attackStyle) element.classList.add('active');

        // Append the image onto the list element.
        element.append(image);

        // Add the click event listener to the element.
        element.addEventListener('click', () => this.styleCallback?.(style));

        return element;
    }

    private getTooltip(style: Modules.AttackStyle): string {
        switch (style) {
            case Modules.AttackStyle.Stab: {
                return 'Perfuração (EXP de Precisão)';
            }

            case Modules.AttackStyle.Slash: {
                return 'Corte (EXP de Força)';
            }

            case Modules.AttackStyle.Defensive: {
                return 'Defensivo (EXP de Defesa)';
            }

            case Modules.AttackStyle.Crush: {
                return 'Impacto (EXP de Precisão + Força)';
            }

            case Modules.AttackStyle.Shared: {
                return 'Compartilhado (EXP de Precisão + Força + Defesa)';
            }

            case Modules.AttackStyle.Hack: {
                return 'Golpe Pesado (EXP de Força + Defesa)';
            }

            case Modules.AttackStyle.Chop: {
                return 'Talho (EXP de Precisão + Defesa)';
            }

            case Modules.AttackStyle.Accurate: {
                return 'Preciso (Precisão aumentada)';
            }

            case Modules.AttackStyle.Fast: {
                return 'Rápido (Velocidade aumentada)';
            }

            case Modules.AttackStyle.Focused: {
                return 'Focado (Dano aumentado)';
            }

            case Modules.AttackStyle.LongRange: {
                return 'Longo Alcance';
            }
        }

        return 'Reporte este erro se estiver vendo esta mensagem.';
    }

    private getCombatClassName(combatClass: CombatClass = 'warrior'): string {
        switch (combatClass) {
            case 'mage': {
                return 'Mago';
            }

            case 'archer': {
                return 'Arqueiro';
            }

            case 'warrior':
            default: {
                return 'Guerreiro';
            }
        }
    }

    /**
     * Callback for when we click on an equipment slot.
     * @param callback Contains the slot type we are selecting.
     */

    public onUnequip(callback: UnequipCallback): void {
        this.unequipCallback = callback;
    }

    /**
     * Callback for when we click on an attack style.
     * @param callback Contains the attack style we are selecting.
     */

    public onStyle(callback: StyleCallback): void {
        this.styleCallback = callback;
    }

    /**
     * Callback for when the player presses the pickup button.
     */

    public onPickup(callback: () => void): void {
        this.pickupCallback = callback;
    }
}
