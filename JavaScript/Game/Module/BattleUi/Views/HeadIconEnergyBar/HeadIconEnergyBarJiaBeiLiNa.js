"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HeadIconEnergyBarJiaBeiLiNa = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../../Core/Common/Time"),
    HeadIconEnergyBarBase_1 = require("./HeadIconEnergyBarBase");
class HeadIconEnergyBarJiaBeiLiNa extends HeadIconEnergyBarBase_1.HeadIconEnergyBarBase {
    constructor() {
        super(...arguments), this.rdt = 0, this.sB1 = 0, this.DP_ = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ]
    }
    OnStart() {
        super.OnStart(), this.InitTweenAnim(6), this.InitTweenAnim(5), this.InitTweenAnim(7), this.rdt = this
            .PercentMachine.GetCurPercent(), this.Gdl(!0)
    }
    OnTargetPercentChanged() {
        var e = this.PercentMachine.GetTargetPercent();
        e > this.rdt && this.aB1(), this.rdt = e
    }
    OnBarPercentChanged() {
        this.Gdl()
    }
    Gdl(e = !1) {
        var t = this.PercentMachine.GetCurPercent();
        this.GetSprite(1)
            ?.SetFillAmount(t), this.GetItem(2)
            ?.SetAnchorOffsetX(116 * (t - .5)), this.hB1(1 <= t, e)
    }
    aB1() {
        var e;
        !this.PlayIncreaseEffect || (e = Time_1.Time.NowSeconds) <= this.sB1 || (this.sB1 = e + this.Config
            .EffectCd, this.PlayTweenAnim(7))
    }
    hB1(e, t = !1) {
        this.DP_ === e && !t || (this.DP_ = e, this.DP_ ? (this.StopTweenAnim(5), this.PlayTweenAnim(6)) : (this
            .StopTweenAnim(6), this.PlayTweenAnim(5)))
    }
}
exports.HeadIconEnergyBarJiaBeiLiNa = HeadIconEnergyBarJiaBeiLiNa;
//# sourceMappingURL=HeadIconEnergyBarJiaBeiLiNa.js.map
