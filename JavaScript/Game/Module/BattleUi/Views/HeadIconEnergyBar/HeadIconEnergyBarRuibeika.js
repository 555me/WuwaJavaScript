"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HeadIconEnergyBarRuibeika = void 0;
const UE = require("ue"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    SpecialEnergyBarRuibeika_1 = require("../SpecialEnergy/Role/SpecialEnergyBarRuibeika"),
    HeadIconEnergyBarBase_1 = require("./HeadIconEnergyBarBase");
class HeadIconEnergyBarRuibeika extends HeadIconEnergyBarBase_1.HeadIconEnergyBarBase {
    constructor() {
        super(...arguments), this._ii = 0, this.DP_ = !1, this._Xp = []
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.uXp(this._Xp, 1, 0), await super.OnBeforeStartAsync()
    }
    uXp(t, e, i) {
        var r = this.GetItem(e),
            s = this.GetItem(i),
            e = this.Config.GetParamsAt(0),
            a = null !== e ? e : 9;
        for (let e = 0; e < a; e++) {
            var n = 0 === e ? r.GetOwner() : LguiUtil_1.LguiUtil.DuplicateActor(r.GetOwner(), s),
                h = new SpecialEnergyBarRuibeika_1.SpecialEnergyBarRuibeikaDot;
            h.SkipDestroyActor = !0, h.Index = e, h.CreateByActorAsync(n), t.push(h)
        }
    }
    OnStart() {
        super.OnStart();
        for (let e = 3; e <= 6; ++e) this.InitTweenAnim(e);
        var e = i => (e, t) => {
            t && this.Owt(i)
        };
        this.ListenForTagAddOrRemoveChanged(-729811300, e(0)), this.ListenForTagAddOrRemoveChanged(-1803752494, e(1)), this.Owt(this.XYp(), !0)
    }
    OnBeforeShow() {
        this._ii = this.XYp(), super.OnBeforeShow(), this.Gdl(!0, !0)
    }
    XYp() {
        return this.TagComponent?.HasTag(-1803752494) ? 1 : 0
    }
    YYp() {
        return 0 === this._ii ? 4 : 3
    }
    zYp() {
        var e = this.YYp();
        this.StopTweenAnim(4 === e ? 3 : 4), this.PlayTweenAnim(e)
    }
    Owt(e, t = !1) {
        this._ii === e && !t || (this._ii = e, this.Gdl(!0, !0))
    }
    OnBarPercentChanged() {
        this.Gdl()
    }
    Gdl(t = !1, e = !1) {
        var i = this._Xp,
            r = this.PercentMachine.GetCurPercent() * i.length;
        for (let e = 0; e < i.length; ++e) i[e].SetVisible(e < r, 0 === this._ii, t);
        var s = 1 <= this.PercentMachine.GetCurPercent();
        this.GetItem(2)?.SetUIActive(s), (e || s && !this.DP_) && this.zYp(), this.DP_ = s
    }
}
exports.HeadIconEnergyBarRuibeika = HeadIconEnergyBarRuibeika;
//# sourceMappingURL=HeadIconEnergyBarRuibeika.js.map