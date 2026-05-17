"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QtaCustomizationLimitedHoldItemBar = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class QtaCustomizationLimitedHoldItemBar extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.FQp = void 0, this.NQp = void 0, this.GYp = void 0, this.OYp = void 0, this.FYp = !1, this.lGC = new UE.FName("Anchor"), this._GC = new UE.FName("Progress"), this.ufC = new UE.Rotator, this.uGC = new UE.LinearColor(0, .25, .5, .75), this.VQp = void 0, this.HQp = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UINiagara],
            [3, UE.UINiagara]
        ]
    }
    OnStart() {
        super.OnStart(), this.SetActive(!0), this.FQp = this.GetTexture(0), this.NQp = this.GetTexture(1), this.GYp = this.GetUiNiagara(2), this.OYp = this.GetUiNiagara(3)
    }
    SetValid(t) {
        this.VQp && this.SetBgParam(this.VQp), this.HQp && this.SetBgPercent(this.HQp)
    }
    SetBgParam(t) {
        this.VQp = t, this.ufC.Yaw = t.Angle, this.FYp ? (this.FQp.SetUIRelativeRotation(this.ufC), this.FQp.SetCustomMaterialVectorParameter(this.lGC, t.Anchor ?? this.uGC), this.FQp.SetCustomMaterialScalarParameter(this._GC, t.Progress), this.NQp.SetUIRelativeRotation(this.ufC), this.NQp.SetCustomMaterialVectorParameter(this.lGC, t.Anchor ?? this.uGC), this.NQp.SetCustomMaterialScalarParameter(this._GC, t.Progress)) : (this.GYp.SetUIRelativeRotation(this.ufC), this.OYp.SetUIRelativeRotation(this.ufC))
    }
    SetBgPercent(t) {
        this.HQp = t, this.FYp ? (this.FQp.SetCustomMaterialScalarParameter(this._GC, t), this.NQp.SetCustomMaterialScalarParameter(this._GC, t)) : (this.GYp.SetNiagaraVarFloat("Dissolve", t), this.GYp.ActivateSystem(!0), this.OYp.SetNiagaraVarFloat("Dissolve", t), this.OYp.ActivateSystem(!0))
    }
}
exports.QtaCustomizationLimitedHoldItemBar = QtaCustomizationLimitedHoldItemBar;
//# sourceMappingURL=QtaCustomizationLimitedHoldItemBar.js.map