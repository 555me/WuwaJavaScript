"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FollowShooterDrone = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../../../Core/Common/Time"),
    EntitySystem_1 = require("../../../../../../../Core/Entity/EntitySystem"),
    ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils"),
    Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    HudUnitUtils_1 = require("../../../../../../Module/HudUnit/Utils/HudUnitUtils"),
    ActorUtils_1 = require("../../../../../../Utils/ActorUtils"),
    LockOnUtils_1 = require("../../../../Common/Component/LockOn/LockOnUtils"),
    FollowShooterAttachStrategies_1 = require("./FollowShooterAttachStrategies"),
    deadEyeTag = 1172215447;
class FollowShooterDrone {
    static Xuf(t, r, o, a, i) {
        var e = r.CheckGetComponent(1)
            ?.Owner;
        if (e) {
            var l = e.GetComponentsByTag(UE.SceneComponent.StaticClass(), o);
            for (let o = 0, e = l.Num(); o < e; ++o) {
                var n = l.Get(o);
                n.IsValid() && t(r, n, a, i)
            }
        }
    }
    static iPm(o, e, t, r, a, i) {
        var l = i.ShouldAimAtLockOnTargetName;
        let n = !1;
        var e = ActorUtils_1.ActorUtils.GetEntityByActor(e, !1);
        if (e?.Valid && e.Entity?.Valid) {
            var s = e.Entity.CheckGetComponent(221);
            if (!s) return;
            for (let o = 0, e = a.AutoShootGameplayTagContainer.GameplayTags.Num(); o < e; ++o) {
                var c = a.AutoShootGameplayTagContainer.GameplayTags.Get(o);
                if (s.HasTag(c.TagId)) {
                    n = !0;
                    break
                }
            }
        }
        n && (e = o.GetComponent(44)) && (o = l.toString(), r.has(o) || r.set(o, -1), t <= i.AutoShootAngle) &&
            Time_1.Time.Now - r.get(o) >= i.AutoShootGapTime && (r.set(o, Time_1.Time.Now), e.BeginSkillAsync(i
                .AutoShootSkillId))
    }
    static ShouldUpdateRotationToAimAtLockOnTarget(e, o) {
        let t = void 0;
        "number" == typeof o ? t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(o) : o?.IsA(UE.Actor
            .StaticClass()) && (t = ActorUtils_1.ActorUtils.GetEntityByActor(o, !1));
        var r = t?.Entity?.CheckGetComponent(221);
        if (!r) return !1;
        for (let o = 0; o < e.StopUpdateRotationWhileHasTags.GameplayTags.Num(); ++o) {
            var a = e.StopUpdateRotationWhileHasTags.GameplayTags.Get(o);
            if (a && r.HasTag(a.TagId)) return !1
        }
        return !0
    }
    static lT0(o, e, t, r, a, i, l, n) {
        var s;
        FollowShooterDrone.ShouldUpdateRotationToAimAtLockOnTarget(n, a.Id) && (s = (0,
            FollowShooterAttachStrategies_1.getSceneComponentAttachStrategy)(i), s = (0,
            FollowShooterAttachStrategies_1.getFollowShooterAttachStrategy)(s), o = {
            DeltaTimeMs: o,
            RotationInterpSpeed: n.RotationInterpSpeed,
            RotateOffset: n.RotateOffset,
            AimTarget: e
        }, void 0 !== (e = s.UpdateTransform(i, o))) && t && r && FollowShooterDrone.iPm(a, t, e, r, l, n)
    }
    static Kuf(t, r, a) {
        if (r?.IsValid() && t.Valid)
            for (let o = 0, e = r.LockOnConfig.ArrayAutoAimConfig.Num(); o < e; ++o) {
                var i = r.LockOnConfig.ArrayAutoAimConfig.Get(o);
                FollowShooterDrone.Xuf(a, t, i.ShouldAimAtLockOnTargetName, r.LockOnConfig, i)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 72, "AllOwnerSceneComponentExecute 参数错误",
                ["FollowShooterConfig", r], ["entity", t.Id], ["Executor", a])
    }
    static SpecificOwnerSceneComponentExecute(t, r, a, i) {
        if (r && t.Valid && !FNameUtil_1.FNameUtil.IsNothing(a))
            for (let o = 0, e = r.LockOnConfig.ArrayAutoAimConfig.Num(); o < e; ++o) {
                var l = r.LockOnConfig.ArrayAutoAimConfig.Get(o);
                a.op_Equality(l.ShouldAimAtLockOnTargetName) && FollowShooterDrone.Xuf(i, t, a, r.LockOnConfig, l)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 72,
                "SpecificOwnerSceneComponentExecute 参数错误", ["FollowShooterConfig", r], ["entity", t.Id])
    }
    static AttachToByConfig(o, e, t, r, a, i) {
        var l = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(e);
        if (l) {
            var n = i.MapAttachToFollowingWhileHasTag.Get(l);
            if (n) {
                for (const s of (0, FollowShooterAttachStrategies_1.getAllFollowShooterAttachStrategies)()) s
                    .OnDetach(r, n);
                (0, FollowShooterAttachStrategies_1.getFollowShooterAttachStrategy)(n.AttachStrategy)
                .OnAttach(r, n, o), (0, FollowShooterAttachStrategies_1.setSceneComponentAttachStrategy)(r, n
                    .AttachStrategy)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 72, "AttachToByConfig 参数错误", ["TagId", e],
                ["AttachmentRule", n])
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 72, "AttachToByConfig 参数错误", ["TagId", e])
    }
    static ClearStrategyStatesForOwner(o, e) {
        FollowShooterDrone.Kuf(o, e, FollowShooterDrone._T0.bind(FollowShooterDrone))
    }
    static _T0(o, e, t, r) {
        (0, FollowShooterAttachStrategies_1.clearFollowShooterAttachStrategiesStateForSceneComponent)(e)
    }
    static SetHiddenInGame(o, e, t, r, a) {
        t.SetHiddenInGame(o, !0)
    }
    static UpdateTransformToAimAtLockOnTarget(o, e, t, r, a) {
        var i = LockOnUtils_1.LockOnUtils.GetLockOnTargetLocation(e);
        i && (i = new FollowShooterAttachStrategies_1.LockOnAimTarget(i), FollowShooterDrone.Kuf(o, r,
            FollowShooterDrone.lT0.bind(FollowShooterDrone, a, i, e, t)))
    }
    static UpdateTransformToCameraForward(o, e, t, r) {
        var a = t?.LockOnConfig.CameraForwardDistance ?? 0,
            a = new FollowShooterAttachStrategies_1.CameraAimTarget(a, e);
        FollowShooterDrone.Kuf(o, t, FollowShooterDrone.lT0.bind(FollowShooterDrone, r, a, void 0, void 0))
    }
    static async AsyncStartShootAtTargets(o, e, t, r, a) {
        var o = EntitySystem_1.EntitySystem.Get(o),
            i = o?.CheckGetComponent(1)
            ?.Owner,
            l = o?.CheckGetComponent(221);
        const n = o?.CheckGetComponent(44);
        if (i?.IsValid() && e?.IsValid() && 0 !== t.length && r?.IsValid() && l && n) {
            var s = UE.AIBlueprintHelperLibrary.GetAIController(i);
            if (s && s.CachedGameplayTasksComponent && UE.KuroStaticLibrary.IsImplementInterface(s
                    .CachedGameplayTasksComponent.GetClass(), UE.GameplayTaskOwnerInterface.StaticClass())) {
                const h = new CustomPromise_1.CustomPromise;
                if (ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_FollowShooterDeadEyeConfig_C", () => {
                        h.SetResult()
                    }), await h.Promise, ResourceSystem_1.ResourceSystem.GetLoadedType(
                        "BP_FollowShooterDeadEyeConfig_C") && r.IsA(UE.BP_FollowShooterDeadEyeConfig_C
                    .StaticClass())) {
                    const g = r.DeadEyeConfig;
                    var o = r.FinishDelayTime,
                        c = e.LockOnConfig.ArrayAutoAimConfig.Num();
                    if (0 === c) Log_1.Log.CheckError() && Log_1.Log.Error("Character", 72,
                        "[FollowShooterComponent]无可用射击辅助机", ["Config", e]);
                    else {
                        const u = [];
                        for (let o = 0; o < c; ++o) {
                            var _ = e.LockOnConfig.ArrayAutoAimConfig.Get(o),
                                S = g.Get(_.ShouldAimAtLockOnTargetName);
                            S && !FNameUtil_1.FNameUtil.IsNothing(_.ShouldAimAtLockOnTargetName) && ((_ = i
                                    .GetComponentsByTag(UE.SceneComponent.StaticClass(), _
                                        .ShouldAimAtLockOnTargetName)) && 1 === _.Num() ? u.push([_.Get(0),
                                S]) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 72,
                                    "[FollowShooterComponent]射击辅助机Tag重复或者遗漏", ["Config", e], ["components", _]))
                        }
                        if (!(u.length <= 0)) {
                            r = [...t].sort((o, e) => {
                                var t = new Vector2D_1.Vector2D,
                                    r = new Vector2D_1.Vector2D;
                                return HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(o
                                        .ToUeVector(), t), HudUnitUtils_1.HudUnitUtils.PositionUtil
                                    .ProjectWorldToScreen(e.ToUeVector(), r), r.X - t.X
                            });
                            const w = [];
                            for (let o = 0; o < Math.min(t.length, u.length); ++o) w.push(UE.NewArray(UE
                                .VectorDouble));
                            r.forEach((o, e) => {
                                e %= u.length;
                                w[e].Add(o.ToUeVector())
                            });
                            const C = [];
                            l?.AddTag(deadEyeTag);
                            for (let o = 0; o < w.length; ++o) {
                                var m = UE.AsyncTaskRotateSequence.D_StartRotateSequenceByTranslation(s
                                    .CachedGameplayTasksComponent, u[o][0], w[o]);
                                if (m) {
                                    const g = u[o][1],
                                        f = (m.AimSpeedDegPerSec = g.AimSpeedDegPerSec, m.AimToleranceDeg = g
                                            .AimToleranceDeg, m.bEaseIn = g.EaseIn, m.bEaseOut = g.EaseOut, m
                                            .bForceShortestRoute = g.ForceShortestRoute, m.PostFireDelay = g
                                            .PostFireDelay, m.RotateOffset = g.RotateOffset, a > MathUtils_1
                                            .MathUtils.SmallNumber && (m.TimeDilation = a), g.SkillId),
                                        F = new CustomPromise_1.CustomPromise;
                                    C.push(F.Promise), m.OnShootStepFired.Add((o, e) => {
                                        o?.IsValid() && (o = n.BeginSkillAsync(f, {
                                            Reason: "FollowShooterComponent.AsyncStartShootAtTargets"
                                        }), C.push(o))
                                    }), m.OnSequenceFinished.Add(o => {
                                        F.SetResult()
                                    }), m.ReadyForActivation()
                                } else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 72,
                                    "[FollowShooterComponent]  创建Task失败", ["Config", e], [
                                        "DeadEyeFollowShooter", u
                                    ])
                            }
                            await Promise.all(C);
                            const U = new CustomPromise_1.CustomPromise;
                            TimerSystem_1.GameplayTimerSystem.Delay(o => {
                                U.SetResult()
                            }, o), await U.Promise, l?.RemoveTag(deadEyeTag)
                        }
                    }
                }
            }
        }
    }
}
exports.FollowShooterDrone = FollowShooterDrone;
//# sourceMappingURL=FollowShooterDrone.js.map
