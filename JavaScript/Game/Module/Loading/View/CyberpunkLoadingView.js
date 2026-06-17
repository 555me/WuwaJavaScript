"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CyberpunkLoadingView = void 0;
const UE = require("ue"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    LoadingViewBase_1 = require("./LoadingViewBase"),
    ICON_ROTATION_SPEED = 90;
class CyberpunkLoadingView extends LoadingViewBase_1.LoadingViewBase {
    constructor() {
        super(...arguments), this.hev = 0, this.lev = Rotator_1.Rotator.Create(0, 0, 0)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite]
        ]
    }
    UpdateProgressRate(e) {
        this.GetSprite(0)
            ?.SetFillAmount(e)
    }
    UpdateProgressValue(e) {}
    OnTick(e) {
        super.OnTick(e), this._ev(e)
    }
    _ev(e) {
        this.hev = (this.hev + ICON_ROTATION_SPEED * e / 1e3) % 360;
        e = this.GetSprite(1);
        e && (this.lev.Yaw = this.hev, e.SetUIRelativeRotation(this.lev.ToUeRotator()))
    }
}
exports.CyberpunkLoadingView = CyberpunkLoadingView;
//# sourceMappingURL=CyberpunkLoadingView.js.map
