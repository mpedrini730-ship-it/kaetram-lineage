import { Modules } from '@kaetram/common/network';

import type { Plugin } from '.';
import type Player from '@kaetram/server/src/game/entity/character/player/player';

export default class HotSauce implements Plugin {
    public onUse(player: Player): boolean {
        if (player.status.has(Modules.Effects.HotSauce)) {
            player.notify('Melhor não beber outra dessas agora...');
            return false;
        }

        player.notify('Você sente uma onda intensa de adrenalina e parece capaz de correr sem parar.');

        // Update the hot sauce effect.
        player.setRunning(false, true);

        setTimeout(() => {
            player.setRunning(false, false);
            player.notify('O efeito do molho ardente acabou.');
        }, 15_000);

        return true;
    }
}
