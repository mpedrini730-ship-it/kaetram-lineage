import Quest from '../quest';
import Data from '../../../../../../../data/quests/firststeps.json';

export default class FirstSteps extends Quest {
    public constructor(key: string) {
        super(key, Data);
    }
}
