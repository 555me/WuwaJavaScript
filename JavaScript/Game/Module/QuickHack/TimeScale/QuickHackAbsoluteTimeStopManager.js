"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackAbsoluteTimeStopManager = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
SkillUtils_1 = require("../../../NewWorld/Character/Common/Component/Skill/SkillUtils");
class QuickHackAbsoluteTimeStopManager
{

    constructor()
    {

        this._vp = 0;
        this.TDe = void 0
    }
    BeginTimeScale(i, t)
    {

        var e;
        s = i.TimeScaleDuration;
        s <= 0 || 1 <= (i = i.TimeDilation) || (this._vp = t; e = s * MathUtils_1.MathUtils.MillisecondToSecond, SkillUtils_1.SkillUtils.BeginAbsoluteTimeStop(t, e, !0, i), SkillUtils_1.SkillUtils.BeginTimeStopRequest(t, e); this.TDe = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {

            this.TDe = void 0;
            this.pvp()
        }, s))
    }
    EndTimeScale()
    {

        this.TDe?.Remove();
        this.TDe = void 0;
        this.pvp()
    }
    pvp()
    {

        0 !== this._vp && (SkillUtils_1.SkillUtils.EndAbsoluteTimeStop(this._vp), SkillUtils_1.SkillUtils.EndTimeStopRequest(this._vp))
    }
}
exports.QuickHackAbsoluteTimeStopManager = QuickHackAbsoluteTimeStopManager;
//# sourceMappingURL=QuickHackAbsoluteTimeStopManager.js.map
