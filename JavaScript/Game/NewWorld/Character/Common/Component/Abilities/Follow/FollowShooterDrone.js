"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FollowShooterDrone = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../../../../../Core/Define/CommonDefine"),
    EntitySystem_1 = require("../../../../../../../Core/Entity/EntitySystem"),
    ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils"),
    MathCommon_1 = require("../../../../../../../Core/Utils/Math/MathCommon"),
    Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    Global_1 = require("../../../../../../Global"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    HudUnitUtils_1 = require("../../../../../../Module/HudUnit/Utils/HudUnitUtils"),
    ActorUtils_1 = require("../../../../../../Utils/ActorUtils"),
    LockOnUtils_1 = require("../../../../Common/Component/LockOn/LockOnUtils"),
    deadEyeTag = 1172215447;
class FollowShooterDrone {
    static xuf(t, r, o, a, i) {
        var e = r.CheckGetComponent(1)?.Owner;
        if (e) {
            var n = e.GetComponentsByTag(UE.SceneComponent.StaticClass(), o);
            for (let o = 0, e = n.Num(); o < e; ++o) {
                var l = n.Get(o);
                l.IsValid() && t(r, l, a, i)
            }
        }
    }
    static iPm(o, e, t, r, a, i) {
        var n = i.ShouldAimAtLockOnTargetName;
        let l = !1;
        var e = ActorUtils_1.ActorUtils.GetEntityByActor(e, !1);
        if (e?.Valid && e.Entity?.Valid) {
            var s = e.Entity.CheckGetComponent(217);
            if (!s) return;
            for (let o = 0, e = a.AutoShootGameplayTagContainer.GameplayTags.Num(); o < e; ++o) {
                var m = a.AutoShootGameplayTagContainer.GameplayTags.Get(o);
                if (s.HasTag(m.TagId)) {
                    l = !0;
                    break
                }
            }
        }
        l && (e = o.GetComponent(42)) && (o = n.toString(), r.has(o) || r.set(o, -1), t <= i.AutoShootAngle) && Time_1.Time.Now - r.get(o) >= i.AutoShootGapTime && (r.set(o, Time_1.Time.Now), e.BeginSkillAsync(i.AutoShootSkillId))
    }
    static ShouldUpdateRotationToAimAtLockOnTarget(e, o) {
        let t = void 0;
        "number" == typeof o ? t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(o) : o?.IsA(UE.Actor.StaticClass()) && (t = ActorUtils_1.ActorUtils.GetEntityByActor(o, !1));
        var r = t?.Entity?.CheckGetComponent(217);
        if (!r) return !1;
        for (let o = 0; o < e.StopUpdateRotationWhileHasTags.GameplayTags.Num(); ++o) {
            var a = e.StopUpdateRotationWhileHasTags.GameplayTags.Get(o);
            if (a && r.HasTag(a.TagId)) return !1
        }
        return !0
    }
    static gnm(o, e, t, r, a, i, n) {
        var l, s;
        FollowShooterDrone.ShouldUpdateRotationToAimAtLockOnTarget(n, r.Id) && (l = LockOnUtils_1.LockOnUtils.GetLockOnTargetLocation(o)) && (a.SetAbsolute(!1, !0, !1), s = a.D_K2_GetComponentToWorld(), l = UE.KismetMathLibrary.D_FindLookAtRotation(s.GetLocation(), l).Quaternion().op_Multiply(n.RotateOffset.Quaternion()), s = s.GetRotation().AngularDistance(l) * MathCommon_1.MathCommon.RadToDeg, FollowShooterDrone.iPm(r, o, s, e, i, n), r = UE.KismetMathLibrary.RInterpTo(a.K2_GetComponentRotation(), l.Rotator(), t / CommonDefine_1.MILLIONSECOND_PER_SECOND, n.RotationInterpSpeed), a.K2_SetWorldRotation(r, !1, void 0, !0))
    }
    static Uuf(t, r, a) {
        if (r?.IsValid() && t.Valid)
            for (let o = 0, e = r.LockOnConfig.ArrayAutoAimConfig.Num(); o < e; ++o) {
                var i = r.LockOnConfig.ArrayAutoAimConfig.Get(o);
                FollowShooterDrone.xuf(a, t, i.ShouldAimAtLockOnTargetName, r.LockOnConfig, i)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 72, "AllOwnerSceneComponentExecute 参数错误", ["FollowShooterConfig", r], ["entity", t.Id], ["Executor", a])
    }
    static sPf(o, e, t, r, a, i) {
        FollowShooterDrone.ShouldUpdateRotationToAimAtLockOnTarget(i, t.Id) && (t = Global_1.Global.CharacterCameraManager.D_GetActorForwardVector(), t = Global_1.Global.CharacterCameraManager.D_GetCameraLocation().op_Addition(t.op_Multiply(a.CameraForwardDistance)), a = UE.KuroAnimMathLibrary.LookRotation_ForwardFirst(t.op_Subtraction(r.D_K2_GetComponentLocation()).GetSafeNormal(MathUtils_1.MathUtils.KindaSmallNumber).op_ToVector(), o).Quaternion().op_Multiply(i.RotateOffset.Quaternion()).Rotator(), t = UE.KismetMathLibrary.RInterpTo(r.K2_GetComponentRotation(), a, e / CommonDefine_1.MILLIONSECOND_PER_SECOND, i.RotationInterpSpeed), r.K2_SetWorldRotation(t, !1, void 0, !0))
    }
    static SpecificOwnerSceneComponentExecute(t, r, a, i) {
        if (r && t.Valid && !FNameUtil_1.FNameUtil.IsNothing(a))
            for (let o = 0, e = r.LockOnConfig.ArrayAutoAimConfig.Num(); o < e; ++o) {
                var n = r.LockOnConfig.ArrayAutoAimConfig.Get(o);
                a.op_Equality(n.ShouldAimAtLockOnTargetName) && FollowShooterDrone.xuf(i, t, a, r.LockOnConfig, n)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 72, "SpecificOwnerSceneComponentExecute 参数错误", ["FollowShooterConfig", r], ["entity", t.Id])
    }
    static AttachToByConfig(o, e, t, r, a, i) {
        var n = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(e);
        n ? (i = i.MapAttachToFollowingWhileHasTag.Get(n)) ? (r.K2_DetachFromComponent(i.DetachLocationRule, i.DetachRotationRule, i.DetachScaleRule, !1), r.K2_AttachToComponent(o, i.Socket, i.AttachLocationRule, i.AttachRotationRule, i.AttachScaleRule, !1), r.SetAbsolute(i.AbsoluteLocation, i.AbsoluteRotation, i.AbsoluteScale)) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 72, "AttachToByConfig 参数错误", ["TagId", e], ["AttachmentRule", i]) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 72, "AttachToByConfig 参数错误", ["TagId", e])
    }
    static SetHiddenInGame(o, e, t, r, a) {
        t.SetHiddenInGame(o, !0)
    }
    static UpdateRotationToAimAtLockOnTarget(o, e, t, r, a) {
        FollowShooterDrone.Uuf(o, r, FollowShooterDrone.gnm.bind(FollowShooterDrone, e, t, a))
    }
    static UpdateRotationToCameraForward(o, e, t, r) {
        FollowShooterDrone.Uuf(o, t, FollowShooterDrone.sPf.bind(FollowShooterDrone, e, r))
    }
    static async AsyncStartShootAtTargets(o, e, t, r, a) {
        var o = EntitySystem_1.EntitySystem.Get(o),
            i = o?.CheckGetComponent(1)?.Owner,
            n = o?.CheckGetComponent(217);
        const l = o?.CheckGetComponent(42);
        if (i?.IsValid() && e?.IsValid() && 0 !== t.length && r?.IsValid() && n && l) {
            var s = UE.AIBlueprintHelperLibrary.GetAIController(i);
            if (s && s.CachedGameplayTasksComponent && UE.KuroStaticLibrary.IsImplementInterface(s.CachedGameplayTasksComponent.GetClass(), UE.GameplayTaskOwnerInterface.StaticClass())) {
                const U = new CustomPromise_1.CustomPromise;
                if (ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_FollowShooterDeadEyeConfig_C", () => {
                        U.SetResult()
                    }), await U.Promise, ResourceSystem_1.ResourceSystem.GetLoadedType("BP_FollowShooterDeadEyeConfig_C") && r.IsA(UE.BP_FollowShooterDeadEyeConfig_C.StaticClass())) {
                    const u = r.DeadEyeConfig;
                    var o = r.FinishDelayTime,
                        m = e.LockOnConfig.ArrayAutoAimConfig.Num();
                    if (0 === m) Log_1.Log.CheckError() && Log_1.Log.Error("Character", 72, "[FollowShooterComponent]无可用射击辅助机", ["Config", e]);
                    else {
                        const h = [];
                        for (let o = 0; o < m; ++o) {
                            var c = e.LockOnConfig.ArrayAutoAimConfig.Get(o),
                                _ = u.Get(c.ShouldAimAtLockOnTargetName);
                            _ && !FNameUtil_1.FNameUtil.IsNothing(c.ShouldAimAtLockOnTargetName) && ((c = i.GetComponentsByTag(UE.SceneComponent.StaticClass(), c.ShouldAimAtLockOnTargetName)) && 1 === c.Num() ? h.push([c.Get(0), _]) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 72, "[FollowShooterComponent]射击辅助机Tag重复或者遗漏", ["Config", e], ["components", c]))
                        }
                        if (!(h.length <= 0)) {
                            r = [...t].sort((o, e) => {
                                var t = new Vector2D_1.Vector2D,
                                    r = new Vector2D_1.Vector2D;
                                return HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(o.ToUeVector(), t), HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(e.ToUeVector(), r), r.X - t.X
                            });
                            const S = [];
                            for (let o = 0; o < Math.min(t.length, h.length); ++o) S.push(UE.NewArray(UE.VectorDouble));
                            r.forEach((o, e) => {
                                e %= h.length;
                                S[e].Add(o.ToUeVector())
                            });
                            const g = [];
                            n?.AddTag(deadEyeTag);
                            for (let o = 0; o < S.length; ++o) {
                                var C = UE.AsyncTaskRotateSequence.D_StartRotateSequenceByTranslation(s.CachedGameplayTasksComponent, h[o][0], S[o]);
                                if (C) {
                                    const u = h[o][1],
                                        w = (C.AimSpeedDegPerSec = u.AimSpeedDegPerSec, C.AimToleranceDeg = u.AimToleranceDeg, C.bEaseIn = u.EaseIn, C.bEaseOut = u.EaseOut, C.bForceShortestRoute = u.ForceShortestRoute, C.PostFireDelay = u.PostFireDelay, C.RotateOffset = u.RotateOffset, a > MathUtils_1.MathUtils.SmallNumber && (C.TimeDilation = a), u.SkillId),
                                        d = new CustomPromise_1.CustomPromise;
                                    g.push(d.Promise), C.OnShootStepFired.Add((o, e) => {
                                        o?.IsValid() && (o = l.BeginSkillAsync(w, {
                                            Reason: "FollowShooterComponent.AsyncStartShootAtTargets"
                                        }), g.push(o))
                                    }), C.OnSequenceFinished.Add(o => {
                                        d.SetResult()
                                    }), C.ReadyForActivation()
                                } else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 72, "[FollowShooterComponent]  创建Task失败", ["Config", e], ["DeadEyeFollowShooter", h])
                            }
                            await Promise.all(g);
                            const f = new CustomPromise_1.CustomPromise;
                            TimerSystem_1.GameplayTimerSystem.Delay(o => {
                                f.SetResult()
                            }, o), await f.Promise, n?.RemoveTag(deadEyeTag)
                        }
                    }
                }
            }
        }
    }
}
exports.FollowShooterDrone = FollowShooterDrone;
//# sourceMappingURL=FollowShooterDrone.js.map