"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaBattleFloatTips = void 0;
const UE = require("ue"),
    TickSystem_1 = require("../../../../../../Core/Tick/TickSystem"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    Time_1 = require("../../../../../../Core/Common/Time");
class PhantomArenaBattleFloatTips extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.Cce = -0, this.cJt = "", this.mJt = "", this.dJt = ""
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    OnTick(i) {
        TickSystem_1.TickSystem.IsPaused || (this.Cce += i * Time_1.Time.TimeDilation / 1e3, this.PYt(), this
            .SetExtraText(this.mJt, this.dJt, this.cJt))
    }
    PYt() {
        var i = this.Cce,
            e = Math.floor(i % TimeUtil_1.TimeUtil.Hour / TimeUtil_1.TimeUtil.Minute),
            e = (this.mJt = (e < 10 ? "0" : "") + e, Math.floor(i % TimeUtil_1.TimeUtil.Minute)),
            e = (this.dJt = (e < 10 ? "0" : "") + e, Math.floor(100 * (i - Math.floor(i))));
        this.cJt = (e < 10 ? "0" : "") + e
    }
    SetExtraText(i, e, t) {
        this.GetText(1)
            ?.SetText(i + `:${e}:` + t)
    }
}
exports.PhantomArenaBattleFloatTips = PhantomArenaBattleFloatTips;
//# sourceMappingURL=PhantomArenaBattleTimeCountTips.js.map
