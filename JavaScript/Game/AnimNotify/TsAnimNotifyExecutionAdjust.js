"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Protocol_1 = require("../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../Core/Define/QueryTypeDefine"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    TraceElementCommon_1 = require("../../Core/Utils/TraceElementCommon"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    GlobalData_1 = require("../GlobalData"),
    PROFILE_KEY = "FightCameraLogicComponent_CheckCollision_ExecutionAdjust",
    AIRWALL_PORFILENAME = "InvisibleWall";
class TsAnimNotifyExecutionAdjust extends UE.KuroAnimNotify {
    constructor() {
        super(...arguments), this.DetectionRadius = 100, this.CaughtId = ""
    }
    Constructor() {}
    K2_Notify(e, t) {
        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default) {
            var o = e.CharacterActorComponent.Entity.GetComponent(55);
            if (o) {
                o = o.PendingCaughtList.get(this.CaughtId);
                if (o) {
                    TsAnimNotifyExecutionAdjust.InitTrace();
                    var r = e.CharacterActorComponent?.ActorLocationProxy,
                        i = TsAnimNotifyExecutionAdjust.SphereTrace,
                        s = (TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, r), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, r), i.Radius = this.DetectionRadius, TraceElementCommon_1.TraceElementCommon.SphereTrace(i, PROFILE_KEY));
                    if (s) {
                        let t = !1;
                        var n, a = i.HitResult.ItemArray;
                        for (let e = 0; e < i.HitResult.GetHitCount(); e++) {
                            var c = a.Get(e);
                            if (UE.KuroCollisionLibrary.GetCollisionProfileName(i.HitResult?.Components.Get(e), c)?.toString().includes(AIRWALL_PORFILENAME)) {
                                t = !0;
                                break
                            }
                        }
                        t && (s = o[0].GetComponent(0))?.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Monster && (s = Vector_1.Vector.Create(s?.GetInitLocation()), r = Vector_1.Vector.Create(r), n = Vector_1.Vector.Create(), s.Subtraction(r, n), n.Normalize(), n.Multiply(this.DetectionRadius, n), s = Vector_1.Vector.Create(e.CharacterActorComponent?.ActorLocation).AdditionEqual(n), e.CharacterActorComponent?.SetActorLocation(s.ToUeVector(), "ExecutionAdjustMove", !1), r = o[0].GetComponent(3), e = Vector_1.Vector.Create(r?.ActorLocation).AdditionEqual(n), o[0].GetComponent(3)?.SetActorLocation(e.ToUeVector(), "ExecutionAdjustMove", !1))
                    }
                }
            }
        }
        return !0
    }
    static InitTrace() {
        this.SphereTrace = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.SphereTrace.bIsSingle = !1, this.SphereTrace.bIgnoreSelf = !0, this.SphereTrace.bTraceComplex = !0, this.SphereTrace.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), this.SphereTrace.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStaticIgnoreBullet), this.SphereTrace.WorldContextObject = GlobalData_1.GlobalData.World
    }
    GetNotifyName() {
        return "处决调整位置"
    }
}
TsAnimNotifyExecutionAdjust.SphereTrace = void 0, exports.default = TsAnimNotifyExecutionAdjust;
//# sourceMappingURL=TsAnimNotifyExecutionAdjust.js.map