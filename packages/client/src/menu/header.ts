import { Modules } from '@kaetram/common/network';

import type Player from '../entity/character/player/player';

interface BuffInfo {
    name: string;
    description: string;
    duration: number;
    iconClass: string;
    feedbackClass: string;
}

const ActiveBuffs: Partial<Record<Modules.Effects, BuffInfo>> = {
    [Modules.Effects.ThickSkin]: {
        name: 'Iron Body',
        description: 'Defesa aumentada temporariamente.',
        duration: 18,
        iconClass: 'active-buff-ironbody',
        feedbackClass: 'active-buffs-metal-flash'
    },
    [Modules.Effects.Running]: {
        name: 'Hunter Step',
        description: 'Movimento aumentado temporariamente.',
        duration: 16,
        iconClass: 'active-buff-hunterstep',
        feedbackClass: 'active-buffs-wind-flash'
    },
    [Modules.Effects.DualistsMark]: {
        name: "Duelist's Mark",
        description: 'Velocidade de ataque aumentada temporariamente.',
        duration: 15,
        iconClass: 'active-buff-duelistsmark',
        feedbackClass: 'active-buffs-metal-flash'
    }
};

/**
 * The header is the GUI on top of the screen that displays
 * the user's hitPoints, and exp bar. Every time there's
 * an update to the game's player, it gets relayed here.
 */

export default class Header {
    // Containers used for dimension calculations.
    private health: HTMLElement = document.querySelector('#health')!; // The health bar container element
    private mana: HTMLElement = document.querySelector('#mana')!; // The mana bar container element
    private experience: HTMLElement = document.querySelector('#experience')!;
    private activeBuffs: HTMLElement = document.querySelector('#active-buffs')!;

    // Masks used to display remaining hit points and mana.
    private healthMask: HTMLElement = document.querySelector('#health-mask')!; // The red element within the health bar.
    private manaMask: HTMLElement = document.querySelector('#mana-mask')!;
    private experienceMask: HTMLElement = document.querySelector('#experience-mask')!;

    // Text properties for the health and mana bars.
    private healthText: HTMLElement = this.health.querySelector('.health-text')!; // Numerical value of the health bar.
    private manaText: HTMLElement = this.mana.querySelector('.mana-text')!;
    private experienceText: HTMLElement = this.experience.querySelector('.experience-text')!;
    private buffIntervals = new Map<Modules.Effects, number>();

    public constructor(private player: Player) {
        this.player.onHitPoints(this.handleHitPoints.bind(this));
        this.player.onMana(this.handleMana.bind(this));
        this.player.onPoison(this.handlePoison.bind(this));
        this.player.onSkill(this.handleExperience.bind(this));
        this.player.onEffect(this.handleEffect.bind(this));
    }

    /**
     * Updates the health bar on the game screen.
     * @param hitPoints Current hit points of the player.
     * @param maxHitPoints Maximum attainable hit points (used to calcualte percentages).
     * @param decrease Whether or not the hit points are decreasing.
     */

    private handleHitPoints(hitPoints: number, maxHitPoints: number, decrease?: boolean): void {
        this.setPoints(
            this.health,
            this.healthMask,
            this.healthText,
            hitPoints,
            maxHitPoints,
            decrease
        );
    }

    /**
     * Updates the mana bar on the game screen.
     * @param mana Current mana of the player.
     * @param maxMana Maximum attainable mana (used to calcualte percentages).
     */

    public handleMana(mana: number, maxMana: number): void {
        this.setPoints(this.mana, this.manaMask, this.manaText, mana, maxMana);
    }

    /**
     * Updates the poison status by changing the colour of the health bar.
     * @param status The current status of the player's poison.
     */

    public handlePoison(status: boolean): void {
        if (status) this.healthMask.classList.add('health-mask-poison');
        else this.healthMask.classList.remove('health-mask-poison');
    }

    /**
     * Updates the width of all the bars when the window is resized.
     */

