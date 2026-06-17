"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarThunderOverload = void 0;
const UE = require("ue"),
    SpecialEnergyBarMorphCountDown_1 = require("../SpecialEnergyBarMorphCountDown"),
    FULL_EFFECT_POINT_NUM = 17;
class SpecialEnergyBarThunderOverload extends SpecialEnergyBarMorphCountDown_1.SpecialEnergyBarMorphCountDown {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UINiagara],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        e.push(super.OnBeforeStartAsync()), e.push(this.InitKeyItem(this.GetItem(5))), await Promise.all(e)
    }
    OnStart() {
        super.OnStart(), this.Odl(!0)
    }
    GetUseEffectPointOffsetNum(e) {
        return Math.max(0, e - FULL_EFFECT_POINT_NUM)
    }
    GetEffectBasePercents(e) {
        return [1, e]
    }
    GetEffectPointNums(e) {
        return [FULL_EFFECT_POINT_NUM, FULL_EFFECT_POINT_NUM]
    }
    OnBarPercentChanged() {
        super.OnBarPercentChanged(), this.Odl()
    }
    OnKeyEnableChanged() {
        this.Odl()
    }
    Odl(e = !1) {
        this.KeyItem?.RefreshKeyEnable(this.GetKeyEnable(), e)
    }
}
exports.SpecialEnergyBarThunderOverload = SpecialEnergyBarThunderOverload;
//# sourceMappingURL=SpecialEnergyBarThunderOverload.js.map
