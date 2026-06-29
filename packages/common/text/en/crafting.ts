import { Modules } from '@kaetram/common/network';

export default {
    INVALID_LEVEL(type: Modules.Skills, level: number) {
        switch (type) {
            case Modules.Skills.Fletching: {
                return `Você precisa ser nível ${level} para entalhar isto.`;
            }

            case Modules.Skills.Chiseling:
            case Modules.Skills.Crafting: {
                return `Você precisa ser nível ${level} para criar isto.`;
            }

            case Modules.Skills.Cooking: {
                return `Você precisa ser nível ${level} para cozinhar isto.`;
            }

            case Modules.Skills.Smithing: {
                return `Você precisa ser nível ${level} para forjar isto.`;
            }

            case Modules.Skills.Smelting: {
                return `Você precisa ser nível ${level} para fundir isto.`;
            }

            case Modules.Skills.Alchemy: {
                return `Você precisa ser nível ${level} para preparar isto.`;
            }

            default: {
                return 'INVALID_LEVEL() NOT IMPLEMENTED';
            }
        }
    }
};
