import type Player from '../entity/character/player/player';
import type Entity from '../entity/entity';

type EffectAnchor = 'self' | 'target' | 'both';
type EffectTheme =
    | 'slash'
    | 'heavy'
    | 'iron'
    | 'taunt'
    | 'bolt'
    | 'fire'
    | 'heal'
    | 'frost'
    | 'arrow'
    | 'charged-arrow'
    | 'wind'
    | 'slow-arrow';
type TrailTheme = 'blade' | 'impact' | 'magic' | 'fire' | 'frost' | 'arrow' | 'charged-arrow';

interface SkillEffectInfo {
    anchor: EffectAnchor;
    theme: EffectTheme;
    trail?: TrailTheme;
}

const SkillEffects: Record<string, SkillEffectInfo> = {
    slash: { anchor: 'target', theme: 'slash', trail: 'blade' },
    powerstrike: { anchor: 'target', theme: 'heavy', trail: 'impact' },
    ironbody: { anchor: 'self', theme: 'iron' },
    taunt: { anchor: 'both', theme: 'taunt' },
    arrowshot: { anchor: 'target', theme: 'arrow', trail: 'arrow' },
    powershot: { anchor: 'target', theme: 'charged-arrow', trail: 'charged-arrow' },
    hunterstep: { anchor: 'self', theme: 'wind' },
    slowarrow: { anchor: 'target', theme: 'slow-arrow', trail: 'frost' },
    magicbolt: { anchor: 'target', theme: 'bolt', trail: 'magic' },
    fireball: { anchor: 'target', theme: 'fire', trail: 'fire' },
    heal: { anchor: 'self', theme: 'heal' },
    frost: { anchor: 'target', theme: 'frost', trail: 'frost' }
};

export default class SkillEffectsController {
    private layer: HTMLElement;

    public constructor(private player: Player) {
        this.layer = this.getLayer();
    }

    public play(key: string): void {
        let effect = SkillEffects[key];

        if (!effect) return;

        let target = this.player.target || undefined;

        if (effect.trail && target) this.createTrail(this.player, target, effect.trail);

        switch (effect.anchor) {
            case 'self': {
                this.createPulse(this.player, effect.theme);
                break;
            }

            case 'target': {
                this.createPulse(target || this.player, effect.theme);
                break;
            }

            case 'both': {
                this.createPulse(this.player, effect.theme);
                this.createPulse(target || this.player, effect.theme);
                break;
            }
        }
    }

    private createPulse(entity: Entity, theme: EffectTheme): void {
        let pulse = document.createElement('div'),
            position = this.getScreenPosition(entity);

        pulse.classList.add('skill-effect-pulse', `skill-effect-${theme}`);
        pulse.style.left = `${position.x}px`;
        pulse.style.top = `${position.y}px`;

        this.layer.append(pulse);
        pulse.addEventListener('animationend', () => pulse.remove(), { once: true });
    }

    private createTrail(source: Entity, target: Entity, theme: TrailTheme): void {
        let trail = document.createElement('div'),
            sourcePosition = this.getScreenPosition(source),
            targetPosition = this.getScreenPosition(target),
            deltaX = targetPosition.x - sourcePosition.x,
            deltaY = targetPosition.y - sourcePosition.y,
            distance = Math.hypot(deltaX, deltaY),
            angle = Math.atan2(deltaY, deltaX);

        trail.classList.add('skill-effect-trail', `skill-effect-trail-${theme}`);
        trail.style.left = `${sourcePosition.x}px`;
        trail.style.top = `${sourcePosition.y}px`;
        trail.style.width = `${Math.max(distance, 18)}px`;
        trail.style.transform = `rotate(${angle}rad)`;

        this.layer.append(trail);
        trail.addEventListener('animationend', () => trail.remove(), { once: true });
    }

    private getScreenPosition(entity: Entity): { x: number; y: number } {
        let { camera } = this.player.game.renderer,
            tileSize = this.player.game.map.tileSize,
            x = (entity.x - camera.x + tileSize / 2) * camera.zoomFactor,
            y = (entity.y - camera.y + tileSize / 2) * camera.zoomFactor;

        return { x, y };
    }

    private getLayer(): HTMLElement {
        let existing = document.querySelector<HTMLElement>('#skill-effects-layer');

        if (existing) return existing;

        let layer = document.createElement('div');

        layer.id = 'skill-effects-layer';
        document.querySelector('#border')?.append(layer);

        return layer;
    }
}
