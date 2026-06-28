import awareness from './awareness';
import {
    ArrowShot,
    Fireball,
    Frost,
    Heal,
    HunterStep,
    IronBody,
    MagicBolt,
    PowerShot,
    PowerStrike,
    Slash,
    SlowArrow,
    Taunt
} from './classskills';
import dualistsmark from './dualistsmark';
import hotshot from './hotshot';
import intimidate from './intimidate';
import precognition from './precognition';
import run from './run';
import secretcalling from './secretcalling';
import thickskin from './thickskin';

export default {
    intimidate,
    run,
    awareness,
    dualistsmark,
    hotshot,
    thickskin,
    precognition,
    secretcalling,
    slash: Slash,
    powerstrike: PowerStrike,
    ironbody: IronBody,
    taunt: Taunt,
    magicbolt: MagicBolt,
    fireball: Fireball,
    heal: Heal,
    frost: Frost,
    arrowshot: ArrowShot,
    powershot: PowerShot,
    hunterstep: HunterStep,
    slowarrow: SlowArrow
};
