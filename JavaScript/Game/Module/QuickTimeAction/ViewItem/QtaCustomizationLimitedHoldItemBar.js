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
        this.hn0 = void 0;
        this.ln0 = void 0;
        this.Cp0 = void 0;
        this.pp0 = void 0;
        this.vp0 = !1;
        this.lGC = new UE.FName("Anchor");
        this._GC = new UE.FName("Progress");
        this.ufC = new UE.Rotator;
        this.uGC = new UE.LinearColor(0, .25, .5, .75);
        this._n0 = void 0;
        this.un0 = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITexture], [2, UE.UINiagara], [3, UE.UINiagara]]
    }
    OnStart()
    {
        super.OnStart();
        this.SetActive(!0);
        this.hn0 = this.GetTexture(0);
        this.ln0 = this.GetTexture(1);
        this.Cp0 = this.GetUiNiagara(2);
        this.pp0 = this.GetUiNiagara(3)
    }
    SetValid(t)
    {
        this._n0 && this.SetBgParam(this._n0);
        this.un0 && this.SetBgPercent(this.un0)
    }
    SetBgParam(t)
    {
        this._n0 = t;
        this.ufC.Yaw = t.Angle;
        this.vp0 ? (this.hn0.SetUIRelativeRotation(this.ufC); this.hn0.SetCustomMaterialVectorParameter(this.lGC, t.Anchor ?? this.uGC); this.hn0.SetCustomMaterialScalarParameter(this._GC, t.Progress); this.ln0.SetUIRelativeRotation(this.ufC); this.ln0.SetCustomMaterialVectorParameter(this.lGC, t.Anchor ?? this.uGC); this.ln0.SetCustomMaterialScalarParameter(this._GC, t.Progress)) : (this.Cp0.SetUIRelativeRotation(this.ufC); this.pp0.SetUIRelativeRotation(this.ufC))
    }
    SetBgPercent(t)
    {
        this.un0 = t;
        this.vp0 ? (this.hn0.SetCustomMaterialScalarParameter(this._GC, t); this.ln0.SetCustomMaterialScalarParameter(this._GC, t)) : (this.Cp0.SetNiagaraVarFloat("Dissolve", t); this.Cp0.ActivateSystem(!0); this.pp0.SetNiagaraVarFloat("Dissolve", t); this.pp0.ActivateSystem(!0))
    }
}
exports.QtaCustomizationLimitedHoldItemBar = QtaCustomizationLimitedHoldItemBar;
//# sourceMappingURL=QtaCustomizationLimitedHoldItemBar.js.map
