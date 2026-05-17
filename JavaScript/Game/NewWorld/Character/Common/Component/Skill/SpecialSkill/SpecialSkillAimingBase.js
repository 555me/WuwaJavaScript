"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialSkillAimingBase = exports.AimingLockOnInfo = void 0;
const Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol"),
    Vector_1 = require("../../../../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    Global_1 = require("../../../../../../Global"),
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
        super(...arguments), this.GapTime = 200, this.Distance = 5e3, this.Radius = 500, this.ActorComp = void 0, this.CreatureDataComp = void 0, this.TagComp = void 0, this.TagTask = void 0, this.EnableLockOn = !1, this.Opu = void 0, this.TimeCount = 0, this.AimedTraceLineStart = Vector_1.Vector.Create(), this.ScreenPos = new Vector2D_1.Vector2D, this.TmpBoneLocation = Vector_1.Vector.Create()
    }
    OnStart() {
        this.ActorComp = this.SpecialSkillComponent.Entity.GetComponent(3), this.CreatureDataComp = this.SpecialSkillComponent.Entity.GetComponent(0), this.TagComp = this.SpecialSkillComponent.Entity.GetComponent(220), this.ActorComp?.IsAutonomousProxy && (this.Opu = new AimingLockOnInfo, this.TagTask = this.TagComp.ListenForTagAddOrRemove(this.AimingTagId, (i, t) => {
            this.Opu?.Target && (this.OnTargetUnlocked(this.Opu.Target, this.Opu.SocketName), this.Opu.Reset(), EventSystem_1.EventSystem.Emit(this.SwitchLockTargetEventName, void 0, "")), this.EnableLockOn = t, this.TimeCount = 0
        })), this.OnAimingStart()
    }
    OnEnd() {
        this.Opu?.Target && (this.OnTargetUnlocked(this.Opu.Target, this.Opu.SocketName), this.Opu.Reset(), EventSystem_1.EventSystem.Emit(this.SwitchLockTargetEventName, void 0, "")), this.TagTask?.EndTask(), this.OnAimingEnd()
    }
    OnTick(i) {
        this.EnableLockOn && (0 === this.TimeCount && this.LockOnCircle(this.Distance, this.Radius), this.TimeCount += i, this.TimeCount > this.GapTime) && (this.TimeCount = 0)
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
        var s = [],
            e = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(i, 496, s), this.ActorComp.Actor.Camp),
            h = (this.AimedTraceLineStart.FromUeVector(Global_1.Global.CharacterCameraManager.D_GetCameraLocation()), this.AimedTraceLineStart);
        let o = Number.MAX_VALUE,
            r = void 0,
            l = "";
        for (const d of s)
            if (LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(d))
                if (d.Entity.GetComponent(187)) {
                    var n = d.Entity.GetComponent(2);
                    if (n) {
                        n = CampUtils_1.CampUtils.GetCampRelationship(n.Actor.Camp, e);
                        if (2 === n) {
                            n = d.Entity.GetComponent(0)?.GetEntityType();
                            if (n === Protocol_1.Aki.Protocol.kks.Proto_Monster) {
                                var a, n = d.Entity.GetComponent(3);
                                if (n?.LockOnParts?.size)
                                    for (var [, c] of n.LockOnParts) c.SoftLockValid && (a = this.CheckLockOnPoint(d, c.BoneNameString, h, t, o)).Valid && a.ScreenDistance < o && (o = a.ScreenDistance, r = d, l = c.BoneNameString);
                                else {
                                    n = this.CheckLockOnPoint(d, "", h, t, o);
                                    n.Valid && n.ScreenDistance < o && (o = n.ScreenDistance, r = d, l = "")
                                }
                            }
                        }
                    }
                } r === this.Opu.Target && l === this.Opu.SocketName || (this.Opu.Target && this.OnTargetUnlocked(this.Opu.Target, this.Opu.SocketName), r && this.OnTargetLocked(r, l), this.Opu.Target = r, this.Opu.SocketName = l, EventSystem_1.EventSystem.Emit(this.SwitchLockTargetEventName, r, l))
    }
    CheckLockOnPoint(i, t, s, e, h) {
        let o = void 0;
        o = t ? (this.GetBoneLocation(i, t, this.TmpBoneLocation), this.TmpBoneLocation) : i.Entity.GetComponent(1).ActorLocationProxy;
        var t = HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(o.ToUeVector(), this.ScreenPos),
            r = this.ScreenPos.Size();
        return !t || e < r ? {
            Valid: !1,
            ScreenDistance: Number.MAX_VALUE
        } : h < r || (t = i.Entity.GetComponent(1).Owner, LockOnUtils_1.LockOnUtils.TraceDetectBlock(this.ActorComp.Actor, s, o, t, !1, this.TagComp)) ? {
            Valid: !1,
            ScreenDistance: r
        } : {
            Valid: !0,
            ScreenDistance: r
        }
    }
    GetBoneLocation(i, t, s) {
        i = SkillUtils_1.SkillUtils.GetTargetSocketTransform(i.Entity, t, 0, "瞄准特殊技能", 2);
        i ? s.FromUeVector(i.GetLocation()) : s.Reset()
    }
}
exports.SpecialSkillAimingBase = SpecialSkillAimingBase;
//# sourceMappingURL=SpecialSkillAimingBase.js.map