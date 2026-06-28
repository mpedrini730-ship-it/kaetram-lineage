import Menu from './menu';

import {
    ClassAbilityProgression,
    ClassPassiveDetails,
    ClassPassives,
    ClassSkillProgression
} from '@kaetram/common/types/class-progression';
import { Modules } from '@kaetram/common/network';

import type Player from '../entity/character/player/player';
import type { CombatClass } from '@kaetram/common/types/combat-class';

const ClassNames: Record<CombatClass, string> = {
    warrior: 'Guerreiro',
    mage: 'Mago',
    archer: 'Arqueiro'
};

const AbilityInfo: Record<string, { name: string; description: string }> = {
    intimidate: {
        name: 'Intimidate',
        description: 'Pressao ofensiva corpo a corpo.'
    },
    thickskin: {
        name: 'Thick Skin',
        description: 'Defesa temporaria para sobreviver melhor.'
    },
    secretcalling: {
        name: 'Secret Calling',
        description: 'Pressao magica ofensiva.'
    },
    hotshot: {
        name: 'Hot Shot',
        description: 'Ataque fisico a distancia.'
    },
    run: {
        name: 'Run',
        description: 'Mobilidade temporaria.'
    },
    dualistsmark: {
        name: "Duelist's Mark",
        description: 'Aumento temporario de velocidade de ataque.'
    },
    awareness: {
        name: 'Awareness',
        description: 'Treinamento de percepcao.'
    },
    precognition: {
        name: 'Precognition',
        description: 'Instinto defensivo.'
    },
    slash: {
        name: 'Slash',
        description: 'Golpe rapido corpo a corpo.'
    },
    powerstrike: {
        name: 'Power Strike',
        description: 'Golpe pesado para dano fisico alto.'
    },
    ironbody: {
        name: 'Iron Body',
        description: 'Aumenta a resistencia por alguns segundos.'
    },
    taunt: {
        name: 'Taunt',
        description: 'Provoca o alvo com efeito de terror.'
    },
    magicbolt: {
        name: 'Magic Bolt',
        description: 'Disparo magico rapido contra o alvo.'
    },
    fireball: {
        name: 'Fireball',
        description: 'Bola de fogo com dano magico e area curta.'
    },
    heal: {
        name: 'Heal',
        description: 'Recupera vida do personagem.'
    },
    frost: {
        name: 'Frost',
        description: 'Magia gelida que reduz movimento do alvo.'
    },
    arrowshot: {
        name: 'Arrow Shot',
        description: 'Disparo rapido com arco.'
    },
    powershot: {
        name: 'Power Shot',
        description: 'Disparo forte com arco.'
    },
    hunterstep: {
        name: 'Hunter Step',
        description: 'Aumenta mobilidade por alguns segundos.'
    },
    slowarrow: {
        name: 'Slow Arrow',
        description: 'Flecha gelida que reduz movimento do alvo.'
    }
};

const PassiveIconKeys: Record<string, string> = {
    Vitality: 'vitality',
    'Heavy Armor Mastery': 'heavy-armor-mastery',
    'Melee Training': 'melee-training',
    'Shield Defense': 'shield-defense',
    'Mana Control': 'mana-control',
    'Robe Mastery': 'robe-mastery',
    'Spell Power': 'spell-power',
    'Magic Recovery': 'magic-recovery',
    'Bow Mastery': 'bow-mastery',
    'Critical Eye': 'critical-eye',
    'Light Armor Mastery': 'light-armor-mastery',
    'Hunter Movement': 'hunter-movement'
};

export default class ClassSkills extends Menu {
    public override identifier: number = Modules.Interfaces.Spells;

    private className: HTMLElement = document.querySelector('#class-skills-class')!;
    private activeList: HTMLUListElement = document.querySelector('#class-skills-active')!;
    private passiveList: HTMLUListElement = document.querySelector('#class-skills-passive')!;
    private progressionList: HTMLUListElement = document.querySelector(
        '#class-skills-progression'
    )!;

    public constructor(private player: Player) {
        super('#class-skills', '#close-class-skills', '#achievements-button');
    }

    public override show(): void {
        this.synchronize();
        super.show();
    }

    public override synchronize(): void {
        let combatClass = this.player.combatClass || 'warrior';

        this.className.textContent = ClassNames[combatClass];
        this.renderActiveSkills(combatClass);
        this.renderPassives(combatClass);
        this.renderProgression(combatClass);
    }

