"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SunSpiritActionTicker = void 0;
const TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
GameplayActionTicker_1 = require("../../../Common/GameplayAction/GameplayActionTicker");
class SunSpiritActionTicker extends GameplayActionTicker_1.GameplayActionTicker
{

    constructor()
    {

        super(...arguments);
        this.Y4f = void 0
    }
    PushAction(i)
    {

        super.PushAction(i), 0 < this.ActionList.length && !this.Y4f && (this.Y4f = TimerSystem_1.TimerSystem.Forever(i =>
        {

            this.TickAction(i)
        }, TimerSystem_1.MIN_TIME))
    }
    TickAction(i)
    {

        super.TickAction(i);
        this.ActionList.length <= 0 && (this.Y4f?.Remove(); this.Y4f = void 0)
    }
    Clear()
    {

        super.Clear();
        this.Y4f?.Remove();
        this.Y4f = void 0
    }
}
exports.SunSpiritActionTicker = SunSpiritActionTicker;
//# sourceMappingURL=SunSpiritActionTicker.js.map
