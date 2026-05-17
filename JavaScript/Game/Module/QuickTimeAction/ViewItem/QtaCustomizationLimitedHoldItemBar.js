"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QtaCustomizationLimitedHoldItemBar = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class QtaCustomizationLimitedHoldItemBar extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.FQp = void 0, this.NQp = void 0, this.QJt = !0, this.lGC = new UE.FName("Anchor"), this._GC = new UE.FName("Progress"), this.ufC = new UE.Rotator, this.uGC = new UE.LinearColor(0, .25, .5, .75), this.VQp = void 0, this.HQp = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture]
        ]
    }
    OnStart() {
        super.OnStart(), this.SetActive(!0), this.FQp = this.GetTexture(0), this.NQp = this.GetTexture(1)
    }
    SetValid(t) {
        this.QJt = t, this.FQp.SetUIActive(t), this.NQp.SetUIActive(!t), this.VQp && this.SetBgParam(this.VQp), this.HQp && this.SetBgPercent(this.HQp)
    }
    SetBgParam(t) {
        this.VQp = t, this.ufC.Yaw = t.Angle;
        var i = this.QJt ? this.FQp : this.NQp;
        i.SetUIRelativeRotation(this.ufC), i.SetCustomMaterialVectorParameter(this.lGC, t.Anchor ?? this.uGC), i.SetCustomMaterialScalarParameter(this._GC, t.Progress)
    }
    SetBgPercent(t) {
        this.HQp = t, (this.QJt ? this.FQp : this.NQp).SetCustomMaterialScalarParameter(this._GC, t)
    }
}
exports.QtaCustomizationLimitedHoldItemBar = QtaCustomizationLimitedHoldItemBar;
//# sourceMappingURL=QtaCustomizationLimitedHoldItemBar.js.map