"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleHudSpeedItem = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    MotorcyclePercentMachine_1 = require("./MotorcyclePercentMachine");
class MotorcycleHudSpeedItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.IsLeft = !1, this.Xzf = new MotorcyclePercentMachine_1.MotorcyclePercentMachine, this.Rzd = void 0, this.r3f = void 0, this.e7f = void 0, this.Ast = void 0, this.u4g = void 0, this.c4g = void 0, this.hwe = new UE.Rotator(0, 0, 0), this.nun = 0, this.u8g = 30, this.c8g = 175
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture]
        ], this.IsLeft && (this.ComponentRegisterInfos.push([3, UE.UIArtText]), this.ComponentRegisterInfos.push([4, UE.UIArtText]), this.ComponentRegisterInfos.push([5, UE.UIArtText]))
    }
    OnStart() {
        this.Rzd = this.GetTexture(0), this.r3f = this.GetTexture(1), this.e7f = this.GetTexture(2), this.IsLeft && (this.Ast = this.GetArtText(3), this.u4g = this.GetArtText(4), this.c4g = this.GetArtText(5), this.r3f.SetUIActive(!1)), this.Xzf.Init(0);
        var t = CommonParamById_1.configCommonParamById.GetFloatArrayConfig("MotorHudPointerYawRange");
        t && 1 < t.length && (this.u8g = t[0], this.c8g = t[1]), this.Yzf(0)
    }
    SetSpeed(t, i) {
        this.nun = i, this.Xzf.SetTargetPercent(t)
    }
    Yzf(t) {
        var i = 0 < this.nun ? Math.min(1, t / this.nun) : 0;
        this.Rzd.SetFillAmount(.33 + .43 * i), this.hwe.Yaw = this.u8g + i * (this.c8g - this.u8g), this.r3f.SetUIRelativeRotation(this.hwe), this.e7f.SetFillAmount(i), this.IsLeft && (i = (.036 * t).toFixed(0), this.Ast.SetText(i), this.u4g?.SetText(i), this.c4g?.SetText(i))
    }
    Tick(t) {
        this.Xzf.Update(t) && this.Yzf(this.Xzf.GetCurPercent())
    }
    SetMainColor(t) {
        this.e7f?.SetColor(t.ToFColor(!0))
    }
    SetPointerColor(t) {
        this.r3f?.SetColor(t.ToFColor(!0))
    }
    SetNumTextColor(t) {
        this.IsLeft && this.Ast?.SetColor(t.ToFColor(!0))
    }
    SetNumTextStrokeColor(t) {
        this.IsLeft && this.u4g?.SetColor(t.ToFColor(!0))
    }
    SetNumTextGlowColor(t) {
        this.IsLeft && this.c4g?.SetColor(t.ToFColor(!0))
    }
}
exports.MotorcycleHudSpeedItem = MotorcycleHudSpeedItem;
//# sourceMappingURL=MotorcycleHudSpeedItem.js.map