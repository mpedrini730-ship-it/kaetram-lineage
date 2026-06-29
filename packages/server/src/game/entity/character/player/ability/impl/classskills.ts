import Ability from '../ability';

import { Modules } from '@kaetram/common/network';
import { getClassAbilityProgressionBonus } from '@kaetram/common/types/class-progression';

import type Player from '../../player';

type AbilityHitOptions = Parameters<Player['combat']['useAbilityHit']>[0];
type ArcherProjectileSkill = 'arrowshot' | 'powershot' | 'slowarrow';

const ArcherProjectileSkills = new Set<string>(['arrowshot', 'powershot', 'slowarrow']);

class ClassSkill extends Ability {
    public constructor(
        key: string,
        protected abilityLevel: number,
        quickSlot = -1
    ) {
        super(key, abilityLevel, quickSlot);
    }

    protected hasTarget(player: Player): boolean {
        if (player.hasTarget()) return true;

        player.notify('misc:NEED_COMBAT');

        return false;
    }

    protected hasBowAndArrows(player: Player, key: ArcherProjectileSkill): boolean {
        if (!ArcherProjectileSkills.has(key)) return true;

        if (!player.isArcher()) {
            player.notify('Você precisa equipar um arco.');
            return false;
        }

        if (player.hasArrows()) return true;

        player.notify('misc:NO_ARROWS');

        return false;
    }

    protected hit(player: Player, options: AbilityHitOptions): boolean {
        if (!this.hasTarget(player)) return false;

        if (!super.activate(player)) return false;

        if (!player.combat.useAbilityHit(options)) {
            player.notify('misc:NEED_COMBAT');
            return false;
        }

        return true;
    }

    protected damageMultiplier(player: Player): number {
        return getClassAbilityProgressionBonus(
            player.combatClass,
            this.key,
            player.level
        ).damageMultiplier;
    }

    protected healingMultiplier(player: Player): number {
        return getClassAbilityProgressionBonus(
            player.combatClass,
            this.key,
            player.level
        ).healingMultiplier;
    }
}

export class Slash extends ClassSkill {
    public constructor(level: number, quickSlot = -1) {
        super('slash', level, quickSlot);
    }

    public override activate(player: Player): boolean {
        return this.hit(player, {
            multiplier: (1.1 + this.abilityLevel * 0.05) * this.damageMultiplier(player),
            range: 1,
            attackStyle: Modules.AttackStyle.Slash
        });
    }
}

export class PowerStrike extends ClassSkill {
    public constructor(level: number, quickSlot = -1) {
        super('powerstrike', level, quickSlot);
    }

    public override activate(player: Player): boolean {
        return this.hit(player, {
            multiplier: (1.45 + this.abilityLevel * 0.1) * this.damageMultiplier(player),
            range: 1,
            attackStyle: Modules.AttackStyle.Crush
        });
    }
}

export class IronBody extends ClassSkill {
    public constructor(level: number, quickSlot = -1) {
        super('ironbody', level, quickSlot);

        this.onDeactivate((player: Player) => player.status.remove(Modules.Effects.ThickSkin));
    }

    public override activate(player: Player): boolean {
        if (!super.activate(player)) return false;

        player.status.add(Modules.Effects.ThickSkin);

        return true;
    }
}

export class Taunt extends ClassSkill {
    public constructor(level: number, quickSlot = -1) {
        super('taunt', level, quickSlot);
    }

    public override activate(player: Player): boolean {
        return this.hit(player, {
            multiplier: 0.5 * this.damageMultiplier(player),
            range: 4,
            hitType: Modules.Hits.Terror
        });
    }
}

export class MagicBolt extends ClassSkill {
    public constructor(level: number, quickSlot = -1) {
        super('magicbolt', level, quickSlot);
    }

    public override activate(player: Player): boolean {
        return this.hit(player, {
            multiplier: (1.15 + this.abilityLevel * 0.08) * this.damageMultiplier(player),
            range: 7,
            magic: true,
            attackStyle: Modules.AttackStyle.Focused
        });
    }
}

export class Fireball extends ClassSkill {
    public constructor(level: number, quickSlot = -1) {
        super('fireball', level, quickSlot);
    }

    public override activate(player: Player): boolean {
        return this.hit(player, {
            multiplier: (1.3 + this.abilityLevel * 0.1) * this.damageMultiplier(player),
            range: 7,
            aoe: 1,
            hitType: Modules.Hits.Burning,
            magic: true,
            attackStyle: Modules.AttackStyle.Focused
        });
    }
}

export class Heal extends ClassSkill {
    public constructor(level: number, quickSlot = -1) {
        super('heal', level, quickSlot);
    }

    public override activate(player: Player): boolean {
        if (!super.activate(player)) return false;

        player.heal(
            Math.floor((18 + this.abilityLevel * 7) * this.healingMultiplier(player)),
            'hitpoints'
        );

        return true;
    }
}

export class Frost extends ClassSkill {
    public constructor(level: number, quickSlot = -1) {
        super('frost', level, quickSlot);
    }

    public override activate(player: Player): boolean {
        return this.hit(player, {
            multiplier: (0.9 + this.abilityLevel * 0.05) * this.damageMultiplier(player),
            range: 7,
            hitType: Modules.Hits.Freezing,
            magic: true,
            attackStyle: Modules.AttackStyle.Focused
        });
    }
}

export class ArrowShot extends ClassSkill {
    public constructor(level: number, quickSlot = -1) {
        super('arrowshot', level, quickSlot);
    }

    public override activate(player: Player): boolean {
        if (!this.hasBowAndArrows(player, 'arrowshot')) return false;

        return this.hit(player, {
            multiplier: (1.1 + this.abilityLevel * 0.06) * this.damageMultiplier(player),
            range: 7,
            archery: true,
            attackStyle: Modules.AttackStyle.Accurate
        });
    }
}

export class PowerShot extends ClassSkill {
    public constructor(level: number, quickSlot = -1) {
        super('powershot', level, quickSlot);
    }

    public override activate(player: Player): boolean {
        if (!this.hasBowAndArrows(player, 'powershot')) return false;

        return this.hit(player, {
            multiplier: (1.5 + this.abilityLevel * 0.1) * this.damageMultiplier(player),
            range: 7,
            archery: true,
            attackStyle: Modules.AttackStyle.Accurate
        });
    }
}

export class HunterStep extends ClassSkill {
    public constructor(level: number, quickSlot = -1) {
        super('hunterstep', level, quickSlot);

        this.onDeactivate((player: Player) => player.setRunning(false));
    }

    public override activate(player: Player): boolean {
        if (!super.activate(player)) return false;

        player.setRunning(true);

        return true;
    }
}

export class SlowArrow extends ClassSkill {
    public constructor(level: number, quickSlot = -1) {
        super('slowarrow', level, quickSlot);
    }

    public override activate(player: Player): boolean {
        if (!this.hasBowAndArrows(player, 'slowarrow')) return false;

        return this.hit(player, {
            multiplier: (0.85 + this.abilityLevel * 0.05) * this.damageMultiplier(player),
            range: 7,
            hitType: Modules.Hits.Freezing,
            archery: true,
            attackStyle: Modules.AttackStyle.Accurate
        });
    }
}
