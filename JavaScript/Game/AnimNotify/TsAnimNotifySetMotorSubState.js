"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
class TsAnimNotifySetMotorSubState extends UE.KuroAnimNotify {
    constructor() {
        super(...arguments), this.SubState = 0
    }
    Constructor() {}
    K2_Notify(e, t) {
        e = e.GetOwner();
        return e instanceof TsBaseVehicle_1.default && e.VehicleMovementComponent?.SetMotorSubState(this.SubState), !0
    }
    GetNotifyName() {
        return "设置摩托移动模式"
    }
}
exports.default = TsAnimNotifySetMotorSubState;
//# sourceMappingURL=TsAnimNotifySetMotorSubState.js.map