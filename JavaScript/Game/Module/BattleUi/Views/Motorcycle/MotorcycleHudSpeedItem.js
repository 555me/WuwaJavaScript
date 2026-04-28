"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleHudSpeedItem = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    MotorcyclePercentMachine_1 = require("./MotorcyclePercentMachine"),
    ALPHA_TARGET_VALUE = .2,
    ALPHA_CHANGE_DURATION = 300;
class MotorcycleHudSpeedItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.IsLeft = !1, this.Yzf = new MotorcyclePercentMachine_1.MotorcyclePercentMachine, this.Rzd = void 0, this.o3f = void 0, this.t7f = void 0, this.Ast = void 0, this.v5g = void 0, this.y5g = void 0, this.UIC = void 0, this.xIC = void 0, this.BIC = void 0, this.hwe = new UE.Rotator(0, 0, 0), this.nun = 0, this.v7g = 30, this.y7g = 175, this.kIC = new MotorcyclePercentMachine_1.MotorcyclePercentMachine, this.qIC = 0, this.OIC = new MotorcyclePercentMachine_1.MotorcyclePercentMachine, this.GIC = 0, this.qBC = void 0, this.AIC = !1, this.VHg = t => {
            this.FIC(t ? 1 : 0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture]
        ], this.IsLeft ? (this.ComponentRegisterInfos.push([3, UE.UIArtText]), this.ComponentRegisterInfos.push([4, UE.UIArtText]), this.ComponentRegisterInfos.push([5, UE.UIArtText])) : (this.ComponentRegisterInfos.push([6, UE.UIItem]), this.ComponentRegisterInfos.push([7, UE.UIItem]), this.ComponentRegisterInfos.push([8, UE.UITexture]))
    }
    OnStart() {
        this.Rzd = this.GetTexture(0), this.o3f = this.GetTexture(1), this.t7f = this.GetTexture(2), this.IsLeft ? (this.Ast = this.GetArtText(3), this.v5g = this.GetArtText(4), this.y5g = this.GetArtText(5), this.o3f.SetUIActive(!1)) : (this.xIC = this.GetItem(6), this.BIC = this.GetItem(7), this.UIC = this.GetTexture(8), this.xIC.SetUIActive(!0), this.BIC.SetUIActive(!1), t = UiManager_1.UiManager.IsViewShow("InteractionHintView"), this.FIC(t ? 1 : 0, !0), this.OIC.Duration = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorHudSoarRightNodeAlphaDuration"), this.NIC(0, !0), this.OBC()), this.Yzf.Init(0);
        var t = CommonParamById_1.configCommonParamById.GetFloatArrayConfig("MotorHudPointerYawRange");
        t && 1 < t.length && (this.v7g = t[0], this.y7g = t[1]), this.zzf(0)
    }
    OBC() {
        var t = CommonParamById_1.configCommonParamById.GetStringConfig("MotorHudSoarAngleScaleCurve");
        ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.CurveFloat, t => {
            this.qBC = t
        })
    }
    OnBeforeShowImplement() {
        this.IsLeft || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInteractViewVisibleChanged, this.VHg)
    }
    OnAfterHideImplement() {
        this.IsLeft || EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInteractViewVisibleChanged, this.VHg)
    }
    SetSoarMode(t) {
        this.IsLeft || this.AIC !== t && (this.AIC = t, this.xIC.SetUIActive(!0), this.BIC.SetUIActive(!0), this.NIC(t ? 1 : 0))
    }
    SetSpeed(t, i) {
        this.nun = i, this.Yzf.SetTargetPercent(t)
    }
    zzf(t) {
        let i = 0 < this.nun ? Math.min(1, t / this.nun) : 0;
        !this.IsLeft && this.AIC && this.qBC && (i = this.qBC.GetFloatValue(i)), this.Rzd.SetFillAmount(.33 + .43 * i), this.hwe.Yaw = this.v7g + i * (this.y7g - this.v7g), (!this.IsLeft && this.AIC ? this.UIC : this.o3f).SetUIRelativeRotation(this.hwe), this.t7f.SetFillAmount(i), this.IsLeft && (t = (.036 * t).toFixed(0), this.Ast.SetText(t), this.v5g?.SetText(t), this.y5g?.SetText(t))
    }
    Tick(t) {
        this.Yzf.Update(t) && this.zzf(this.Yzf.GetCurPercent()), this.IsLeft || (this.kIC.Update(t) && this.GetRootItem().SetAlpha(this.kIC.GetCurPercent()), this.OIC.Update(t) && this.VIC(this.OIC.GetCurPercent()))
    }
    FIC(t, i = !1) {
        t === this.qIC && !i || (t = 0 === (this.qIC = t) ? 1 : ALPHA_TARGET_VALUE, i ? (this.kIC.Init(t, ALPHA_CHANGE_DURATION), this.GetRootItem().SetAlpha(t)) : this.kIC.SetTargetPercent(t))
    }
    NIC(t, i = !1) {
        t === this.GIC && !i || (t = 0 === (this.GIC = t) ? 0 : 1, i ? (this.OIC.Init(t), this.VIC(t)) : this.OIC.SetTargetPercent(t))
    }
    VIC(t) {
        this.xIC.SetAlpha(MathUtils_1.MathUtils.Lerp(1, 0, 2 * t)), this.BIC.SetAlpha(MathUtils_1.MathUtils.Lerp(0, 1, 2 * t - 1))
    }
    SetMainColor(t) {
        this.t7f?.SetColor(t.ToFColor(!0))
    }
    SetPointerColor(t) {
        this.o3f?.SetColor(t.ToFColor(!0))
    }
    SetNumTextColor(t) {
        this.IsLeft && this.Ast?.SetColor(t.ToFColor(!0))
    }
    SetNumTextStrokeColor(t) {
        this.IsLeft && this.v5g?.SetColor(t.ToFColor(!0))
    }
    SetNumTextGlowColor(t) {
        this.IsLeft && this.y5g?.SetColor(t.ToFColor(!0))
    }
}
exports.MotorcycleHudSpeedItem = MotorcycleHudSpeedItem;
//# sourceMappingURL=MotorcycleHudSpeedItem.js.map