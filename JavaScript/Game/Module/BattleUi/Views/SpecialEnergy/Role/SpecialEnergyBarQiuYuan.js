"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarQiuYuan = void 0;
const UE = require("ue"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot"),
    countDownTag = 868371950;
class SpecialEnergyBarQiuYuan extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.bzd = 0, this.Rdt = void 0, this.Rzd = void 0, this.wzd = 0, this.bst =
            void 0, this.p2a = 0, this.Lzd = !1, this.Pzd = (t, i) => {
                this.Azd(i)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIItem],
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
        super.OnInitData(), this.ListenForTagAddOrRemoveChanged(countDownTag, this.Pzd)
    }
    async OnBeforeStartAsync() {
        var t = [];
        t.push(this.InitBarItem()), await Promise.all(t)
    }
    async InitBarItem() {
        this.Rdt = new SpecialEnergyBarSlot_1.SpecialEnergyBarSlot, this.Rdt.InitData(this.RoleData, this
            .Config), this.Rdt.ForceHideBottomLine = !0, await this.Rdt.InitByActorAsync(this.GetItem(0)
            .GetOwner())
    }
    OnStart() {
        this.InitTweenAnim(5), this.InitTweenAnim(6), this.InitTweenAnim(7), this.InitTweenAnim(8), this
            .InitTweenAnim(9), this.InitTweenAnim(10), this.InitTweenAnim(11), this.InitTweenAnim(12), this
            .Rzd = this.GetTexture(1), this.RefreshBarPercent(!0), this.Azd(this.TagComponent.HasTag(
                countDownTag), !0), this.Dzd(0, !0)
    }
    OnBarPercentChanged() {
        this.RefreshBarPercent()
    }
    RefreshBarPercent(t = !1) {
        var i = this.PercentMachine.GetCurPercent(),
            i = Math.floor(3 * i);
        this.Uzd(i, t)
    }
    Uzd(t, i = !1) {
        if (t !== this.bzd || i) {
            var s = this.bzd;
            if (this.bzd = t, s > this.bzd)
                for (let t = this.bzd; t < s; t++) this.StopTweenAnim(5 + 2 * t), this.PlayTweenAnim(6 + 2 * t);
            else
                for (let t = s; t < this.bzd; t++) this.StopTweenAnim(6 + 2 * t), this.PlayTweenAnim(5 + 2 * t)
        }
    }
    Azd(t, i = !1) {
        this.Lzd === t && !i || (this.Lzd = t)
    }
    Dzd(t = 0, i = !1) {
        i ? (this.wzd = t, this.Rzd.SetFillAmount(t)) : this.wzd !== t && (this.Rzd.SetFillAmount(t), t <= 0 &&
            0 < this.wzd ? (this.StopTweenAnim(11), this.PlayTweenAnim(12)) : 0 < t && this.wzd <= 0 && (
                this.StopTweenAnim(12), this.PlayTweenAnim(11)), this.wzd = t)
    }
    Tick(t) {
        super.Tick(t), this.Rdt?.Tick(t), this.Lzd ? (this.bst && this.BuffComponent?.GetBuffByHandle(this
                .p2a) || this.tst(), this.bst && this.Dzd(this.bst.GetRemainDuration() / this.bst.Duration)) :
            this.Dzd(0)
    }
    tst() {
        this.Config?.BuffId ? (this.bst = this.BuffComponent?.GetBuffById(this.Config.BuffId), this.p2a = this
            .bst?.Handle ?? 0) : (this.bst = void 0, this.p2a = 0)
    }
}
exports.SpecialEnergyBarQiuYuan = SpecialEnergyBarQiuYuan;
//# sourceMappingURL=SpecialEnergyBarQiuYuan.js.map
