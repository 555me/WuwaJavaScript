"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarMorphCountDown = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../../Core/Common/Time"),
    SpecialEnergyBaIconHandle_1 = require("./SpecialEnergyBaIconHandle"),
    SpecialEnergyBarBase_1 = require("./SpecialEnergyBarBase"),
    SpecialEnergyBarPointItem_1 = require("./SpecialEnergyBarPointItem"),
    pointNumList = [19, 20],
    TOTAL_NUM = 41,
    POINT_WIDTH = 9,
    EFFECT_DURATION = 500;
class SpecialEnergyBarMorphCountDown extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.Adt = void 0, this.Pdt = void 0, this.Ddt = new SpecialEnergyBaIconHandle_1
            .SpecialEnergyBaIconHandle, this.Udt = 0, this.xdt = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UINiagara],
            [4, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        5 === this.Config.PrefabType ? this.xdt = pointNumList[0] : this.xdt = pointNumList[1];
        var t = [];
        t.push(this.InitPointLeftItem(this.GetItem(0))), t.push(this.InitPointRightItem(this.GetItem(1))),
            await Promise.all(t)
    }
    async InitPointLeftItem(t) {
        this.Adt = new SpecialEnergyBarPointItem_1.SpecialEnergyBarPointItem, this.Adt.InitPrefabInfo(this.xdt,
            POINT_WIDTH), await this.Adt.CreateThenShowByActorAsync(t.GetOwner())
    }
    async InitPointRightItem(t) {
        this.Pdt = new SpecialEnergyBarPointItem_1.SpecialEnergyBarPointItem, this.Pdt.InitPrefabInfo(this.xdt,
            POINT_WIDTH), await this.Pdt.CreateThenShowByActorAsync(t.GetOwner())
    }
    OnStart() {
        var t, i, e, s;
        this.Config && (e = this.xdt / TOTAL_NUM, [e, s] = this.GetEffectBasePercents(e), [t, i] = this
            .GetEffectPointNums(this.xdt), this.Adt.SetEffectBasePercents(e, s, t, i), this.Pdt
            .SetEffectBasePercents(e, s, t, i), this.Config.EffectColor && (e = new UE.LinearColor(UE.Color
                    .FromHex(this.Config.EffectColor)), this.Adt.SetFullEffectColor(e, !0), this.Pdt
                .SetFullEffectColor(e, !0)), this.Config.IconPath && (s = [this.GetTexture(2)], this.Ddt
                .Init(s, this.GetItem(4)), this.Ddt.SetIcon(this.Config.IconPath)), 0 === this.Udt && this
            .GetUiNiagara(3)
            .SetUIActive(!1), this.RefreshBarPercent())
    }
    GetEffectBasePercents(t) {
        return [t, t]
    }
    GetEffectPointNums(t) {
        return [t, t]
    }
    GetUseEffectPointOffsetNum(t) {
        return 0
    }
    OnChangeVisibleByTagChange(t) {
        t && (this.GetUiNiagara(3)
            .SetUIActive(!0), this.Udt = EFFECT_DURATION + Time_1.Time.Now)
    }
    OnBeforeShow() {
        9 === this.Config.PrefabType && (this.GetUiNiagara(3)
            .SetUIActive(!0), this.Udt = EFFECT_DURATION + Time_1.Time.Now)
    }
    RefreshBarPercent() {
        var t = this.PercentMachine.GetCurPercent(),
            i = this.GetUseEffectPointOffsetNum(this.xdt);
        this.Adt.UpdatePercent(t, !0, i), this.Pdt.UpdatePercent(t, !0, i), this.Ddt.PlayEndAnim(t < this.Config
            .ExtraFloatParams[0])
    }
    OnBarPercentChanged() {
        this.RefreshBarPercent()
    }
    Tick(t) {
        super.Tick(t), this.Adt?.Tick(t), this.Pdt?.Tick(t), 0 < this.Udt && this.Udt <= Time_1.Time.Now && (
            this.GetUiNiagara(3)
            .SetUIActive(!1), this.Udt = 0)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), this.Ddt.OnBeforeDestroy()
    }
}
exports.SpecialEnergyBarMorphCountDown = SpecialEnergyBarMorphCountDown;
//# sourceMappingURL=SpecialEnergyBarMorphCountDown.js.map
