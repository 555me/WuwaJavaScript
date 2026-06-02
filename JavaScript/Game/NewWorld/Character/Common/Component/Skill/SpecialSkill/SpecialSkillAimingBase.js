"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialSkillAimingBase = exports.AimingLockOnInfo = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../../../../../Core/Define/QueryTypeDefine"),
    Vector_1 = require("../../../../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    HudUnitUtils_1 = require("../../../../../../Module/HudUnit/Utils/HudUnitUtils"),
    TraceElementCommon_1 = require("../../../../../../../Core/Utils/TraceElementCommon"),
    CombatLog_1 = require("../../../../../../Utils/CombatLog"),
    CampUtils_1 = require("../../../Blueprint/Utils/CampUtils"),
    LockOnUtils_1 = require("../../LockOn/LockOnUtils"),
    SkillUtils_1 = require("../SkillUtils"),
    SpecialSkillBase_1 = require("./SpecialSkillBase"),
    PROFILE_KEY = "SpecialSkillAimingBase_TraceDetectBlock";
class AimingLockOnInfo {
    constructor() {
        this.Target = void 0, this.SocketName = ""
    }
    Reset() {
        this.Target = void 0, this.SocketName = ""
    }
}
exports.AimingLockOnInfo = AimingLockOnInfo;
class SpecialSkillAimingBase extends SpecialSkillBase_1.SpecialSkillBase {
    constructor() {
        super(...arguments), this.GapTime = 200, this.Distance = 5e3, this.Hte = void 0, this.Lie = void 0, this.rqo = void 0, this.eMc = !1, this.Opu = void 0, this.HFt = 0, this.jma = new Vector2D_1.Vector2D, this.uzp = Vector_1.Vector.Create(), this.czp = Vector_1.Vector.Create()
    }
    OnStart() {
        this.Hte = this.SpecialSkillComponent.Entity.GetComponent(3), this.Lie = this.SpecialSkillComponent.Entity.GetComponent(220), this.Hte?.IsAutonomousProxy && (this.Opu = new AimingLockOnInfo, this.rqo = this.Lie.ListenForTagAddOrRemove(this.AimingTagId, (i, t) => {
            this.dzp(t)
        }), this.dzp(this.Lie.HasTag(this.AimingTagId)))
    }
    OnEnd() {
        this.ara(), this.rqo?.EndTask(), this.eMc && (this.eMc = !1, this.OnAimingEnd())
    }
    OnTick(i) {
        this.eMc && (0 === this.HFt && this.LockOn(), this.HFt += i, this.HFt > this.GapTime) && (this.HFt = 0)
    }
    OnAimingStart() {}
    OnAimingEnd() {
        this.HFt = 0
    }
    OnTargetLocked(i, t) {
        this.DoOnTargetLocked(i, t)
    }
    OnTargetUnlocked(i, t) {
        this.DoOnTargetUnlocked(i, t)
    }
    dzp(i) {
        this.eMc !== i && (this.ara(), this.eMc = i, this.HFt = 0, i ? this.OnAimingStart() : this.OnAimingEnd())
    }
    ara() {
        this.Opu?.Target && (this.OnTargetUnlocked(this.Opu.Target, this.Opu.SocketName), this.Opu.Reset(), EventSystem_1.EventSystem.Emit(this.SwitchLockTargetEventName, void 0, ""))
    }
    LockOnCircle(i, t) {
        this.JYp(i, i => {
            i = i.Size();
            return t < i ? Number.MAX_VALUE : i
        })
    }
    LockOnRect(i, s, r) {
        this.JYp(i, i => {
            var t = Math.abs(i.X),
                e = Math.abs(i.Y);
            return s < t || r < e ? Number.MAX_VALUE : i.Size()
        })
    }
    JYp(i, t) {
        var e = [],
            s = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(i, 496, e), this.Hte.Actor.Camp);
        let r = void 0;
        var o = new Set;
        for (const c of e)
            if (LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(c))
                if (c.Entity.GetComponent(187)) {
                    var n = c.Entity.GetComponent(2);
                    if (n) {
                        n = CampUtils_1.CampUtils.GetCampRelationship(n.Actor.Camp, s);
                        if (2 === n) {
                            n = c.Entity.GetComponent(0)?.GetEntityType();
                            if (n === Protocol_1.Aki.Protocol.kks.Proto_Monster) {
                                o.add(c);
                                n = c.Entity.GetComponent(3);
                                if (n?.LockOnParts?.size)
                                    for (var [, h] of n.LockOnParts) h.SoftLockValid && (h = this.CheckLockOnPoint(c, h.BoneNameString, t)) && (!r || h.Score < r.Score) && (r = h);
                                else {
                                    n = this.CheckLockOnPoint(c, "", t);
                                    n && (!r || n.Score < r.Score) && (r = n)
                                }
                            }
                        }
                    }
                } let l = r?.Handle,
            a = r?.SocketName ?? "";
        r && (this.czp.DeepCopy(this.Hte.ActorLocationProxy), i = r.Handle.Entity.GetComponent(1).Owner, e = this.mzp(this.czp, r.TargetLocation, i)) && (i = this.gzp(e, o)) && (l = i, a = ""), l === this.Opu.Target && a === this.Opu.SocketName || (this.Opu.Target && this.OnTargetUnlocked(this.Opu.Target, this.Opu.SocketName), l && this.OnTargetLocked(l, a), this.Opu.Target = l, this.Opu.SocketName = a, EventSystem_1.EventSystem.Emit(this.SwitchLockTargetEventName, l, a))
    }
    CheckLockOnPoint(i, t, e) {
        let s;
        s = t ? (this.GetBoneLocation(i, t, this.uzp), this.uzp) : i.Entity.GetComponent(1).ActorLocationProxy;
        var r = HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(s.ToUeVector(), this.jma);
        if (r) {
            r = e(this.jma);
            if (r !== Number.MAX_VALUE) {
                e = i.Entity.GetComponent(1).Owner;
                if (!e?.IsValid() || e.WasRecentlyRenderedOnScreen(0)) return {
                    Handle: i,
                    SocketName: t,
                    Score: r,
                    TargetLocation: Vector_1.Vector.Create(s)
                }
            }
        }
    }
    mzp(i, t, e) {
        if (!this.Lie?.HasTag(-471465943)) {
            SpecialSkillAimingBase.fzp || (SpecialSkillAimingBase.fzp = UE.NewObject(UE.TraceLineElement.StaticClass()), SpecialSkillAimingBase.fzp.bIsSingle = !0, SpecialSkillAimingBase.fzp.bIgnoreSelf = !0, SpecialSkillAimingBase.fzp.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.PawnMonster));
            var s = SpecialSkillAimingBase.fzp,
                i = (s.WorldContextObject = this.Hte.Owner, s.SetDrawDebugTrace(1), TraceElementCommon_1.TraceElementCommon.SetStartLocation(s, i), TraceElementCommon_1.TraceElementCommon.SetEndLocation(s, t), TraceElementCommon_1.TraceElementCommon.LineTrace(s, PROFILE_KEY));
            if (i && s.HitResult.bBlockingHit) {
                t = s.HitResult.Actors.Get(0), i = ModelManager_1.ModelManager.CreatureModel.GetEntityActorByChildActor(t) ?? t;
                if (i !== e) return i
            }
        }
    }
    gzp(i, t) {
        for (const e of t)
            if ((e.Entity?.GetComponent(1))?.Owner === i) return e
    }
    GetBoneLocation(i, t, e) {
        i = SkillUtils_1.SkillUtils.GetTargetSocketTransform(i.Entity, t, 0, "瞄准特殊技能", 2);
        i ? e.FromUeVector(i.GetLocation()) : e.Reset()
    }
}(exports.SpecialSkillAimingBase = SpecialSkillAimingBase).fzp = void 0;
//# sourceMappingURL=SpecialSkillAimingBase.js.map