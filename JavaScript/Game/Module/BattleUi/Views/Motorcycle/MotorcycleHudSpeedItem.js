"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleHudSpeedItem = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    MotorcyclePercentMachine_1 = require("./MotorcyclePercentMachine"),
    ALPHA_TARGET_VALUE = .2,
    ALPHA_CHANGE_DURATION = 300;
class MotorcycleHudSpeedItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.IsLeft = !1, this.Yzf = new MotorcyclePercentMachine_1.MotorcyclePercentMachine, this.Rzd = void 0, this.o3f = void 0, this.t7f = void 0, this.Ast = void 0, this.K4g = void 0, this.X4g = void 0, this.hwe = new UE.Rotator(0, 0, 0), this.nun = 0, this.$Vg = 30, this.WVg = 175, this.V9f = new MotorcyclePercentMachine_1.MotorcyclePercentMachine, this.q9f = 0, this.mHg = t => {
            this.j9f(t ? 1 : 0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture]
        ], this.IsLeft && (this.ComponentRegisterInfos.push([3, UE.UIArtText]), this.ComponentRegisterInfos.push([4, UE.UIArtText]), this.ComponentRegisterInfos.push([5, UE.UIArtText]))
    }
    OnStart() {
        this.Rzd = this.GetTexture(0), this.o3f = this.GetTexture(1), this.t7f = this.GetTexture(2), this.IsLeft ? (this.Ast = this.GetArtText(3), this.K4g = this.GetArtText(4), this.X4g = this.GetArtText(5), this.o3f.SetUIActive(!1)) : (t = UiManager_1.UiManager.IsViewShow("InteractionHintView"), this.j9f(t ? 1 : 0, !0)), this.Yzf.Init(0);
        var t = CommonParamById_1.configCommonParamById.GetFloatArrayConfig("MotorHudPointerYawRange");
        t && 1 < t.length && (this.$Vg = t[0], this.WVg = t[1]), this.zzf(0)
    }
    OnBeforeShowImplement() {
        this.IsLeft || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInteractViewVisibleChanged, this.mHg)
    }
    OnAfterHideImplement() {
        this.IsLeft || EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInteractViewVisibleChanged, this.mHg)
    }
    SetSpeed(t, i) {
        this.nun = i, this.Yzf.SetTargetPercent(t)
    }
    zzf(t) {
        var i = 0 < this.nun ? Math.min(1, t / this.nun) : 0;
        this.Rzd.SetFillAmount(.33 + .43 * i), this.hwe.Yaw = this.$Vg + i * (this.WVg - this.$Vg), this.o3f.SetUIRelativeRotation(this.hwe), this.t7f.SetFillAmount(i), this.IsLeft && (i = (.036 * t).toFixed(0), this.Ast.SetText(i), this.K4g?.SetText(i), this.X4g?.SetText(i))
    }
    Tick(t) {
        this.Yzf.Update(t) && this.zzf(this.Yzf.GetCurPercent()), this.IsLeft || this.V9f.Update(t) && this.GetRootItem().SetAlpha(this.V9f.GetCurPercent())
    }
    j9f(t, i = !1) {
        t === this.q9f && !i || (t = 0 === (this.q9f = t) ? 1 : ALPHA_TARGET_VALUE, i ? (this.V9f.Init(t, ALPHA_CHANGE_DURATION), this.GetRootItem().SetAlpha(t)) : this.V9f.SetTargetPercent(t))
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
        this.IsLeft && this.K4g?.SetColor(t.ToFColor(!0))
    }
    SetNumTextGlowColor(t) {
        this.IsLeft && this.X4g?.SetColor(t.ToFColor(!0))
    }
}
exports.MotorcycleHudSpeedItem = MotorcycleHudSpeedItem;
//# sourceMappingURL=MotorcycleHudSpeedItem.js.map