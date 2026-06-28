import Menu from './menu';

import {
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
    }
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
        this.renderActiveSkills();
        this.renderPassives(combatClass);
        this.renderProgression(combatClass);
    }

    private renderActiveSkills(): void {
        this.activeList.textContent = '';

        let abilities = Object.values(this.player.abilities).filter(
            (ability) => ability.type === Modules.AbilityType.Active
        );

        if (abilities.length === 0) {
            this.activeList.append(this.createEmpty('Nenhuma skill ativa carregada.'));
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
                inHotbar = !!document.querySelector(`.quickslot-icon-${ability.key}`);

            element.classList.add('class-skill-row');
            icon.classList.add('class-skill-icon', `quickslot-icon-${ability.key}`);
            details.classList.add('class-skill-details');

            name.textContent = info.name;
            description.textContent = info.description;
            meta.textContent = `Level ${ability.level} - ${inHotbar ? 'Na hotbar' : 'Fora da hotbar'}`;

            details.append(name, description, meta);
            element.append(icon, details);
            this.activeList.append(element);
        }
    }

    private renderPassives(combatClass: CombatClass): void {
        this.passiveList.textContent = '';

        for (let passive of ClassPassives[combatClass])
            this.passiveList.append(this.createTextRow(passive, 'Preparada'));
    }

    private renderProgression(combatClass: CombatClass): void {
        this.progressionList.textContent = '';

        for (let step of ClassSkillProgression[combatClass])
            this.progressionList.append(
                this.createTextRow(`Level ${step.level}`, `${step.description} - Futuro`)
            );
    }

    private createTextRow(title: string, description: string): HTMLLIElement {
        let element = document.createElement('li'),
            strong = document.createElement('strong'),
            span = document.createElement('span');

        element.classList.add('class-skill-text-row');
        strong.textContent = title;
        span.textContent = description;
        element.append(strong, span);

        return element;
    }

    private createEmpty(message: string): HTMLLIElement {
        let element = document.createElement('li');

        element.classList.add('class-skill-empty');
        element.textContent = message;

        return element;
    }
}
