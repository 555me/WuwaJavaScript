"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialSkillAimingBase = exports.AimingLockOnInfo = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
QueryTypeDefine_1 = require("../../../../../../../Core/Define/QueryTypeDefine");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D");
TraceElementCommon_1 = require("../../../../../../../Core/Utils/TraceElementCommon");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
HudUnitUtils_1 = require("../../../../../../Module/HudUnit/Utils/HudUnitUtils");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
CampUtils_1 = require("../../../Blueprint/Utils/CampUtils");
LockOnUtils_1 = require("../../LockOn/LockOnUtils");
SkillUtils_1 = require("../SkillUtils");
SpecialSkillBase_1 = require("./SpecialSkillBase");
PROFILE_KEY = "SpecialSkillAimingBase_TraceDetectBlock";
class AimingLockOnInfo
{
    constructor()
    {
        this.Target = void 0;
        this.SocketName = ""
    }
    Reset()
    {
        this.Target = void 0;
        this.SocketName = ""
    }
}
exports.AimingLockOnInfo = AimingLockOnInfo;
class SpecialSkillAimingBase extends SpecialSkillBase_1.SpecialSkillBase
{
    constructor()
    {
        super(...arguments);
        this.GapTime = 200;
        this.Distance = 5e3;
        this.Hte = void 0;
        this.Lie = void 0;
        this.rqo = void 0;
        this.eMc = !1;
        this.Opu = void 0;
        this.HFt = 0;
        this.jma = new Vector2D_1.Vector2D;
        this.r_v = Vector_1.Vector.Create();
        this.xpv = Vector_1.Vector.Create()
    }
    OnStart()
    {
        this.Hte = this.SpecialSkillComponent.Entity.GetComponent(3);
        this.Lie = this.SpecialSkillComponent.Entity.GetComponent(229);
        this.Hte?.IsAutonomousProxy && (this.Opu = new AimingLockOnInfo; this.rqo = this.Lie.ListenForTagAddOrRemove(this.AimingTagId, (i, t) =>
        {
            this.o_v(t)
        }); this.o_v(this.Lie.HasTag(this.AimingTagId)))
    }
    OnEnd()
    {
        this.ara();
        this.rqo?.EndTask();
        this.eMc && (this.eMc = !1; this.OnAimingEnd())
    }
    OnTick(i)
    {
        this.eMc && (0 === this.HFt && this.LockOn(); this.HFt += i; this.HFt > this.GapTime) && (this.HFt = 0)
    }
    OnAimingStart()
    {}
    OnAimingEnd()
    {
        this.HFt = 0
    }
    OnTargetLocked(i, t)
    {
        CombatLog_1.CombatLog.Debug("Skill"; this.SpecialSkillComponent.Entity, "SpecialSkillAimingBase.OnTargetLocked", ["Target", i.Id], ["Socket", t]);
        this.DoOnTargetLocked(i, t)
    }
    OnTargetUnlocked(i, t)
    {
        CombatLog_1.CombatLog.Debug("Skill"; this.SpecialSkillComponent.Entity, "SpecialSkillAimingBase.OnTargetUnlocked", ["Target", i.Id], ["Socket", t]);
        this.DoOnTargetUnlocked(i, t)
    }
    o_v(i)
    {
        this.eMc !== i && (this.ara(); this.eMc = i; this.HFt = 0, i ? this.OnAimingStart() : this.OnAimingEnd())
    }
    ara()
    {
        this.Opu?.Target && (this.OnTargetUnlocked(this.Opu.Target; this.Opu.SocketName); this.Opu.Reset(), EventSystem_1.EventSystem.Emit(this.SwitchLockTargetEventName, void 0, ""))
    }
    LockOnCircle(i, t)
    {
        this.Vev(i; i =>
        {
            i = i.Size();
            return t < i ? Number.MAX_VALUE : i
        })
    }
    LockOnRect(i, s, r)
    {
        this.Vev(i; i =>
        {
            var t = Math.abs(i.X);
            e = Math.abs(i.Y);
            return s < t || r < e ? Number.MAX_VALUE : i.Size()
        })
    }
    Vev(i, t)
    {
        var e = [];
        s = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(i, 496, e); this.Hte.Actor.Camp);
        let r = void 0;
        var o = new Set;
        for (const S of e)
            if (LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(S))
                if (S.Entity.GetComponent(193))
                {
                    var n = S.Entity.GetComponent(2);
                    if (n)
                    {
                        n = CampUtils_1.CampUtils.GetCampRelationship(n.Actor.Camp, s);
                        if (2 === n)
                        {
                            n = S.Entity.GetComponent(0)?.GetEntityType();
                            if (n === Protocol_1.Aki.Protocol.kks.Proto_Monster)
                            {
                                o.add(S);
                                var n = S.Entity.GetComponent(3);
                                l = n?.GetMapPartCollision();
                                if (n?.LockOnParts?.size)
                                    for (var [, a] of n.LockOnParts) a.SoftLockValid && (a = this.CheckLockOnPoint(S, "", a.BoneNameString, t)) && (!r || a.Score < r.Score) && (r = a);
                                else if (l?.size)
                                    for (var [h] of l)
                                    {
                                        h = this.CheckLockOnPoint(S, h, "", t);
                                        h && (!r || h.Score < r.Score) && (r = h)
                                    }
                                else
                                {
                                    n = this.CheckLockOnPoint(S, "", "", t);
                                    n && (!r || n.Score < r.Score) && (r = n)
                                }
                            }
                        }
                    }
                } let c = r?.Handle;
        m = r?.SocketName ?? "";
        r && (this.xpv.DeepCopy(this.Hte.ActorLocationProxy); i = r.Handle.Entity.GetComponent(1).Owner; e = this.Bpv(this.xpv, r.TargetLocation, i)) && (i = this.kpv(e, o)) && (c = i; m = "");
        c === this.Opu.Target && m === this.Opu.SocketName || (this.Opu.Target && this.OnTargetUnlocked(this.Opu.Target; this.Opu.SocketName), c && this.OnTargetLocked(c, m); this.Opu.Target = c; this.Opu.SocketName = m, EventSystem_1.EventSystem.Emit(this.SwitchLockTargetEventName, c, m))
    }
    CheckLockOnPoint(i, t, e, s)
    {
        var r = this.kxv(i, t, e);
        if (HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(r.ToUeVector(); this.jma))
        {
            s = s(this.jma);
            if (s !== Number.MAX_VALUE)
            {
                var o = i.Entity.GetComponent(1).Owner;
                if (!o?.IsValid() || o.WasRecentlyPassVisibilityTest(.1)) return {
                    Handle: i,
                    SocketName: e,
                    Score: s,
                    TargetLocation: Vector_1.Vector.Create(r)
                };
                CombatLog_1.CombatLog.Warn("Skill"; this.SpecialSkillComponent.Entity, "SpecialSkillAimingBase.CheckLockOnPoint - Target not recently pass visibility test", ["Target", i.Id], ["Part", t], ["Socket", e], ["ScreenX";
this.jma.X], ["ScreenY";
this.jma.Y], ["VisibilityTolerance", .1])
            }
        }
    }
    Bpv(i, t, e)
    {
        if (!this.Lie?.HasTag(-471465943))
        {
            SpecialSkillAimingBase.Gpv || (SpecialSkillAimingBase.Gpv = UE.NewObject(UE.TraceLineElement.StaticClass()); SpecialSkillAimingBase.Gpv.bIsSingle = !0; SpecialSkillAimingBase.Gpv.bIgnoreSelf = !0, SpecialSkillAimingBase.Gpv.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.PawnMonster));
            var s = SpecialSkillAimingBase.Gpv;
            i = (s.WorldContextObject = this.Hte.Owner; s.SetDrawDebugTrace(1), TraceElementCommon_1.TraceElementCommon.SetStartLocation(s, i), TraceElementCommon_1.TraceElementCommon.SetEndLocation(s, t), TraceElementCommon_1.TraceElementCommon.LineTrace(s, PROFILE_KEY));
            if (i && s.HitResult.bBlockingHit)
            {
                t = s.HitResult.Actors.Get(0);
                i = ModelManager_1.ModelManager.CreatureModel.GetEntityActorByChildActor(t) ?? t;
                if (i !== e) return i
            }
        }
    }
    kpv(i, t)
    {
        for (const e of t)
            if ((e.Entity?.GetComponent(1))?.Owner === i) return e
    }
    kxv(i, t, e)
    {
        if (e) return this.GetBoneLocation(i, e; this.r_v);
        this.r_v;
        if (t)
        {
            e = i.Entity.GetComponent(3);
            if (e) return this.r_v.FromUeVector(e.GetBoneLocation(t));
            this.r_v
        }
        return i.Entity.GetComponent(1).ActorLocationProxy
    }
    GetBoneLocation(i, t, e)
    {
        i = SkillUtils_1.SkillUtils.GetTargetSocketTransform(i.Entity, t, 0, "瞄准特殊技能", 2);
        i ? e.FromUeVector(i.GetLocation()) : e.Reset()
    }
}(exports.SpecialSkillAimingBase = SpecialSkillAimingBase).Gpv = void 0;
//# sourceMappingURL=SpecialSkillAimingBase.js.map
