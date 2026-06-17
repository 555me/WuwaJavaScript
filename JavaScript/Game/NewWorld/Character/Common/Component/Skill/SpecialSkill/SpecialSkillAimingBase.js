"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialSkillAimingBase = exports.AimingLockOnInfo = void 0;
const Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol"),
    Vector_1 = require("../../../../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    HudUnitUtils_1 = require("../../../../../../Module/HudUnit/Utils/HudUnitUtils"),
    CombatLog_1 = require("../../../../../../Utils/CombatLog"),
    CampUtils_1 = require("../../../Blueprint/Utils/CampUtils"),
    LockOnUtils_1 = require("../../LockOn/LockOnUtils"),
    SkillUtils_1 = require("../SkillUtils"),
    SpecialSkillBase_1 = require("./SpecialSkillBase");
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
        super(...arguments), this.GapTime = 200, this.Distance = 5e3, this.ActorComp = void 0, this
            .CreatureDataComp = void 0, this.TagComp = void 0, this.TagTask = void 0, this.EnableLockOn = !1,
            this.Opu = void 0, this.TimeCount = 0, this.ScreenPos = new Vector2D_1.Vector2D, this
            .TmpBoneLocation = Vector_1.Vector.Create()
    }
    OnStart() {
        this.ActorComp = this.SpecialSkillComponent.Entity.GetComponent(3), this.CreatureDataComp = this
            .SpecialSkillComponent.Entity.GetComponent(0), this.TagComp = this.SpecialSkillComponent.Entity
            .GetComponent(221), this.ActorComp?.IsAutonomousProxy && (this.Opu = new AimingLockOnInfo, this
                .TagTask = this.TagComp.ListenForTagAddOrRemove(this.AimingTagId, (i, t) => {
                    this.Opu?.Target && (this.OnTargetUnlocked(this.Opu.Target, this.Opu.SocketName), this
                        .Opu.Reset(), EventSystem_1.EventSystem.Emit(this.SwitchLockTargetEventName,
                            void 0, "")), this.EnableLockOn = t, this.TimeCount = 0
                })), this.OnAimingStart()
    }
    OnEnd() {
        this.Opu?.Target && (this.OnTargetUnlocked(this.Opu.Target, this.Opu.SocketName), this.Opu.Reset(),
                EventSystem_1.EventSystem.Emit(this.SwitchLockTargetEventName, void 0, "")), this.TagTask
            ?.EndTask(), this.OnAimingEnd()
    }
    OnTick(i) {
        this.EnableLockOn && (0 === this.TimeCount && this.LockOn(), this.TimeCount += i, this.TimeCount > this
            .GapTime) && (this.TimeCount = 0)
    }
    OnAimingStart() {}
    OnAimingEnd() {}
    OnTargetLocked(i, t) {
        this.DoOnTargetLocked(i, t)
    }
    OnTargetUnlocked(i, t) {
        this.DoOnTargetUnlocked(i, t)
    }
    LockOnCircle(i, t) {
        this.wz0(i, i => {
            i = i.Size();
            return t < i ? Number.MAX_VALUE : i
        })
    }
    LockOnRect(i, e, o) {
        this.wz0(i, i => {
            var t = Math.abs(i.X),
                s = Math.abs(i.Y);
            return e < t || o < s ? Number.MAX_VALUE : i.Size()
        })
    }
    wz0(i, t) {
        var s = [],
            e = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(i, 496, s), this.ActorComp.Actor
                .Camp);
        let o = Number.MAX_VALUE,
            h = void 0,
            r = "";
        for (const c of s)
            if (LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(c))
                if (c.Entity.GetComponent(188)) {
                    var n = c.Entity.GetComponent(2);
                    if (n) {
                        n = CampUtils_1.CampUtils.GetCampRelationship(n.Actor.Camp, e);
                        if (2 === n) {
                            n = c.Entity.GetComponent(0)
                                ?.GetEntityType();
                            if (n === Protocol_1.Aki.Protocol.kks.Proto_Monster) {
                                var l, n = c.Entity.GetComponent(3);
                                if (n?.LockOnParts?.size)
                                    for (var [, a] of n.LockOnParts) a.SoftLockValid && (l = this
                                            .CheckLockOnPoint(c, a.BoneNameString, t, o))
                                        .Valid && l.Score < o && (o = l.Score, h = c, r = a.BoneNameString);
                                else {
                                    n = this.CheckLockOnPoint(c, "", t, o);
                                    n.Valid && n.Score < o && (o = n.Score, h = c, r = "")
                                }
                            }
                        }
                    }
                } h === this.Opu.Target && r === this.Opu.SocketName || (this.Opu.Target && this
            .OnTargetUnlocked(this.Opu.Target, this.Opu.SocketName), h && this.OnTargetLocked(h, r), this
            .Opu.Target = h, this.Opu.SocketName = r, EventSystem_1.EventSystem.Emit(this
                .SwitchLockTargetEventName, h, r))
    }
    CheckLockOnPoint(i, t, s, e) {
        let o = void 0;
        o = t ? (this.GetBoneLocation(i, t, this.TmpBoneLocation), this.TmpBoneLocation) : i.Entity
            .GetComponent(1)
            .ActorLocationProxy;
        var t = HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(o.ToUeVector(), this.ScreenPos);
        return !t || (t = s(this.ScreenPos)) === Number.MAX_VALUE ? {
                Valid: !1,
                Score: Number.MAX_VALUE
            } : e < t || (s = i.Entity.GetComponent(1)
                .Owner)
            ?.IsValid() && !s.WasRecentlyRenderedOnScreen(0) ? {
                Valid: !1,
                Score: t
            } : {
                Valid: !0,
                Score: t
            }
    }
    GetBoneLocation(i, t, s) {
        i = SkillUtils_1.SkillUtils.GetTargetSocketTransform(i.Entity, t, 0, "瞄准特殊技能", 2);
        i ? s.FromUeVector(i.GetLocation()) : s.Reset()
    }
}
exports.SpecialSkillAimingBase = SpecialSkillAimingBase;
//# sourceMappingURL=SpecialSkillAimingBase.js.map
