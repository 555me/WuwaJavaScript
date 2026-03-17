"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
class TsAnimNotifyLeaveVehicle extends UE.KuroAnimNotify {
    constructor() {
        super(...arguments), this.ExitType = 1
    }
    Constructor() {}
    K2_Notify(e, s) {
        var e = e.GetOwner();
        return e instanceof TsBaseVehicle_1.default && (e = e.GetEntityNoBlueprint()?.GetComponent(247))?.Driver && e.TryLeaveAtOnce(e.Driver, this.ExitType ? 1 : 0, "TsAnimNotifyLeaveVehicle"), !0
    }
    GetNotifyName() {
        return "退出乘坐状态"
    }
}
exports.default = TsAnimNotifyLeaveVehicle;
//# sourceMappingURL=TsAnimNotifyLeaveVehicle.js.map