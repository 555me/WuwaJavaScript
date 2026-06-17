"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
class TsAnimNotifyVehicleBounce extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.Time = 0;
        this.Height = 0;
        this.UseLocalUp = !1;
        this.NotClearDownVelocity = !1;
        this.MotionCurve = void 0
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, s)
    {

        var e = e.GetOwner();
        return e instanceof TsBaseVehicle_1.default && !!(e = e.GetEntityNoBlueprint()?.GetComponent(281)) && (e.StartBounce(
        {

            Time: this.Time,
            Height: this.Height,
            CurvePath: this.MotionCurve?.ToAssetPathName() ?? "",
            UseLocalUp: this.UseLocalUp,
            NotClearDownVelocity: this.NotClearDownVelocity
        }), !0)
    }
    GetNotifyName()
    {

        return "载具弹射运动"
    }
}
exports.default = TsAnimNotifyVehicleBounce;
//# sourceMappingURL=TsAnimNotifyVehicleBounce.js.map
