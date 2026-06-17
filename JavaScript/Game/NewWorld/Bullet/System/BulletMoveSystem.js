"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletMoveSystem = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    Time_1 = require("../../../../Core/Common/Time"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    PerformanceController_1 = require("../../../../Core/Performance/PerformanceController"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    StatDefine_1 = require("../../../Common/StatDefine"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    GlobalData_1 = require("../../../GlobalData"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CombatMessage_1 = require("../../../Module/CombatMessage/CombatMessage"),
    ColorUtils_1 = require("../../../Utils/ColorUtils"),
    BulletStaticFunction_1 = require("../../Bullet/BulletStaticMethod/BulletStaticFunction"),
    BulletConstant_1 = require("../BulletConstant"),
    BulletController_1 = require("../BulletController"),
    BulletUtil_1 = require("../BulletUtil"),
    BulletPool_1 = require("../Model/BulletPool"),
    BulletSystemBase_1 = require("./BulletSystemBase"),
    MIN_HEIGHT_FOLLOW_TARGET = 1200;
class BulletMoveSystem extends BulletSystemBase_1.BulletSystemBase {
        constructor() {
            super(...arguments), this.mie = 0
        }
        OnTick(t) {
            BulletMoveSystem.gW.Start();
            let e = 0;
            for (const r of ModelManager_1.ModelManager.BulletModel.GetBulletEntityMap()
                    .values()) {
                PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest && (e = cpp_1.KuroTime
                    .GetMilliseconds64());
                var l = r.GetBulletInfo(),
                    o = l.Actor.CustomTimeDilation * l.Entity.TimeDilation;
                if (this.mie = t * TimeUtil_1.TimeUtil.Millisecond * o, !l.NeedDestroy && l.IsInit && !l.IsFrozen) {
                    if (!BulletUtil_1.BulletUtil.CheckBulletAttackerExist(l)) {
                        BulletController_1.BulletController.DestroyBullet(l.BulletEntityId, !1);
                        continue
                    }
                    StatDefine_1.BATTLESTAT_ENABLED && BulletController_1.BulletController.GetBulletMoveTickStat(l
                            .BulletRowName)
                        .Start();
                    try {
                        this.dXs(l, t), l.BulletDataMain.Execution.MovementReplaced ? l.ActionLogicComponent
                            .ActionTickMovement(t) : (this.NWo(l), this.OWo(l), this.kWo(l), this.FWo(l), l
                                .ApplyCacheLocationAndRotation()), l.MoveInfo.LastFramePosition.FromUeVector(l
                                .ActorComponent.ActorLocationProxy)
                    } catch (t) {
                        t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Bullet", 17,
                            "BulletMoveTick Error", t, ["BulletEntityId", l.BulletEntityId], ["BulletRowName", l
                                .BulletRowName
                            ], ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17,
                            "BulletMoveTick Error", ["EntityId", l.BulletEntityId], ["BulletRowName", l
                                .BulletRowName
                            ], ["error", t])
                    }
                    StatDefine_1.BATTLESTAT_ENABLED && BulletController_1.BulletController.GetBulletMoveTickStat(l
                            .BulletRowName)
                        .Stop()
                }
                PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest && PerformanceController_1
                    .PerformanceController.CollectTickPerformanceInfo("Bullet", !0, cpp_1.KuroTime
                        .GetMilliseconds64() - e, 1, l.BornFrameCount)
            }
            BulletMoveSystem.gW.Stop()
        }
        dXs(e, l) {
            if (0 !== e.CreateFrame && e.CreateFrame !== Time_1.Time.Frame) {
                var o = e.Actor,
                    r = e.Entity.TimeDilation;
                let t = e.LiveTime;
                var a = e.LiveTimeRatio;
                0 < a && (o?.IsValid() ? t += l * o.CustomTimeDilation * r * a : t += l * r * a), 0 <= e.Duration &&
                    (o = e.Duration * TimeUtil_1.TimeUtil.InverseMillisecond, t > o) && (t = o), e
                    .LiveTimeAddDelta = t
            }
        }
        NWo(t) {
            var e = t.MoveInfo;
            e.BaseAdditiveAccelerate.IsZero() && e.AdditiveAccelerateCurve && (t = BulletStaticFunction_1
                .BulletStaticFunction.CompCurveVector(t.LiveTime / TimeUtil_1.TimeUtil.InverseMillisecond, t
                    .Duration, e.AdditiveAccelerateCurve), e.AdditiveAccelerate.Set(e.BaseAdditiveAccelerate.X *
                    t.X, e.BaseAdditiveAccelerate.Y * t.Y, e.BaseAdditiveAccelerate.Z * t.Z))
        }
        OWo(t) {
            switch (t.BulletDataMain.Move.Trajectory) {
                case 0:
                    break;
                case 2:
                    this.VWo(t);
                    break;
                case 1:
                    this.HWo(t);
                    break;
                case 3:
                    this.jWo(t);
                    break;
                case 5:
                case 4:
                    t.AttackerMoveComp?.IsStandardGravity ?? !0 ? this.S3c(t) : this.WWo(t)
            }
        }
        KWo(t) {
            let e = void 0;
            switch (t.BulletDataMain.Move.TrackTarget) {
                case 6:
                case 2:
                case 7:
                case 8:
                case 5:
                case 9:
                case 4:
                    e = t.Target?.Valid ? t.TargetActorComp : void 0;
                    break;
                case 1:
                    e = BulletUtil_1.BulletUtil.GetCurrentRole(t);
                    break;
                case 3:
                    if (t.BulletInitParams.FromRemote) return t.Target?.Valid ? t.TargetActorComp : void 0;
                    e = t.GetLockOnTargetDynamic(), this.OnChangeTargetRequest(t, e?.Entity ? e?.Entity.Id : -1);
                    break;
                case 11:
                    e = this.vu1(t)
            }
            return e
        }
        vu1(t) {
            var e = t.Target;
            if (e?.Valid) return (e = e.GetComponent(0))
                ?.IsRole() ? (e = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(e.GetPlayerId(), {
                    ParamType: 2,
                    IsControl: !0
                })) && e.EntityHandle?.Valid ? (t.SetTargetById(e.EntityHandle.Id), t.TargetActorComp) : void(
                    Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 20, "找不到技能目标的主控角色", ["TeamItem",
                        void 0 === e
                    ], ["TeamItemValid", e?.EntityHandle?.Valid])) : t.TargetActorComp
        }
        QWo(t) {
            var e, l, o, r, a, i = t.MoveInfo,
                _ = this.KWo(t);
            _?.Valid && (e = BulletPool_1.BulletPool.CreateVector(), i.FollowTargetBottom ? (r = (l = _.Entity
                        .GetComponent(192))
                    .ActorComp.ActorLocation, a = Math.min(i.MinFollowHeight, MIN_HEIGHT_FOLLOW_TARGET), o = l
                    .GetHeightAboveGround(a), e.Set(r.X, r.Y, r.Z - Math.min(a, o) - l.ActorComp.HalfHeight)) :
                (r = t.BulletDataMain?.Move.TrackTargetBone, a = BulletUtil_1.BulletUtil.GetTargetLocation(_,
                        FNameUtil_1.FNameUtil.GetDynamicFName(r) ?? FNameUtil_1.FNameUtil.EMPTY, t), e
                    .FromUeVector(a)), i.SpeedFollowTarget < 1 ? (Vector_1.Vector.Lerp(t.ActorComponent
                        .ActorLocationProxy, e, i.SpeedFollowTarget, i.LocationFollowTarget), t
                    .SetActorLocation(i.LocationFollowTarget)) : t.SetActorLocation(e), BulletPool_1.BulletPool
                .RecycleVector(e))
        }
        VWo(t) {
            var e = this.KWo(t),
                e = BulletUtil_1.BulletUtil.GetTargetLocation(e, t.SkillBoneName, t);
            e && t.SetActorRotation(UE.KismetMathLibrary.D_FindLookAtRotation(t.ActorComponent.ActorLocation, e))
        }
        HWo(e) {
            var l = e.BulletDataMain.Move,
                o = l.TrackParams.length;
            if (!(o < 1)) {
                var r = this.KWo(e);
                let t = void 0;
                if (1 < o) {
                    o = r?.Entity?.GetComponent(192);
                    if (!o?.Valid) return;
                    var a = BulletPool_1.BulletPool.CreateVector(),
                        i = BulletPool_1.BulletPool.CreateVector(),
                        _ = l.TrackParams[1],
                        _ = (a.FromUeVector(_), a.Z),
                        u = (a.Z = 0, o.ActorComp),
                        o = (MathUtils_1.MathUtils.TransformPosition(u.ActorLocationProxy, u.ActorRotationProxy, u
                            .ActorScaleProxy, a, i), o.GetHeightAboveGround(4e3));
                    u.ActorUpProxy.Multiply(o + u.ScaledHalfHeight - _, a), i.SubtractionEqual(a), t = i
                        .ToUeVector(), Info_1.Info.IsBuildDevelopmentOrDebug && ModelManager_1.ModelManager
                        .BulletModel.ShowBulletCollision(e.AttackerId) && UE.KismetSystemLibrary.D_DrawDebugSphere(
                            GlobalData_1.GlobalData.GameInstance, t, 20, 10, ColorUtils_1.ColorUtils.LinearGreen, 2,
                            4), BulletPool_1.BulletPool.RecycleVector(a), BulletPool_1.BulletPool.RecycleVector(i)
                } else {
                    o = e.BulletDataMain?.Move.TrackTargetBone;
                    t = BulletUtil_1.BulletUtil.GetTargetLocation(r, StringUtils_1.StringUtils.IsNothing(o) ? e
                        .SkillBoneName : FNameUtil_1.FNameUtil.GetDynamicFName(o), e)
                }
                t && (r?.Entity.GetComponent(221)
                    ?.HasTag(1008164187) ? e.OnTargetInValid() : 0 !== l.TrackParams[0].X ? this.XWo(e, t) :
                    0 === l.TrackParams[0].Y && 0 === l.TrackParams[0].Z || this.$Wo(e, t))
            }
        }
        XWo(e, l) {
            var o = BulletPool_1.BulletPool.CreateVector(),
                r = (o.FromUeVector(l), o.SubtractionEqual(e.ActorComponent.ActorLocationProxy), o.Normalize(
                    MathCommon_1.MathCommon.KindaSmallNumber), Vector_1.Vector.DotProduct(o, e.ActorComponent
                    .ActorForwardProxy)),
                r = Math.acos(r) * MathCommon_1.MathCommon.RadToDeg;
            BulletPool_1.BulletPool.RecycleVector(o);
            if (!(r <= 0)) {
                var o = e.BulletDataMain.Move,
                    a = o.TrackParams[0].X;
                let t = 0;
                t = 0 < o.TrackCurves.length ? BulletStaticFunction_1.BulletStaticFunction.CompCurveVector(e
                        .LiveTime / TimeUtil_1.TimeUtil.InverseMillisecond, e.Duration, o.TrackCurves[0])
                    .X * this.mie * a : a * this.mie;
                o = Math.min(r, t), a = UE.KismetMathLibrary.D_FindLookAtRotation(e.ActorComponent.ActorLocation,
                    l), l = e.MoveInfo, a = (l.TraceRotator.Set(a.Pitch, a.Yaw, e.ActorComponent.ActorRotation
                        .Roll), r = MathUtils_1.MathUtils.IsNearlyZero(r, MathCommon_1.MathCommon
                        .KindaSmallNumber) ? MathCommon_1.MathCommon.KindaSmallNumber : r, Rotator_1.Rotator
                        .Create());
                Rotator_1.Rotator.Lerp(e.ActorComponent.ActorRotationProxy, l.TraceRotator, o / r, a), e
                    .SetActorRotation(a)
            }
        }
        $Wo(t, e) {
            var l = t.BulletDataMain.Move,
                o = l.TrackParams[0].Y,
                r = l.TrackParams[0].Z,
                a = t.ActorComponent,
                e = UE.KismetMathLibrary.D_FindLookAtRotation(a.ActorLocation, e),
                i = e.Pitch - a.ActorRotationProxy.Pitch;
            let _ = e.Yaw - a.ActorRotationProxy.Yaw,
                u = (Math.abs(_) > MathCommon_1.MathCommon.FlatAngle && (_ = (2 * MathCommon_1.MathCommon
                    .FlatAngle - Math.abs(_)) * Math.sign(_) * -1), 0),
                s = 0;
            s = Math.abs(_) > r * this.mie ? r * this.mie * Math.sign(_) : _, 0 < l.TrackCurves.length && (e =
                    BulletStaticFunction_1.BulletStaticFunction.CompCurveVector(t.LiveTime / TimeUtil_1.TimeUtil
                        .InverseMillisecond, t.Duration, l.TrackCurves[0]), s = e.Z * this.mie * r * Math.sign(_),
                    u = e.Y * this.mie * o * Math.sign(i)), u = Math.abs(i) > o * this.mie ? o * this.mie * Math
                .sign(i) : i, Math.abs(s) > Math.abs(_) && (s = _), Math.abs(u) > Math.abs(i) && (u = i);
            l = a.ActorRotationProxy, r = t.MoveInfo;
            r.TraceRotator.Set(l.Pitch + u, l.Yaw + s, l.Roll), t.SetActorRotation(r.TraceRotator)
        }
        jWo(t) {
            var e = t.MoveInfo,
                l = t.BulletDataMain.Move;
            let o = l.TrackParams[0].X;
            var r = 0 < l.TrackCurves.length;
            if ((o = r && (a = BulletStaticFunction_1.BulletStaticFunction.CompCurveVector(t.LiveTime / TimeUtil_1
                        .TimeUtil.InverseMillisecond, t.Duration, l.TrackCurves[0])
                    .X, (o *= 1 + a) < 0) ? 0 : o) <= MathCommon_1.MathCommon.KindaSmallNumber) {
                const B = BulletPool_1.BulletPool.CreateVector();
                B.FromUeVector(e.RoundCenter), 0 !== l.TrackTarget && 10 !== l.TrackTarget && (a = this.KWo(t)
                        ?.Entity) && (i = BulletPool_1.BulletPool.CreateVector(), t.SetTargetById(a.Id), this.YWo(t,
                            t.TargetActorComp, i), B.AdditionEqual(i), e.RoundCenter.AdditionEqual(i), BulletPool_1
                        .BulletPool.RecycleVector(i)), t.SetActorLocation(B), void BulletPool_1.BulletPool
                    .RecycleVector(B)
            } else {
                var a = BulletPool_1.BulletPool.CreateVector(),
                    i = l.Speed * this.mie * MathCommon_1.MathCommon.RadToDeg / o;
                const B = BulletPool_1.BulletPool.CreateVector();
                B.FromUeVector(e.RoundCenter);
                var _ = BulletPool_1.BulletPool.CreateVector(),
                    u = 1 < l.TrackParams.length ? l.TrackParams[1] : void 0;
                const h = t.AttackerMoveComp?.IsStandardGravity ?? !0;
                if (u) {
                    var s = l.TrackParams[0],
                        n = (0 === l.TrackTarget || 10 === l.TrackTarget ? (n = BulletUtil_1.BulletUtil
                                .GetCurrentRole(t))
                            ?.Valid ? BulletUtil_1.BulletUtil.AroundBulletAxisAndBeginVector(s, u, e.RoundOnceAxis,
                                a, n, h ? void 0 : t.AttackerMoveComp.GravityUp) : Log_1.Log.CheckError() && Log_1
                            .Log.Error("Bullet", 20, "围绕中心旋转子弹获取不到当前玩家控制的角色", ["Id", t.BulletRowName], ["Attacker",
                                t.AttackerActorComp?.Owner?.GetName()
                            ]) : (n = this.KWo(t))
                            ?.Valid ? BulletUtil_1.BulletUtil.AroundBulletAxisAndBeginVector(s, u, e.RoundOnceAxis,
                                a, n, h ? void 0 : t.AttackerMoveComp.GravityUp) : BulletUtil_1.BulletUtil
                            .AroundBulletAxisAndBeginVector(s, u, e.RoundOnceAxis, a, void 0, h ? void 0 : t
                                .AttackerMoveComp.GravityUp), e.AroundAngle += i, a.RotateAngleAxis(e.AroundAngle, e
                                .RoundOnceAxis, _), _.MultiplyEqual(o), B.AdditionEqual(_), a.RotateAngleAxis(e
                                .AroundAngle + 90, e.RoundOnceAxis, _), BulletPool_1.BulletPool.CreateRotator());
                    MathUtils_1.MathUtils.LookRotationUpFirst(_, e.RoundOnceAxis, n), t.SetActorRotation(n),
                        BulletPool_1.BulletPool.RecycleRotator(n)
                } else {
                    a.FromUeVector(t.ActorComponent.ActorLocationProxy), a.SubtractionEqual(e.RoundCenter), r && (a
                            .Normalize(), a.MultiplyEqual(o)), a.RotateAngleAxis(i, e.RoundOnceAxis, _), B
                        .AdditionEqual(_);
                    const h = t.AttackerMoveComp?.IsStandardGravity ?? !0;
                    h ? t.SetActorRotation(UE.KismetMathLibrary.D_FindLookAtRotation(t.ActorComponent.ActorLocation,
                        B.ToUeVector())) : ((s = BulletPool_1.BulletPool.CreateVector())
                        .FromUeVector(t.GetActorLocation()), s.SubtractionEqual(e.RoundCenter), s.Normalize(),
                        u = BulletPool_1.BulletPool.CreateRotator(), MathUtils_1.MathUtils.LookRotationUpFirst(
                            s, e.RoundOnceAxis, u), t.SetActorRotation(u), BulletPool_1.BulletPool
                        .RecycleRotator(u), BulletPool_1.BulletPool.RecycleVector(s))
                }
                0 !== l.TrackTarget && 10 !== l.TrackTarget && (n = this.KWo(t)
                    ?.Entity) && (r = BulletPool_1.BulletPool.CreateVector(), t.SetTargetById(n.Id), this.YWo(t,
                        t.TargetActorComp, r), B.AdditionEqual(r), e.RoundCenter.AdditionEqual(r), BulletPool_1
                    .BulletPool.RecycleVector(r)), t.SetActorLocation(B), BulletPool_1.BulletPool.RecycleVector(
                    a), BulletPool_1.BulletPool.RecycleVector(B), BulletPool_1.BulletPool.RecycleVector(_)
            }
        }
        YWo(t, e, l) {
            e = e.ActorLocationProxy, l.FromUeVector(e), t = t.MoveInfo;
            l.SubtractionEqual(t.RoundCenterLastLocation), t.RoundCenterLastLocation.FromUeVector(e)
        }
        WWo(t) {
            var e, l, o, r, a, i = t.BulletDataMain.Move.TrackParams;
            !i || i.length < 2 || (i = this.mie, (e = t.MoveInfo)
                .BulletSpeedZ += e.Gravity * i * e.BulletSpeedRatio, e.BulletSpeed = Math.sqrt(Math.pow(e
                    .BulletSpeed2D, 2) + Math.pow(e.BulletSpeedZ, 2)), i = BulletPool_1.BulletPool
                .CreateVector(), l = BulletPool_1.BulletPool.CreateVector(), e.GravityMoveForward.Multiply(e
                    .BulletSpeed2D, i), (t.AttackerMoveComp?.GravityUp ?? Vector_1.Vector.UpVectorProxy)
                .Multiply(e.BulletSpeedZ, l), i.AdditionEqual(l), i.Normalize(), o = e.GravityMoveRotator, i
                .Rotation(o), (r = t.BulletDataMain.Move)
                .InitVelocityRot.IsNearlyZero() || ((a = BulletPool_1.BulletPool.CreateRotator())
                    .FromUeRotator(o), MathUtils_1.MathUtils.ComposeRotator(r.InitVelocityRot, a, o),
                    BulletPool_1.BulletPool.RecycleRotator(a)), BulletPool_1.BulletPool.RecycleVector(i),
                BulletPool_1.BulletPool.RecycleVector(l), e.ActorRotateParabola && t.SetActorRotation(e
                    .GravityMoveRotator))
        }
        S3c(t) {
            var e, l = t.BulletDataMain.Move.TrackParams;
            !l || l.length < 2 || (l = this.mie, (e = t.MoveInfo)
                .BulletSpeedZ += e.Gravity * l * e.BulletSpeedRatio, e.BulletSpeed = Math.sqrt(Math.pow(e
                    .BulletSpeed2D, 2) + Math.pow(e.BulletSpeedZ, 2)), (l = e.GravityMoveRotator)
                .Set(Math.atan(e.BulletSpeedZ / e.BulletSpeed2D) * MathCommon_1.MathCommon.RadToDeg, l.Yaw, l
                    .Roll), e.ActorRotateParabola && t.SetActorRotation(l))
        }
        kWo(t) {
            var e = t.MoveInfo,
                l = t.BulletDataMain.Move;
            let o = 0,
                r = (o = l.SpeedCurve ? (Info_1.Info.IsBuildDevelopmentOrDebug && !l.SpeedCurve.IsValid() && UE
                    .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "Obj Refs Name=DelayBulletSpeed"), BulletStaticFunction_1.BulletStaticFunction
                    .CompCurveFloat(t.LiveTime * MathUtils_1.MathUtils.MillisecondToSecond, t.Duration, l
                        .SpeedCurve) * e.BulletSpeed) : e.BulletSpeed, t.Duration);
            var a, i, _, u = BulletPool_1.BulletPool.CreateVector();
            switch (l.Trajectory) {
                case 2:
                    0 < l.TrackParams.length && 0 < l.TrackParams[0].X && (r = l.TrackParams[0].X);
                    var s, n, B = BulletUtil_1.BulletUtil.GetTargetLocation(t.Target?.Valid ? t.TargetActorComp :
                        void 0, t.SkillBoneName, t);
                    B ? (s = r - (Time_1.Time.WorldTime - t.GenerateTime) / TimeUtil_1.TimeUtil.InverseMillisecond,
                        s = MathUtils_1.MathUtils.IsNearlyZero(s, MathCommon_1.MathCommon.KindaSmallNumber) ?
                        MathCommon_1.MathCommon.KindaSmallNumber : s, (n = BulletPool_1.BulletPool
                        .CreateVector())
                        .FromUeVector(B), o = Vector_1.Vector.Dist(t.ActorComponent.ActorLocationProxy, n) / s,
                        BulletPool_1.BulletPool.RecycleVector(n), o < l.Speed && (o = l.Speed), e
                        .UpdateDirVector.Set(o * this.mie, 0, 0), t.ActorRotateVector(e.UpdateDirVector, u)) : (
                        o = e.BulletSpeed, e.BeginSpeedRotator.Vector(u), u.MultiplyEqual(o * this.mie));
                    break;
                case 5:
                case 4:
                    e.GravityMoveRotator.Quaternion()
                        .RotateVector(Vector_1.Vector.ForwardVectorProxy, u), u.MultiplyEqual(o * this.mie);
                    break;
                case 1:
                    t.GetActorForward(u), u.MultiplyEqual(o * this.mie);
                    break;
                case 3:
                    return void BulletPool_1.BulletPool.RecycleVector(u);
                case 6:
                    return this.QWo(t), void BulletPool_1.BulletPool.RecycleVector(u);
                default:
                    e.BeginSpeedRotator.Vector(u), u.MultiplyEqual(o * this.mie)
            }
            u.MultiplyEqual(e.BulletSpeedRatio), e.BaseAdditiveAccelerate.IsZero() || (a = BulletPool_1.BulletPool
                    .CreateVector(), e.V0.Multiply(this.mie, a), i = BulletPool_1.BulletPool.CreateVector(), e
                    .AdditiveAccelerate.Multiply(.5 * this.mie * this.mie, i), a.AdditionEqual(i), u.AdditionEqual(
                        a), _ = BulletPool_1.BulletPool.CreateVector(), e.AdditiveAccelerate.Multiply(this.mie, _),
                    e.V0.AdditionEqual(_), BulletPool_1.BulletPool.RecycleVector(a), BulletPool_1.BulletPool
                    .RecycleVector(i), BulletPool_1.BulletPool.RecycleVector(_)), e.BulletSpeedDir.FromUeVector(u),
                this.JWo(t, u), BulletConstant_1.BulletConstant.OpenMoveLog && Log_1.Log.CheckInfo() && Log_1.Log
                .Info("Bullet", 20, "OnTickMove", ["Bullet", t.BulletRowName], ["finalDirMove", u], ["Location", t
                    .GetActorLocation()
                ]), BulletPool_1.BulletPool.RecycleVector(u), this.zWo(t, e, l.TrackTarget)
        }
        zWo(t, e, l) {
            10 === l && 5 !== (l = t.BulletDataMain.Move.Trajectory) && 4 !== l && ((l = BulletPool_1.BulletPool
                    .CreateVector())
                .FromUeVector(t.BulletInitParams.InitTargetLocation), e = e.BulletSpeedDir.SizeSquared(),
                Vector_1.Vector.DistSquared(t.GetActorLocation(), l) < e && (t.IsTimeNotEnough = !0, t
                    ?.SetActorLocation(l), BulletController_1.BulletController.DestroyBullet(t.BulletEntityId, !
                        1)), BulletPool_1.BulletPool.RecycleVector(l))
        }
        JWo(t, e) {
            var l, o = t.MoveInfo;
            o.IsOnBaseMovement && ((l = BulletPool_1.BulletPool.CreateVector())
                .FromUeVector(o.LastBaseMovementSpeed), l.MultiplyEqual(this.mie), e.AdditionEqual(l),
                BulletPool_1.BulletPool.RecycleVector(l)), e.Equals(Vector_1.Vector.ZeroVectorProxy) || (o =
                BulletPool_1.BulletPool.CreateVector(), t.ActorComponent.ActorLocationProxy.Addition(e, o), t
                .SetActorLocation(o), BulletPool_1.BulletPool.RecycleVector(o))
        }
        FWo(t) {
            var e, l = t.BulletDataMain.Move,
                o = l.FollowType;
            0 !== o && 3 !== o || ((o = BulletPool_1.BulletPool.CreateVector())
                .FromUeVector(l.FollowSkeletonRotLimit), o.IsZero() ? BulletPool_1.BulletPool.RecycleVector(o) :
                (l = t.MoveInfo, e = t.ActorComponent.ActorRotationProxy, o.X < 1 ? l.FollowBoneBulletRotator
                    .Roll = e.Roll : l.FollowBoneBulletRotator.Roll = 0, o.Y < 1 ? l.FollowBoneBulletRotator
                    .Pitch = e.Pitch : l.FollowBoneBulletRotator.Pitch = 0, o.Z < 1 ? l.FollowBoneBulletRotator
                    .Yaw = e.Yaw : l.FollowBoneBulletRotator.Yaw = t.AttackerActorComp.ActorRotationProxy.Yaw,
                    BulletPool_1.BulletPool.RecycleVector(o), t.SetActorRotation(l.FollowBoneBulletRotator)))
        }
        OnChangeTargetRequest(t, e) {
            var l, o, r;
            t.TargetIdLast !== e && (t.SetTargetById(e), ModelManager_1.ModelManager.GameModeModel.IsMulti) && !t
                .BulletInitParams.FromRemote && (1 !== t.BulletDataMain.Base.SyncType ? Log_1.Log.CheckError() &&
                    Log_1.Log.Error("Bullet", 20, "动态改变目标的子弹必须设置 基础设置.网络同步类型 为 网络同步子弹", ["BulletId", t
                        .BulletRowName], ["Attacker", t.AttackerActorComp?.Owner?.GetName()]) : (l = ModelManager_1
                        .ModelManager.BulletModel.GetBulletHandleById(t.BulletEntityId), o = ModelManager_1
                        .ModelManager.CreatureModel.GetCreatureDataId(e), (r = Protocol_1.Aki.Protocol.Ce_.create())
                        .Ajn = {
                            K8n: void 0,
                            uVn: l,
                            CVn: MathUtils_1.MathUtils.NumberToLong(o)
                        }, CombatMessage_1.CombatNet.Send(29377, t.Attacker, r), Log_1.Log.CheckDebug() && Log_1.Log
                        .Debug("Bullet", 20, "修改子弹目标请求", ["新的目标id", e], ["CreatureId", o]), t.TargetIdLast = e))
        }
    }(exports.BulletMoveSystem = BulletMoveSystem)
    .gW = Stats_1.Stat.Create("BulletMoveTick");
//# sourceMappingURL=BulletMoveSystem.js.map
