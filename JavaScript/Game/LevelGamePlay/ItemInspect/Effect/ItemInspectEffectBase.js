"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ItemInspectEffectBase = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
class ItemInspectEffectBase
{

    constructor()
    {

        this.OPt = void 0;
        this.Uxe = void 0
    }
    ExecuteEffect(t, e)
    {

        this.OPt = t;
        this.Uxe = e;
        e = t.DelayTime ?? 0;
        e <= 0 ? this.Execute(t) : TimerSystem_1.TimerSystem.Delay(() =>
        {

            this.Execute(t)
        }, e * MathUtils_1.MathUtils.SecondToMillisecond)
    }
    GetEffectType()
    {

        return this.OPt?.Type
    }
    FinishExecute(t)
    {

        this.Uxe?.(t, this)
    }
}
exports.ItemInspectEffectBase = ItemInspectEffectBase;
//# sourceMappingURL=ItemInspectEffectBase.js.map
