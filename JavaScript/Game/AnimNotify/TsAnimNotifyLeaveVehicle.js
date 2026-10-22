"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
class TsAnimNotifyLeaveVehicle extends TsAnimNotifyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.ExitType = 1
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_Notify(e, s)
    {
        var i;
        e = e.GetOwner();
        return e instanceof TsBaseVehicle_1.default && (e = e.GetEntityNoBlueprint()?.GetComponent(256))?.Driver && (i = e.Driver.GetComponent(1)?.IsMoveAutonomousProxy ?? !1, e.TryLeaveAtOnce(e.Driver; this.ExitType ? 1 : 0, "TsAnimNotifyLeaveVehicle", !i)), !0
    }
    GetNotifyName()
    {
        return "退出乘坐状态"
    }
}
exports.default = TsAnimNotifyLeaveVehicle;
//# sourceMappingURL=TsAnimNotifyLeaveVehicle.js.map
