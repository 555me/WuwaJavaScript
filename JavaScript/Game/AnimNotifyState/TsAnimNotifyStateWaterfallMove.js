"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateWaterfallMove extends TsAnimNotifyStateBase_1.default
{
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, t, o)
    {
        const i = e.GetOwner();
        if (!i) return !1;
        if (!(i instanceof TsBaseVehicle_1.default)) return !1;
        e = i.VehicleActorComponent?.Entity;
        const r = e?.GetComponent(269);
        if (!r?.IsWaterfallMove) return !1;
        var a = e?.GetComponent(263);
        a?.RemoveTag(-1782915173), a?.AddTag(-360496329);
        (e?.GetComponent(256))?.ConsumeRootMotion(), r.WaterfallHideVehicleAndPassenger(!0, "贡多拉攀瀑入水");
        a = Rotator_1.Rotator.Create();
        return r.WaterfallDirect.Rotation(a), r.IsWaterfallDynamicGravity || (e?.GetComponent(255)).SetActorRotation(a.ToUeRotator(), "攀瀑进入二阶段设置旋转", !1), (e?.GetComponent(257)).MoveAlongPath(
        {
            SplineId: r.WaterfallSplineId,
            SimulateRotation: !1,
            NeedSync: !1,
            DynamicGravity: r.IsWaterfallDynamicGravity,
            OnMoveEndHandle: e =>
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 51, "贡多拉攀瀑样条移动结束", ["PbDataId", i.VehicleActorComponent?.CreatureData.GetPbDataId()], ["SplineId", r.WaterfallSplineId], ["Result", e]), e ? r?.OnWaterfallMoveBeginEnd() : r?.ForceEndWaterfallMove()
            }
        }), Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 51, "贡多拉攀瀑进入二阶段", ["PbDataId", i.VehicleActorComponent?.CreatureData.GetPbDataId()], ["SplineId", r.WaterfallSplineId], ["Passengers", r.PassengerInfoMap]), !0
    }
    K2_NotifyEnd(e, t)
    {
        var e = e.GetOwner();
        return !!e && e instanceof TsBaseVehicle_1.default && !!(e = (e.VehicleActorComponent?.Entity)?.GetComponent(269))?.IsWaterfallMove && (e.EndWaterfallMove(), !0)
    }
    GetNotifyName()
    {
        return "贡多拉攀瀑"
    }
}
exports.default = TsAnimNotifyStateWaterfallMove;
//# sourceMappingURL=TsAnimNotifyStateWaterfallMove.js.map