    private renderActiveSkills(combatClass: CombatClass): void {
        this.activeList.textContent = '';

        let abilities = Object.values(this.player.abilities).filter(
            (ability) => ability.type === Modules.AbilityType.Active
        );

        if (abilities.length === 0) {
            this.activeList.append(this.createEmpty('Nenhuma habilidade ativa carregada.'));
            return;
        }

        for (let ability of abilities) {
            let info = AbilityInfo[ability.key] || {
                    name: ability.key,
                    description: 'Skill ativa disponivel.'
                },
                element = document.createElement('li'),
                icon = document.createElement('div'),
                details = document.createElement('div'),
                name = document.createElement('strong'),
                description = document.createElement('span'),
                meta = document.createElement('small'),
                inHotbar = !!document.querySelector(`.quickslot-icon-${ability.key}`),
                progression = this.getAbilityProgression(combatClass, ability.key);

            element.classList.add('class-skill-row');
            icon.classList.add('class-skill-icon', `quickslot-icon-${ability.key}`);
            details.classList.add('class-skill-details');

            name.textContent = info.name;
            description.textContent = info.description;
            meta.textContent = `Level ${ability.level} - ${
                inHotbar ? 'Na hotbar' : 'Fora da hotbar'
            } - ${progression}`;

            details.append(name, description, meta);
            element.append(icon, details);
            this.activeList.append(element);
        }
    }

    private renderPassives(combatClass: CombatClass): void {
        this.passiveList.textContent = '';

        for (let passive of ClassPassiveDetails[combatClass] || [])
            this.passiveList.append(this.createPassiveRow(passive));

        if (this.passiveList.children.length > 0) return;

        for (let passive of ClassPassives[combatClass])
            this.passiveList.append(
                this.createPassiveRow({
                    name: passive,
                    description: 'Passiva preparada para evolucao futura.',
                    status: 'prepared'
                })
            );
    }

    private renderProgression(combatClass: CombatClass): void {
        this.progressionList.textContent = '';

        for (let step of ClassSkillProgression[combatClass])
            this.progressionList.append(
                this.createProgressionRow(
                    step.level,
                    step.description,
                    this.player.level >= step.level
                )
            );
    }

    private getAbilityProgression(combatClass: CombatClass, key: string): string {
        let steps = (ClassAbilityProgression[combatClass] || []).filter((step) => step.key === key),
            unlocked = steps.filter((step) => this.player.level >= step.level).pop(),
            next = steps.find((step) => this.player.level < step.level);

        if (unlocked) return `${unlocked.name}: ${unlocked.description} Desbloqueado`;
        if (next) return `${next.name}: ${next.description} Bloqueado ate o level ${next.level}`;

        return 'Habilidade inicial';
    }

    private createPassiveRow(passive: {
        name: string;
        description: string;
        status: 'active' | 'active-limited' | 'prepared';
    }): HTMLLIElement {
        let element = document.createElement('li'),
            icon = document.createElement('div'),
            details = document.createElement('div'),
            strong = document.createElement('strong'),
            span = document.createElement('span'),
            status = document.createElement('small'),
            iconKey = PassiveIconKeys[passive.name] || 'prepared';

        element.classList.add('class-skill-row', 'class-passive-row');
        icon.classList.add('class-skill-icon', 'class-passive-icon', `class-passive-icon-${iconKey}`);
        details.classList.add('class-skill-details');

        strong.textContent = passive.name;
        span.textContent = passive.description;
        status.textContent = this.getPassiveStatus(passive.status);
        status.classList.add(`class-passive-status-${passive.status}`);

        details.append(strong, span, status);
        element.append(icon, details);

        return element;
    }

    private createProgressionRow(
        level: number,
        description: string,
        unlocked: boolean
    ): HTMLLIElement {
        let element = document.createElement('li'),
            header = document.createElement('div'),
            title = document.createElement('strong'),
            badge = document.createElement('small'),
            span = document.createElement('span');

        element.classList.add('class-skill-progression-row');
        element.classList.add(unlocked ? 'class-progression-unlocked' : 'class-progression-locked');
        header.classList.add('class-progression-header');
        badge.classList.add('class-progression-badge');

        title.textContent = `Level ${level}`;
        badge.textContent = unlocked ? 'Desbloqueado' : 'Bloqueado';
        span.textContent = description;

        header.append(title, badge);
        element.append(header, span);

        return element;
    }

    private getPassiveStatus(status: 'active' | 'active-limited' | 'prepared'): string {
        if (status === 'active' || status === 'active-limited') return 'Ativa';

        return 'Preparada';
    }

    private createEmpty(message: string): HTMLLIElement {
        let element = document.createElement('li');

        element.classList.add('class-skill-empty');
        element.textContent = message;

        return element;
    }
}
