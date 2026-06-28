export const CombatClasses = ['warrior', 'mage', 'archer'] as const;

export type CombatClass = (typeof CombatClasses)[number];

export const DefaultCombatClass: CombatClass = 'warrior';

export function isCombatClass(value: unknown): value is CombatClass {
    return typeof value === 'string' && CombatClasses.includes(value as CombatClass);
}

export function normalizeCombatClass(value: unknown): CombatClass {
    return isCombatClass(value) ? value : DefaultCombatClass;
}
