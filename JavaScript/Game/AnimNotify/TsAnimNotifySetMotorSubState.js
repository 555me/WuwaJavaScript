"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
class TsAnimNotifySetMotorSubState extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.SubState = 0
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, t)
    {

        e = e.GetOwner();
        return e instanceof TsBaseVehicle_1.default && e.VehicleMovementComponent?.SetMotorSubState(this.SubState), !0
    }
    GetNotifyName()
    {

        return "设置摩托移动模式"
    }
}
exports.default = TsAnimNotifySetMotorSubState;
//# sourceMappingURL=TsAnimNotifySetMotorSubState.js.map
