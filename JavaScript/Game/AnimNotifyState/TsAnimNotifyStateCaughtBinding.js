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
class TsAnimNotifyStateCaughtBinding extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.CaughtIds = void 0, this.DetectionRadius = 500
    }
    Constructor() {}
    K2_NotifyBegin(e, t, r) {
        var i, e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && !!(e = e.CharacterActorComponent.Entity) && (t = e
            .GetComponent(226)
            ?.CreateAnimNotifyContent(t.GetName(), this.exportIndex), i = e.GetComponent(45), !!(e = e
                .GetComponent(57))) && (0 < this.DetectionRadius && this.CheckPosition(e), e
            .SetCaughtBindingAnsInfo(t), e.BeginCaught(this.CaughtIds, i?.CurrentSkill?.SkillId ?? 0), !0)
    }
    CheckPosition(r) {
        for (let e = 0; e < this.CaughtIds.Num(); e++) {
            var i = this.CaughtIds.Get(e),
                o = r.Entity.GetComponent(3),
                i = r.PendingCaughtList.get(i);
            if (!i) return;
            TsAnimNotifyStateCaughtBinding.InitTrace();
            var a = o?.ActorLocationProxy,
                n = TsAnimNotifyStateCaughtBinding.SphereTrace,
                s = (TraceElementCommon_1.TraceElementCommon.SetStartLocation(n, a), TraceElementCommon_1
                    .TraceElementCommon.SetEndLocation(n, a), n.Radius = this.DetectionRadius,
                    TraceElementCommon_1.TraceElementCommon.SphereTrace(n, PROFILE_KEY));
            if (!s) return;
            let t = !1;
            var c = n.HitResult.ItemArray;
            for (let e = 0; e < n.HitResult.GetHitCount(); e++) {
                var u = c.Get(e);
                if (UE.KuroCollisionLibrary.GetCollisionProfileName(n.HitResult?.Components.Get(e), u)
                    ?.toString()
                    .includes(AIRWALL_PORFILENAME)) {
                    t = !0;
                    break
                }
            }
            if (!t) return;
            var h, s = i[0].GetComponent(0);
            s?.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Monster && (s = Vector_1.Vector.Create(s
                    ?.GetInitLocation()), a = Vector_1.Vector.Create(a), h = Vector_1.Vector.Create(), s
                .Subtraction(a, h), h.Normalize(), h.Multiply(this.DetectionRadius, h), s = Vector_1.Vector
                .Create(o?.ActorLocation)
                .AdditionEqual(h), o?.SetActorLocation(s.ToUeVector(), "ExecutionAdjustMove", !1), a = i[0]
                .GetComponent(3), o = Vector_1.Vector.Create(a?.ActorLocation)
                .AdditionEqual(h), i[0].GetComponent(3)
                ?.SetActorLocation(o.ToUeVector(), "ExecutionAdjustMove", !1))
        }
    }
    static InitTrace() {
        this.SphereTrace = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.SphereTrace.bIsSingle = !1,
            this.SphereTrace.bIgnoreSelf = !0, this.SphereTrace.bTraceComplex = !0, this.SphereTrace
            .AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), this.SphereTrace
            .AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStaticIgnoreBullet), this.SphereTrace
            .WorldContextObject = GlobalData_1.GlobalData.World
    }
    K2_NotifyEnd(e, t) {
        var e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && !(!e.CharacterActorComponent || !(e = e
            .CharacterActorComponent.Entity) || !(e = e.GetComponent(57)) || (e.EndCaught(), 0))
    }
    GetNotifyName() {
        return "抓取绑定"
    }
}
TsAnimNotifyStateCaughtBinding.SphereTrace = void 0, exports.default = TsAnimNotifyStateCaughtBinding;
//# sourceMappingURL=TsAnimNotifyStateCaughtBinding.js.map
