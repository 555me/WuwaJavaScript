"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    Protocol_1 = require("../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../Core/Define/QueryTypeDefine"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    TraceElementCommon_1 = require("../../Core/Utils/TraceElementCommon"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    GlobalData_1 = require("../GlobalData"),
    PROFILE_KEY = "FightCameraLogicComponent_CheckCollision_ExecutionAdjust",
    AIRWALL_PORFILENAME = "InvisibleWall";
class TsAnimNotifyExecutionAdjust extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.DetectionRadius = 100, this.CaughtId = ""
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, t) {
        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default) {
            var i = e.CharacterActorComponent.Entity.GetComponent(57);
            if (i) {
                i = i.PendingCaughtList.get(this.CaughtId);
                if (i) {
                    TsAnimNotifyExecutionAdjust.InitTrace();
                    var o = e.CharacterActorComponent?.ActorLocationProxy,
                        r = TsAnimNotifyExecutionAdjust.SphereTrace,
                        s = (TraceElementCommon_1.TraceElementCommon.SetStartLocation(r, o),
                            TraceElementCommon_1.TraceElementCommon.SetEndLocation(r, o), r.Radius = this
                            .DetectionRadius, TraceElementCommon_1.TraceElementCommon.SphereTrace(r,
                                PROFILE_KEY));
                    if (s) {
                        let t = !1;
                        var n, a = r.HitResult.ItemArray;
                        for (let e = 0; e < r.HitResult.GetHitCount(); e++) {
                            var c = a.Get(e);
                            if (UE.KuroCollisionLibrary.GetCollisionProfileName(r.HitResult?.Components.Get(e),
                                    c)
                                ?.toString()
                                .includes(AIRWALL_PORFILENAME)) {
                                t = !0;
                                break
                            }
                        }
                        t && (s = i[0].GetComponent(0))
                            ?.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Monster && (s = Vector_1
                                .Vector.Create(s?.GetInitLocation()), o = Vector_1.Vector.Create(o), n =
                                Vector_1.Vector.Create(), s.Subtraction(o, n), n.Normalize(), n.Multiply(this
                                    .DetectionRadius, n), s = Vector_1.Vector.Create(e.CharacterActorComponent
                                    ?.ActorLocation)
                                .AdditionEqual(n), e.CharacterActorComponent?.SetActorLocation(s.ToUeVector(),
                                    "ExecutionAdjustMove", !1), o = i[0].GetComponent(3), e = Vector_1.Vector
                                .Create(o?.ActorLocation)
                                .AdditionEqual(n), i[0].GetComponent(3)
                                ?.SetActorLocation(e.ToUeVector(), "ExecutionAdjustMove", !1))
                    }
                }
            }
        }
        return !0
    }
    static InitTrace() {
        this.SphereTrace = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.SphereTrace.bIsSingle = !1,
            this.SphereTrace.bIgnoreSelf = !0, this.SphereTrace.bTraceComplex = !0, this.SphereTrace
            .AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), this.SphereTrace
            .AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStaticIgnoreBullet), this.SphereTrace
            .WorldContextObject = GlobalData_1.GlobalData.World
    }
    GetNotifyName() {
        return "处决调整位置"
    }
}
TsAnimNotifyExecutionAdjust.SphereTrace = void 0, exports.default = TsAnimNotifyExecutionAdjust;
//# sourceMappingURL=TsAnimNotifyExecutionAdjust.js.map
