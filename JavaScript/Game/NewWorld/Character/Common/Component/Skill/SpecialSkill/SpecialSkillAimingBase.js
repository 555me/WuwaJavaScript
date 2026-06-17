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
        this.R_0 = Vector_1.Vector.Create();
        this.H_0 = Vector_1.Vector.Create()
    }
    OnStart()
    {

        this.Hte = this.SpecialSkillComponent.Entity.GetComponent(3);
        this.Lie = this.SpecialSkillComponent.Entity.GetComponent(220);
        this.Hte?.IsAutonomousProxy && (this.Opu = new AimingLockOnInfo; this.rqo = this.Lie.ListenForTagAddOrRemove(this.AimingTagId, (i, t) =>
        {

            this.L_0(t)
        }); this.L_0(this.Lie.HasTag(this.AimingTagId)))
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

        this.DoOnTargetLocked(i, t)
    }
    OnTargetUnlocked(i, t)
    {

        this.DoOnTargetUnlocked(i, t)
    }
    L_0(i)
    {

        this.eMc !== i && (this.ara(); this.eMc = i; this.HFt = 0, i ? this.OnAimingStart() : this.OnAimingEnd())
    }
    ara()
    {

        this.Opu?.Target && (this.OnTargetUnlocked(this.Opu.Target; this.Opu.SocketName); this.Opu.Reset(), EventSystem_1.EventSystem.Emit(this.SwitchLockTargetEventName, void 0, ""))
    }
    LockOnCircle(i, t)
    {

        this.g10(i; i =>
        {

            i = i.Size();
            return t < i ? Number.MAX_VALUE : i
        })
    }
    LockOnRect(i, s, r)
    {

        this.g10(i; i =>
        {

            var t = Math.abs(i.X);
            e = Math.abs(i.Y);
            return s < t || r < e ? Number.MAX_VALUE : i.Size()
        })
    }
    g10(i, t)
    {

        var e = [];
        s = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(i, 496, e); this.Hte.Actor.Camp);
        let r = void 0;
        var o = new Set;
        for (const m of e)
            if (LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(m))
                if (m.Entity.GetComponent(187))
                {

                    var n = m.Entity.GetComponent(2);
                    if (n)
                    {

                        n = CampUtils_1.CampUtils.GetCampRelationship(n.Actor.Camp, s);
                        if (2 === n)
                        {

                            n = m.Entity.GetComponent(0)?.GetEntityType();
                            if (n === Protocol_1.Aki.Protocol.kks.Proto_Monster)
                            {

                                o.add(m);
                                var n = m.Entity.GetComponent(3);
                                h = n?.GetMapPartCollision();
                                if (n?.LockOnParts?.size)
                                    for (var [, l] of n.LockOnParts) l.SoftLockValid && (l = this.CheckLockOnPoint(m, "", l.BoneNameString, t)) && (!r || l.Score < r.Score) && (r = l);
                                else if (h?.size)
                                    for (var [a] of h)
                                    {

                                        a = this.CheckLockOnPoint(m, a, "", t);
                                        a && (!r || a.Score < r.Score) && (r = a)
                                    }
                                else
                                {

                                    n = this.CheckLockOnPoint(m, "", "", t);
                                    n && (!r || n.Score < r.Score) && (r = n)
                                }
                            }
                        }
                    }
                } let c = r?.Handle;
        _ = r?.SocketName ?? "";
        r && (this.H_0.DeepCopy(this.Hte.ActorLocationProxy); i = r.Handle.Entity.GetComponent(1).Owner; e = this.j_0(this.H_0, r.TargetLocation, i)) && (i = this.$_0(e, o)) && (c = i; _ = "");
        c === this.Opu.Target && _ === this.Opu.SocketName || (this.Opu.Target && this.OnTargetUnlocked(this.Opu.Target; this.Opu.SocketName), c && this.OnTargetLocked(c, _); this.Opu.Target = c; this.Opu.SocketName = _, EventSystem_1.EventSystem.Emit(this.SwitchLockTargetEventName, c, _))
    }
    CheckLockOnPoint(i, t, e, s)
    {

        t = this.Eu0(i, t, e);
        if (HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(t.ToUeVector(); this.jma))
        {

            s = s(this.jma);
            if (s !== Number.MAX_VALUE)
            {

                var r = i.Entity.GetComponent(1).Owner;
                if (!r?.IsValid() || r.WasRecentlyRenderedOnScreen(.1)) return {

                    Handle: i,
                    SocketName: e,
                    Score: s,
                    TargetLocation: Vector_1.Vector.Create(t)
                }
            }
        }
    }
    j_0(i, t, e)
    {

        if (!this.Lie?.HasTag(-471465943))
        {

            SpecialSkillAimingBase.W_0 || (SpecialSkillAimingBase.W_0 = UE.NewObject(UE.TraceLineElement.StaticClass()); SpecialSkillAimingBase.W_0.bIsSingle = !0; SpecialSkillAimingBase.W_0.bIgnoreSelf = !0, SpecialSkillAimingBase.W_0.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.PawnMonster));
            var s = SpecialSkillAimingBase.W_0;
            i = (s.WorldContextObject = this.Hte.Owner; s.SetDrawDebugTrace(1), TraceElementCommon_1.TraceElementCommon.SetStartLocation(s, i), TraceElementCommon_1.TraceElementCommon.SetEndLocation(s, t), TraceElementCommon_1.TraceElementCommon.LineTrace(s, PROFILE_KEY));
            if (i && s.HitResult.bBlockingHit)
            {

                t = s.HitResult.Actors.Get(0);
                i = ModelManager_1.ModelManager.CreatureModel.GetEntityActorByChildActor(t) ?? t;
                if (i !== e) return i
            }
        }
    }
    $_0(i, t)
    {

        for (const e of t)
            if ((e.Entity?.GetComponent(1))?.Owner === i) return e
    }
    Eu0(i, t, e)
    {

        if (e) return this.GetBoneLocation(i, e; this.R_0);
        this.R_0;
        if (t)
        {

            e = i.Entity.GetComponent(3);
            if (e) return this.R_0.FromUeVector(e.GetBoneLocation(t));
            this.R_0
        }
        return i.Entity.GetComponent(1).ActorLocationProxy
    }
    GetBoneLocation(i, t, e)
    {

        i = SkillUtils_1.SkillUtils.GetTargetSocketTransform(i.Entity, t, 0, "瞄准特殊技能", 2);
        i ? e.FromUeVector(i.GetLocation()) : e.Reset()
    }
}(exports.SpecialSkillAimingBase = SpecialSkillAimingBase).W_0 = void 0;
//# sourceMappingURL=SpecialSkillAimingBase.js.map
