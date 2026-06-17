"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QtaCustomizationLimitedHoldItemBar = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class QtaCustomizationLimitedHoldItemBar extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.FQp = void 0;
        this.NQp = void 0;
        this.wt0 = void 0;
        this.bt0 = void 0;
        this.Pt0 = !1;
        this.lGC = new UE.FName("Anchor");
        this._GC = new UE.FName("Progress");
        this.ufC = new UE.Rotator;
        this.uGC = new UE.LinearColor(0, .25, .5, .75);
        this.VQp = void 0;
        this.HQp = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITexture], [2, UE.UINiagara], [3, UE.UINiagara]]
    }
    OnStart()
    {

        super.OnStart();
        this.SetActive(!0);
        this.FQp = this.GetTexture(0);
        this.NQp = this.GetTexture(1);
        this.wt0 = this.GetUiNiagara(2);
        this.bt0 = this.GetUiNiagara(3)
    }
    SetValid(t)
    {

        this.VQp && this.SetBgParam(this.VQp);
        this.HQp && this.SetBgPercent(this.HQp)
    }
    SetBgParam(t)
    {

        this.VQp = t;
        this.ufC.Yaw = t.Angle;
        this.Pt0 ? (this.FQp.SetUIRelativeRotation(this.ufC); this.FQp.SetCustomMaterialVectorParameter(this.lGC, t.Anchor ?? this.uGC); this.FQp.SetCustomMaterialScalarParameter(this._GC, t.Progress); this.NQp.SetUIRelativeRotation(this.ufC); this.NQp.SetCustomMaterialVectorParameter(this.lGC, t.Anchor ?? this.uGC); this.NQp.SetCustomMaterialScalarParameter(this._GC, t.Progress)) : (this.wt0.SetUIRelativeRotation(this.ufC); this.bt0.SetUIRelativeRotation(this.ufC))
    }
    SetBgPercent(t)
    {

        this.HQp = t;
        this.Pt0 ? (this.FQp.SetCustomMaterialScalarParameter(this._GC, t); this.NQp.SetCustomMaterialScalarParameter(this._GC, t)) : (this.wt0.SetNiagaraVarFloat("Dissolve", t); this.wt0.ActivateSystem(!0); this.bt0.SetNiagaraVarFloat("Dissolve", t); this.bt0.ActivateSystem(!0))
    }
}
exports.QtaCustomizationLimitedHoldItemBar = QtaCustomizationLimitedHoldItemBar;
//# sourceMappingURL=QtaCustomizationLimitedHoldItemBar.js.map
