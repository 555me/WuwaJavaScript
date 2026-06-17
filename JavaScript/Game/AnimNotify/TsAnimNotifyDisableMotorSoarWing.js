"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
class TsAnimNotifyDisableMotorSoarWing extends TsAnimNotifyBase_1.default
{

    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, s)
    {

        var e = e.GetOwner();
        return e instanceof TsBaseVehicle_1.default && !!(e = e.GetEntityNoBlueprint()?.GetComponent(273)) && (e.DisableSoarWing(), !0)
    }
    GetNotifyName()
    {

        return "隐藏摩托翱翔翼"
    }
}
exports.default = TsAnimNotifyDisableMotorSoarWing;
//# sourceMappingURL=TsAnimNotifyDisableMotorSoarWing.js.map
