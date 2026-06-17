"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarThunder = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot"),
    SpecialEnergyBarThunderOverload_1 = require("./SpecialEnergyBarThunderOverload"),
    OVERLOAD_CONFIG_ID = 130901,
    OverloadTagId = -1180891051;
class SpecialEnergyBarThunder extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.wav = void 0, this.Rdt = void 0, this.bav = void 0, this.DP_ = !1, this._ii =
            0, this.Pav = (t, e) => {
                this.Owt(e ? 1 : 0)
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
            [7, UE.UIItem]
        ]
    }
    OnInitData() {
        this.wav = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(
            OVERLOAD_CONFIG_ID)
    }
    AddEvents() {
        super.AddEvents(), this.ListenForTagAddOrRemoveChanged(OverloadTagId, this.Pav)
    }
    async OnBeforeStartAsync() {
        var t = [];
        t.push(this.YiC()), t.push(this.Aav()), await Promise.all(t)
    }
    async YiC() {
        this.Rdt = new SpecialEnergyBarSlot_1.SpecialEnergyBarSlot, this.Rdt.ForceHideBottomLine = !0, this.Rdt
            .InitData(this.RoleData, this.Config, !0), await this.Rdt.InitByActorAsync(this.GetItem(2)
                .GetOwner())
    }
    async Aav() {
        this.wav && (this.bav = new SpecialEnergyBarThunderOverload_1.SpecialEnergyBarThunderOverload, this.bav
            .InitData(this.RoleData, this.wav, !0), await this.bav.InitByActorAsync(this.GetItem(4)
                .GetOwner()))
    }
    OnStart() {
        this.InitTweenAnim(5), this.InitTweenAnim(6), this.InitTweenAnim(7), this._Oe(!0), this.hgp(!0)
    }
    OnBarPercentChanged() {
        this.hgp()
    }
    OnKeyEnableChanged() {
        this.hgp()
    }
    _Oe(t = !1) {
        var e = this.TagComponent?.HasTag(OverloadTagId) ?? !1;
        this.Owt(e ? 1 : 0, t)
    }
    Owt(t, e = !1) {
        this._ii === t && !e || (this._ii = t, t = 1 === this._ii, this.GetItem(0)
            ?.SetUIActive(!t), this.GetItem(3)
            ?.SetUIActive(t), this.GetItem(2)
            ?.SetUIActive(!t), this.GetItem(4)
            ?.SetUIActive(t), e || (t ? (this.StopTweenAnim(7), this.PlayTweenAnim(6)) : (this
                .StopTweenAnim(6), this.PlayTweenAnim(7)), this.bav?.OnChangeVisibleByTagChange(t)), this
            .hgp(!0))
    }
    hgp(t = !1) {
        var e;
        1 === this._ii ? (this.DP_ || t) && (this.DP_ = !1, this.Uav(!1), this.StopTweenAnim(5)) : (e = this
            .GetKeyEnable(), this.DP_ === e && !t || (this.DP_ = e, this.Uav(e), e ? this.PlayTweenAnim(5) :
                this.StopTweenAnim(5)))
    }
    Uav(t) {
        var e = this.GetTexture(1);
        e?.SetChangeColor(t, e.changeColor)
    }
    Tick(t) {
        super.Tick(t), this.Rdt?.Tick(t), this.bav?.Tick(t)
    }
}
exports.SpecialEnergyBarThunder = SpecialEnergyBarThunder;
//# sourceMappingURL=SpecialEnergyBarThunder.js.map
