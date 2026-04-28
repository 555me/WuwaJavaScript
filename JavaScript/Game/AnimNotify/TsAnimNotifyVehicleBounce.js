"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
class TsAnimNotifyVehicleBounce extends UE.KuroAnimNotify {
    constructor() {
        super(...arguments), this.Time = 0, this.Height = 0, this.UseLocalUp = !1, this.NotClearDownVelocity = !1, this.MotionCurve = void 0
    }
    Constructor() {}
    K2_Notify(e, t) {
        var e = e.GetOwner();
        return e instanceof TsBaseVehicle_1.default && !!(e = e.GetEntityNoBlueprint()?.GetComponent(281)) && (e.StartBounce({
            Time: this.Time,
            Height: this.Height,
            CurvePath: this.MotionCurve?.ToAssetPathName() ?? "",
            UseLocalUp: this.UseLocalUp,
            NotClearDownVelocity: this.NotClearDownVelocity
        }), !0)
    }
    GetNotifyName() {
        return "载具弹射运动"
    }
}
exports.default = TsAnimNotifyVehicleBounce;
//# sourceMappingURL=TsAnimNotifyVehicleBounce.js.map