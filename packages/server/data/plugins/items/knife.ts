import { Modules } from '@kaetram/common/network';

import type { Plugin } from '.';
import type Player from '@kaetram/server/src/game/entity/character/player/player';

export default class Knife implements Plugin {
    public onUse(player: Player): boolean {
        if (player.inCombat()) {
            player.notify('Você não pode abrir o menu de entalhe enquanto está em combate.');
            return false;
        }

        player.world.crafting.open(player, Modules.Skills.Fletching);

        return true;
    }
}
