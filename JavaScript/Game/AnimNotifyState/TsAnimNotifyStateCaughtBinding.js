"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Protocol_1 = require("../../Core/Define/Net/Protocol");
QueryTypeDefine_1 = require("../../Core/Define/QueryTypeDefine");
Vector_1 = require("../../Core/Utils/Math/Vector");
TraceElementCommon_1 = require("../../Core/Utils/TraceElementCommon");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
GlobalData_1 = require("../GlobalData");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
PROFILE_KEY = "FightCameraLogicComponent_CheckCollision_ExecutionAdjust";
AIRWALL_PORFILENAME = "InvisibleWall";
class TsAnimNotifyStateCaughtBinding extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.CaughtIds = void 0;
        this.DetectionRadius = 500
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, t, i)
    {
        var r;
        e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && !!(e = e.CharacterActorComponent.Entity) && (t = e.GetComponent(230)?.CreateAnimNotifyContent(t.GetName(); this.exportIndex); r = e.GetComponent(45), !!(e = e.GetComponent(58))) && (0 < this.DetectionRadius && this.CheckPosition(e); e.SetCaughtBindingAnsInfo(t), e.BeginCaught(this.CaughtIds, r?.CurrentSkill?.SkillId ?? 0), !0)
    }
    CheckPosition(i)
    {
        for (let e = 0; e < this.CaughtIds.Num(); e++)
        {
            var r = this.CaughtIds.Get(e);
            o = i.Entity.GetComponent(3);
            r = i.PendingCaughtList.get(r);
            if (!r) return;
            TsAnimNotifyStateCaughtBinding.InitTrace();
            var a = o?.ActorLocationProxy;
            s = TsAnimNotifyStateCaughtBinding.SphereTrace;
            n = (TraceElementCommon_1.TraceElementCommon.SetStartLocation(s, a), TraceElementCommon_1.TraceElementCommon.SetEndLocation(s, a); s.Radius = this.DetectionRadius, TraceElementCommon_1.TraceElementCommon.SphereTrace(s, PROFILE_KEY));
            if (!n) return;
            let t = !1;
            var c = s.HitResult.ItemArray;
            for (let e = 0; e < s.HitResult.GetHitCount(); e++)
            {
                var u = c.Get(e);
                if (UE.KuroCollisionLibrary.GetCollisionProfileName(s.HitResult?.Components.Get(e), u)?.toString().includes(AIRWALL_PORFILENAME))
                {
                    t = !0;
                    break
                }
            }
            if (!t) return;
            var _;
            n = r[0].GetComponent(0);
            n?.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Monster && (n = Vector_1.Vector.Create(n?.GetInitLocation()); a = Vector_1.Vector.Create(a); _ = Vector_1.Vector.Create(), n.Subtraction(a, _), _.Normalize(), _.Multiply(this.DetectionRadius, _); n = Vector_1.Vector.Create(o?.ActorLocation).AdditionEqual(_), o?.SetActorLocation(n.ToUeVector(), "ExecutionAdjustMove", !1); a = r[0].GetComponent(3); o = Vector_1.Vector.Create(a?.ActorLocation).AdditionEqual(_), r[0].GetComponent(3)?.SetActorLocation(o.ToUeVector(), "ExecutionAdjustMove", !1))
        }
    }
    static InitTrace()
    {
        this.SphereTrace = UE.NewObject(UE.TraceSphereElement.StaticClass());
        this.SphereTrace.bIsSingle = !1;
        this.SphereTrace.bIgnoreSelf = !0;
        this.SphereTrace.bTraceComplex = !0;
        this.SphereTrace.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic);
        this.SphereTrace.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStaticIgnoreBullet);
        this.SphereTrace.WorldContextObject = GlobalData_1.GlobalData.World
    }
    K2_NotifyEnd(e, t)
    {
        var e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && !(!e.CharacterActorComponent || !(e = e.CharacterActorComponent.Entity) || !(e = e.GetComponent(58)) || (e.EndCaught(), 0))
    }
    GetNotifyName()
    {
        return "抓取绑定"
    }
}
TsAnimNotifyStateCaughtBinding.SphereTrace = void 0;
exports.default = TsAnimNotifyStateCaughtBinding;
//# sourceMappingURL=TsAnimNotifyStateCaughtBinding.js.map
