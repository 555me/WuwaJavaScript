"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarBuLing = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarBuLingSlot_1 = require("./SpecialEnergyBarBuLingSlot"),
    tagLeft = -1756217109,
    tagRight = 980520580,
    tagAll = -359492818,
    EFFECT_BASE_PERCENT = 17 / 41;
class SpecialEnergyBarBuLing extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.yTm = !1, this.STm = !1, this.MTm = !1, this.ac = 0, this.ETm = -1, this.Rdt =
            void 0, this.ITm = (t, i) => {
                this.yTm = i, this._Oe()
            }, this.TTm = (t, i) => {
                this.STm = i, this._Oe()
            }, this.bTm = (t, i) => {
                this.MTm = i, this._Oe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [3, UE.UIItem],
            [2, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem]
        ]
    }
    OnInitData() {
        super.OnInitData(), this.ListenForTagAddOrRemoveChanged(tagLeft, this.ITm), this
            .ListenForTagAddOrRemoveChanged(tagRight, this.TTm), this.ListenForTagAddOrRemoveChanged(tagAll,
                this.bTm)
    }
    async OnBeforeStartAsync() {
        var t = [];
        t.push(this.InitBarItem()), await Promise.all(t)
    }
    async InitBarItem() {
        this.Rdt = new SpecialEnergyBarBuLingSlot_1.SpecialEnergyBarBuLingSlot, this.Rdt.InitData(this.RoleData,
                this.Config), this.Rdt.ForceEffectBasePercent = EFFECT_BASE_PERCENT, this.Rdt
            .ForceHideBottomLine = !0, await this.Rdt.InitByActorAsync(this.GetItem(0)
                .GetOwner())
    }
    OnStart() {
        this.InitTweenAnim(7), this.InitTweenAnim(9), this.InitTweenAnim(8), this.InitTweenAnim(10), this
            .InitTweenAnim(11), this.InitTweenAnim(12), this.yTm = this.TagComponent?.HasTag(tagLeft) ?? !1,
            this.STm = this.TagComponent?.HasTag(tagRight) ?? !1, this.MTm = this.TagComponent?.HasTag(
            tagAll) ?? !1, this._Oe(!0)
    }
    _Oe(t = !1) {
        this.Rdt.SetState(this.yTm || this.MTm, this.STm || this.MTm);
        let i = 0;
        var s;
        this.MTm ? i = 3 : this.yTm ? i = 1 : this.STm && (i = 2), i === this.ac && !t || (s = this.ac, this
            .ac = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "卜灵能量条改变状态", ["state", i]),
            this.GetItem(1)
            ?.SetUIActive(0 === this.ac), this.GetItem(3)
            ?.SetUIActive(1 === this.ac), this.GetItem(2)
            ?.SetUIActive(2 === this.ac), this.GetItem(4)
            ?.SetUIActive(3 === this.ac), this.GetItem(5)
            ?.SetUIActive(this.yTm || this.MTm), this.GetItem(6)
            ?.SetUIActive(this.STm || this.MTm), t) || (0 === this.ac ? 3 === s ? this.PlayTweenAnimOnly(
            10) : 1 === s ? this.PlayTweenAnimOnly(11) : 2 === s && this.PlayTweenAnimOnly(12) : 3 === this
            .ac ? this.PlayTweenAnimOnly(9) : 1 === this.ac ? 0 === s && this.PlayTweenAnimOnly(7) : 2 ===
            this.ac && 0 === s && this.PlayTweenAnimOnly(8))
    }
    PlayTweenAnimOnly(t) {
        0 <= this.ETm && this.StopTweenAnim(this.ETm), this.ETm = t, this.PlayTweenAnim(t)
    }
    Tick(t) {
        super.Tick(t), this.Rdt?.Tick(t)
    }
}
exports.SpecialEnergyBarBuLing = SpecialEnergyBarBuLing;
//# sourceMappingURL=SpecialEnergyBarBuLing.js.map
