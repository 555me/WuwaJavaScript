"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleHudSpeedItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    MotorcyclePercentMachine_1 = require("./MotorcyclePercentMachine"),
    START_YAW = 25,
    END_YAW = 180;
class MotorcycleHudSpeedItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.IsLeft = !1, this.D6f = new MotorcyclePercentMachine_1.MotorcyclePercentMachine, this.Rzd = void 0, this.ckf = void 0, this.FGf = void 0, this.Ast = void 0, this.hwe = new UE.Rotator(0, 0, 0), this.nun = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture]
        ], this.IsLeft && this.ComponentRegisterInfos.push([3, UE.UIArtText])
    }
    OnStart() {
        this.Rzd = this.GetTexture(0), this.ckf = this.GetTexture(1), this.FGf = this.GetTexture(2), this.IsLeft && (this.Ast = this.GetArtText(3), this.ckf.SetUIActive(!1)), this.D6f.Init(0), this.U6f(0)
    }
    SetSpeed(t, i) {
        this.nun = i, this.D6f.SetTargetPercent(t)
    }
    U6f(t) {
        var i = 0 < this.nun ? Math.min(1, t / this.nun) : 0;
        this.Rzd.SetFillAmount(.33 + .43 * i), this.hwe.Yaw = START_YAW + i * (END_YAW - START_YAW), this.ckf.SetUIRelativeRotation(this.hwe), this.FGf.SetFillAmount(i), this.IsLeft && this.Ast.SetText((.036 * t).toFixed(0))
    }
    Tick(t) {
        this.D6f.Update(t) && this.U6f(this.D6f.GetCurPercent())
    }
    SetMainColor(t) {
        this.FGf?.SetColor(t.ToFColor(!0))
    }
    SetPointerColor(t) {
        this.ckf?.SetColor(t.ToFColor(!0)), this.IsLeft && this.Ast?.SetColor(t.ToFColor(!0))
    }
}
exports.MotorcycleHudSpeedItem = MotorcycleHudSpeedItem;
//# sourceMappingURL=MotorcycleHudSpeedItem.js.map