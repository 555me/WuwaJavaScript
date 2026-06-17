"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
BATLLE_IDLE_TIME = 5e3;
class TsAnimNotifyFightStand extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.BattleIdleTime = BATLLE_IDLE_TIME
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(t, e)
    {

        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (t?.CharacterActorComponent?.Entity?.GetComponent(190))?.EnterBattleIdle(this.BattleIdleTime), !0
    }
    GetNotifyName()
    {

        return "设置战斗待机"
    }
}
exports.default = TsAnimNotifyFightStand;
//# sourceMappingURL=TsAnimNotifyFightStand.js.map