    public resize(): void {
        this.handleHitPoints(this.player.hitPoints, this.player.maxHitPoints);
        this.handleMana(this.player.mana, this.player.maxMana);
        this.handleExperience();
    }

    private handleExperience(): void {
        let combatSkills = [
                Modules.Skills.Health,
                Modules.Skills.Accuracy,
                Modules.Skills.Strength,
                Modules.Skills.Defense,
                Modules.Skills.Archery,
                Modules.Skills.Magic
            ],
            loadedSkills = combatSkills
                .map((skill) => this.player.skills[skill])
                .filter((skill) => !!skill),
            percentage =
                loadedSkills.length > 0
                    ? loadedSkills.reduce((total, skill) => total + skill.percentage, 0) /
                      loadedSkills.length
                    : 0;

        this.experienceMask.style.width = `${Math.floor(
            this.experience.offsetWidth * percentage
        ).toString()}px`;

        this.experienceText.textContent = `XP ${Math.floor(percentage * 100)}%`;
    }

    private handleEffect(effect: Modules.Effects, active: boolean): void {
        if (!ActiveBuffs[effect]) return;

        if (active) this.addBuff(effect);
        else this.removeBuff(effect);
    }

    private addBuff(effect: Modules.Effects): void {
        let info = ActiveBuffs[effect]!;

        this.removeBuff(effect);

        let element = document.createElement('div'),
            icon = document.createElement('div'),
            time = document.createElement('span'),
            remaining = info.duration;

        element.classList.add('active-buff');
        element.dataset.effect = effect.toString();
        element.title = `${info.name} - ${info.description}`;
        icon.classList.add('active-buff-icon', info.iconClass);
        time.classList.add('active-buff-time', 'stroke');
        time.textContent = `${remaining}s`;

        element.append(icon, time);
        this.activeBuffs.append(element);
        this.flashBuffs(info.feedbackClass);

        this.buffIntervals.set(
            effect,
            window.setInterval(() => {
                remaining -= 1;
                time.textContent = `${Math.max(remaining, 0)}s`;

                if (remaining <= 0) this.removeBuff(effect);
            }, 1000)
        );
    }

    private removeBuff(effect: Modules.Effects): void {
        let interval = this.buffIntervals.get(effect),
            element = this.activeBuffs.querySelector(`[data-effect="${effect}"]`);

        if (interval) window.clearInterval(interval);

        this.buffIntervals.delete(effect);
        element?.remove();
    }

    private flashBuffs(className: string): void {
        this.activeBuffs.classList.add(className);

        window.setTimeout(() => this.activeBuffs.classList.remove(className), 420);
    }

    /**
     * Responsible for updating the width of the mask element to represent
     * the percentage of points remaining. The mask element uses the width
     * of the container element (since they're the same original width) to
     * calculate the percentage of points remaining.
     * @param element The element we are updating the width of.
     * @param maskElement Used to compare against the element's width.
     * @param textElement The text element we are adding the points info to.
     * @param points The points value we are updating the element with.
     * @param maxPoints The maximum points value.
     * @param decrease Whether or not the points value is decreasing.
     */

    private setPoints(
        element: HTMLElement,
        maskElement: HTMLElement,
        textElement: HTMLElement,
        points: number,
        maxPoints: number,
        decrease?: boolean
    ): void {
        let percentage = points / maxPoints;

        maskElement.style.width = `${Math.floor(element.offsetWidth * percentage).toString()}px`;

        textElement.textContent = `${points}/${maxPoints}`;

        if (decrease) this.flash();
    }

    /**
     * Temporarily replaces the mask of the health bar with the white version
     * and then quickly changes it back. This gives the illusion of the health
     * bar flashing white.
     */

    private flash(): void {
        this.healthMask.classList.add('health-mask-white');

        window.setTimeout(() => this.healthMask.classList.remove('health-mask-white'), 150);
    }
}
