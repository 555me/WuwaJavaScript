"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QtaCustomizationLimitedHoldItemBar = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class QtaCustomizationLimitedHoldItemBar extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Cn0 = void 0, this.pn0 = void 0, this._p0 = void 0, this.up0 = void 0, this
            .cp0 = !1, this.lGC = new UE.FName("Anchor"), this._GC = new UE.FName("Progress"), this.ufC = new UE
            .Rotator, this.uGC = new UE.LinearColor(0, .25, .5, .75), this.vn0 = void 0, this.yn0 = void 0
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
        super.OnStart(), this.SetActive(!0), this.Cn0 = this.GetTexture(0), this.pn0 = this.GetTexture(1), this
            ._p0 = this.GetUiNiagara(2), this.up0 = this.GetUiNiagara(3)
    }
    SetValid(t) {
        this.vn0 && this.SetBgParam(this.vn0), this.yn0 && this.SetBgPercent(this.yn0)
    }
    SetBgParam(t) {
        this.vn0 = t, this.ufC.Yaw = t.Angle, this.cp0 ? (this.Cn0.SetUIRelativeRotation(this.ufC), this.Cn0
            .SetCustomMaterialVectorParameter(this.lGC, t.Anchor ?? this.uGC), this.Cn0
            .SetCustomMaterialScalarParameter(this._GC, t.Progress), this.pn0.SetUIRelativeRotation(this
                .ufC), this.pn0.SetCustomMaterialVectorParameter(this.lGC, t.Anchor ?? this.uGC), this.pn0
            .SetCustomMaterialScalarParameter(this._GC, t.Progress)) : (this._p0.SetUIRelativeRotation(this
            .ufC), this.up0.SetUIRelativeRotation(this.ufC))
    }
    SetBgPercent(t) {
        this.yn0 = t, this.cp0 ? (this.Cn0.SetCustomMaterialScalarParameter(this._GC, t), this.pn0
            .SetCustomMaterialScalarParameter(this._GC, t)) : (this._p0.SetNiagaraVarFloat("Dissolve", t),
            this._p0.ActivateSystem(!0), this.up0.SetNiagaraVarFloat("Dissolve", t), this.up0
            .ActivateSystem(!0))
    }
}
exports.QtaCustomizationLimitedHoldItemBar = QtaCustomizationLimitedHoldItemBar;
//# sourceMappingURL=QtaCustomizationLimitedHoldItemBar.js.map
