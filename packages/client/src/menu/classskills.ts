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
        name: 'Intimidação',
        description: 'Pressão ofensiva corpo a corpo.'
    },
    thickskin: {
        name: 'Pele Grossa',
        description: 'Defesa temporária para sobreviver melhor.'
    },
    secretcalling: {
        name: 'Chamado Secreto',
        description: 'Pressão mágica ofensiva.'
    },
    hotshot: {
        name: 'Disparo Ardente',
        description: 'Ataque físico à distância.'
    },
    run: {
        name: 'Corrida',
        description: 'Mobilidade temporária.'
    },
    dualistsmark: {
        name: 'Marca do Duelista',
        description: 'Aumento temporário de velocidade de ataque.'
    },
    awareness: {
        name: 'Percepção',
        description: 'Treinamento de percepção.'
    },
    precognition: {
        name: 'Precognição',
        description: 'Instinto defensivo.'
    },
    slash: {
        name: 'Corte',
        description: 'Golpe rápido corpo a corpo.'
    },
    powerstrike: {
        name: 'Golpe Poderoso',
        description: 'Golpe pesado para dano físico alto.'
    },
    ironbody: {
        name: 'Corpo de Ferro',
        description: 'Aumenta a resistência por alguns segundos.'
    },
    taunt: {
        name: 'Provocar',
        description: 'Provoca o alvo com efeito de terror.'
    },
    magicbolt: {
        name: 'Projétil Mágico',
        description: 'Disparo mágico rápido contra o alvo.'
    },
    fireball: {
        name: 'Bola de Fogo',
        description: 'Bola de fogo com dano mágico e área curta.'
    },
    heal: {
        name: 'Cura',
        description: 'Recupera vida do personagem.'
    },
    frost: {
        name: 'Geada',
        description: 'Magia gélida que reduz movimento do alvo.'
    },
    arrowshot: {
        name: 'Disparo de Flecha',
        description: 'Disparo rápido com arco.'
    },
    powershot: {
        name: 'Disparo Poderoso',
        description: 'Disparo forte com arco.'
    },
    hunterstep: {
        name: 'Passo do Caçador',
        description: 'Aumenta mobilidade por alguns segundos.'
    },
    slowarrow: {
        name: 'Flecha Lenta',
        description: 'Flecha gélida que reduz movimento do alvo.'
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
                    description: 'Habilidade ativa disponível.'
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
            meta.textContent = `Nível ${ability.level} - ${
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
                    description: 'Passiva preparada para evolução futura.',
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
        if (next) return `${next.name}: ${next.description} Bloqueado até o nível ${next.level}`;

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

        title.textContent = `Nível ${level}`;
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
