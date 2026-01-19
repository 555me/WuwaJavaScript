"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle"),
    GravityUtils_1 = require("../Utils/GravityUtils");
class TsAnimNotifyVehicleBounce extends UE.KuroAnimNotify {
    constructor() {
        super(...arguments), this.Time = 0, this.Height = 0, this.MotionCurve = void 0
    }
    Constructor() {}
    K2_Notify(t, e) {
        t = t.GetOwner();
        if (t instanceof TsBaseVehicle_1.default) {
            var t = t.VehicleActorComponent,
                i = (t?.Entity)?.GetComponent(327);
            if (t && i) {
                if (t.ActorGravityDirectProxy.DotProduct(t.ActorUpProxy) > MathUtils_1.MathUtils.KindaSmallNumber) return !1;
                var s = this.MotionCurve?.ToAssetPathName() ?? "";
                MathUtils_1.MathUtils.CommonTempVector.DeepCopy(t.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravity(t.ActorGravityDirectProxy, MathUtils_1.MathUtils.CommonTempVector, this.Height), i.SetConfig(this.Time, t.ActorLocationProxy, MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempVector, s, 0, void 0, t.ActorGravityDirectProxy), i.StartCatapult()
            }
        }
        return !0
    }
    GetNotifyName() {
        return "载具弹射运动"
    }
}
exports.default = TsAnimNotifyVehicleBounce;
//# sourceMappingURL=TsAnimNotifyVehicleBounce.js.map