"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletCollisionSystem = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    PerformanceController_1 = require("../../../../Core/Performance/PerformanceController"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    SpaceUtils_1 = require("../../../../Core/Utils/SpaceUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    IMatch_1 = require("../../../../UniverseEditor/Interface/IMatch"),
    TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    StatDefine_1 = require("../../../Common/StatDefine"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    GlobalData_1 = require("../../../GlobalData"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SceneTeamController_1 = require("../../../Module/SceneTeam/SceneTeamController"),
    CombatLog_1 = require("../../../Utils/CombatLog"),
    ExpressionTreeController_1 = require("../../../Utils/Trigger/ExpressionTreeController"),
    BulletConstant_1 = require("../../Bullet/BulletConstant"),
    BulletStaticFunction_1 = require("../../Bullet/BulletStaticMethod/BulletStaticFunction"),
    BulletTypes_1 = require("../../Bullet/BulletTypes"),
    AbilityUtils_1 = require("../../Character/Common/Component/Abilities/AbilityUtils"),
    ExtraEffectBaseTypes_1 = require("../../Character/Common/Component/Abilities/ExtraEffect/ExtraEffectBaseTypes"),
    ExtraEffectDamageFilter_1 = require(
        "../../Character/Common/Component/Abilities/ExtraEffect/ExtraEffectDamageFilter"),
    ExtraEffectSnapModifier_1 = require(
        "../../Character/Common/Component/Abilities/ExtraEffect/ExtraEffectSnapModifier"),
    RoleAudioController_1 = require("../../Character/Role/RoleAudioController"),
    BulletActionInitHit_1 = require("../Action/BulletActionInitHit"),
    BulletController_1 = require("../BulletController"),
    BulletCollisionUtil_1 = require("../BulletStaticMethod/BulletCollisionUtil"),
    BulletHitCountUtil_1 = require("../BulletStaticMethod/BulletHitCountUtil"),
    BulletLog_1 = require("../BulletStaticMethod/BulletLog"),
    BulletUtil_1 = require("../BulletUtil"),
    BulletEntity_1 = require("../Entity/BulletEntity"),
    BulletCollisionInfo_1 = require("../Model/BulletCollisionInfo"),
    BulletInfo_1 = require("../Model/BulletInfo"),
    BulletPool_1 = require("../Model/BulletPool"),
    BulletTraceElementPool_1 = require("../Model/BulletTraceElementPool"),
    BulletSystemBase_1 = require("./BulletSystemBase"),
    PROFILE_UPDATETRACE_BOX = "BulletMoveUpdateTraceBox",
    PROFILE_UPDATETRACE_SPHERE = "BulletMoveUpdateTraceSphere",
    PROFILE_UPDATE_TRACE_DEFAULT = "BulletMoveUpdateTraceDefault",
    PROFILE_OBSTACLES = "BulletMoveObstacles",
    PROFILE_TICKTRACE = "BulletOnTickTrace",
    MIN_DELTA_TIME = 16.7,
    BIG_BULLET_SEARCH_SCENE_ITME_MIN_TIME = 100;
class BulletCollisionSystem extends BulletSystemBase_1.BulletSystemBase {
        constructor() {
            super(...arguments), this.Pjo = Transform_1.Transform.Create(), this.xjo = Vector_1.Vector.Create(),
                this.wjo = Vector_1.Vector.Create(), this.a7o = void 0, this.Bjo = void 0, this.bjo = void 0, this
                .qjo = void 0, this.mie = 0, this.sIa = 0, this.Gjo = Vector_1.Vector.Create(), this.Njo = Vector_1
                .Vector.Create(), this.ro0 = Vector_1.Vector.Create()
        }
        get Ojo() {
            return this.a7o.ActionLogicComponent
        }
        OnTick(t) {
            let e = 0;
            BulletCollisionSystem.gW.Start(), this.mie = t / TimeUtil_1.TimeUtil.InverseMillisecond;
            for (const l of ModelManager_1.ModelManager.BulletModel.GetBulletEntityMap()
                    .values()) {
                PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest && (e = cpp_1.KuroTime
                    .GetMilliseconds64());
                var i = l.GetBulletInfo();
                !i.NeedDestroy && i.IsInit && (StatDefine_1.BATTLESTAT_ENABLED && BulletController_1
                        .BulletController.GetBulletCollisionTickStat(i.BulletRowName)
                        .Start(), this.kjo(t, i), StatDefine_1.BATTLESTAT_ENABLED) && BulletController_1
                    .BulletController.GetBulletCollisionTickStat(i.BulletRowName)
                    .Stop(), PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest &&
                    PerformanceController_1.PerformanceController.CollectTickPerformanceInfo("Bullet", !1, cpp_1
                        .KuroTime.GetMilliseconds64() - e, 1, i.BornFrameCount)
            }
            this.a7o = void 0, this.Bjo = void 0, this.bjo = void 0, this.qjo = void 0, this.sIa = 0,
                BulletCollisionSystem.gW.Stop()
        }
        kjo(t, e) {
            this.a7o = e, this.Bjo = e.CollisionInfo, this.bjo = e.BulletDataMain.Base.Shape, 4 === this.bjo && (
                    this.qjo = e.RayInfo, this.sIa = e.BulletDataMain.Base.HitActorType, this.Fjo(t), this.sIa = 0),
                this.Vjo(), e.AttackerMoveComp?.IsStandardGravity ?? !0 ? this.y3c() : this.Hjo(), this.jjo(), this
                .Wjo(t), ModelManager_1.ModelManager.BulletModel.ShowBulletCollision(this.a7o.Attacker.Id) &&
                BulletCollisionUtil_1.BulletCollisionUtil.ShowBulletDeBugDraw(e)
        }
        Fjo(t) {
            var e = this.a7o;
            if (!e.NeedDestroy && e.CollisionInfo.IsStartup) {
                this.Bjo.UpdateTraceSphere || (this.Bjo.UpdateTraceSphere = BulletTraceElementPool_1
                    .BulletTraceElementPool.GetTraceSphereElement(ModelManager_1.ModelManager.BulletModel
                        .GetFastMoveTrace(this.a7o.BulletDataMain.Logic.ProfileName.toString(), this.a7o
                            .BulletRowName), e.AttackerId, this.Bjo.IgnoreQueries));
                var i = this.Bjo.UpdateTraceSphere,
                    t = (this.qjo.IsBlock = !1, this.qjo.StartPoint.FromUeVector(this.a7o.ActorComponent
                            .ActorLocationProxy), this.qjo.EndPoint.FromUeVector(this.a7o.ActorComponent
                            .ActorForwardProxy), this.qjo.Length += this.qjo.Speed * t, this.qjo.Length = Math.min(
                            this.qjo.Length, this.a7o.Size.Y), this.qjo.EndPoint.MultiplyEqual(this.qjo.Length),
                        this.qjo.EndPoint.AdditionEqual(this.qjo.StartPoint), i.SetStartLocation(this.qjo.StartPoint
                            .X, this.qjo.StartPoint.Y, this.qjo.StartPoint.Z), i.SetEndLocation(this.qjo.EndPoint.X,
                            this.qjo.EndPoint.Y, this.qjo.EndPoint.Z), i.Radius = e.Size.Z, this.Bjo
                        .ClearHitActorData(), this.Bjo.HasSearchedHitActorsCurFrame = !0, TraceElementCommon_1
                        .TraceElementCommon.SphereTrace(i, PROFILE_TICKTRACE));
                if (t) {
                    var l = new Array,
                        o = i.HitResult.GetHitCount();
                    for (let t = 0; t < o; t++) l.push({
                        Distance: i.HitResult.DistanceArray.Get(t),
                        Index: t
                    });
                    if (0 < l.length) {
                        l.sort((t, e) => t.Distance - e.Distance);
                        var s = i.HitResult.Actors,
                            r = i.HitResult.Components,
                            a = i.HitResult.ItemArray;
                        for (const u of l) {
                            var n = s.Get(u.Index),
                                h = r.Get(u.Index),
                                _ = a.Get(u.Index);
                            if (this.Kjo(n, h, _), 0 < this.Bjo.ArrayHitActorData.length) return this.qjo
                                .IsBlock = !0, this.qjo.Length = u.Distance, this.qjo.EndPoint.FromUeVector(this
                                    .a7o.ActorComponent.ActorForwardProxy), this.qjo.EndPoint.MultiplyEqual(this
                                    .qjo.Length), void this.qjo.EndPoint.AdditionEqual(this.qjo.StartPoint)
                        }
                    }
                }
            }
        }
        Vjo() {
            var t = this.a7o.LiveTimeAddDelta - this.Bjo.ActiveDelayMs;
            !this.Bjo.IsPassDelay && 0 < this.Bjo.ActiveDelayMs && 0 <= t && (this.Bjo.IsPassDelay = !0, this.Bjo
                    .IsStartup = !0, this.Bjo.IsProcessOpen = !0, BulletConstant_1.BulletConstant.OpenCollisionLog
                    ) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 20, "Bullet.UpdateInterval.Delay", [
                    "IdName", this.a7o.BulletRowName
                ], ["Actor", this.a7o.Actor?.GetName()], ["ActiveTime", t])
        }
        Hjo() {
            var t, e, i, l;
            this.a7o.IsTensile && (e = this.a7o.AttackerActorComp)
                ?.Owner && (t = this.a7o.ActorComponent, i = BulletPool_1.BulletPool.CreateVector(), e.Owner.IsA(UE
                        .BaseCharacter.StaticClass()) && e.Owner.Mesh?.IsValid() ? i.FromUeVector(e.Owner.Mesh
                        .D_K2_GetComponentToWorld()
                        .GetLocation()) : i.Reset(), (l = this.Pjo)
                    .Set(i, e.ActorQuatProxy, e.ActorScaleProxy), BulletPool_1.BulletPool.RecycleVector(i), e =
                    BulletPool_1.BulletPool.CreateVector(), l.TransformPosition(this.a7o.BornLocationOffset, e), i =
                    this.a7o.AttackerMoveComp?.IsStandardGravity ?? !0 ? BulletUtil_1.BulletUtil
                    .FindLookAtRotDoubleStandard(t.ActorLocationProxy, e.ToUeVector(), !0) : BulletUtil_1.BulletUtil
                    .FindLookAtRotDouble(t.ActorLocationProxy, e.ToUeVector(), !0, this.a7o.AttackerMoveComp
                        ?.GravityUp.ToUeVector() ?? Vector_1.Vector.UpVectorDouble), (l = BulletPool_1.BulletPool
                        .CreateVector())
                    .FromUeVector(this.a7o.InitPosition), l.AdditionEqual(e), l.DivisionEqual(2), e
                    .SubtractionEqual(this.a7o.InitPosition), this.xjo.FromUeVector(this.a7o.Size), this.xjo.X += e
                    .Size() / 2, this.Bjo.CollisionComponent instanceof UE.BoxComponent && this.Bjo
                    .CollisionComponent.D_SetBoxExtent(this.xjo.ToUeVector(), !1), t.SetActorLocationAndRotation(l
                        .ToUeVector(), i), BulletPool_1.BulletPool.RecycleVector(l), BulletPool_1.BulletPool
                    .RecycleVector(e))
        }
        y3c() {
            var t, e, i, l;
            this.a7o.IsTensile && (e = this.a7o.AttackerActorComp)
                ?.Owner && (t = this.a7o.ActorComponent, i = BulletPool_1.BulletPool.CreateVector(), e.Owner.IsA(UE
                        .BaseCharacter.StaticClass()) && e.Owner.Mesh?.IsValid() ? i.FromUeVector(e.Owner.Mesh
                        .D_GetRelativeTransform()
                        .GetLocation()) : i.Reset(), i.AdditionEqual(e.ActorLocationProxy), (l = this.Pjo)
                    .SetRotation(e.ActorQuatProxy), l.SetScale3D(e.ActorScaleProxy), l.SetLocation(i), BulletPool_1
                    .BulletPool.RecycleVector(i), e = BulletPool_1.BulletPool.CreateVector(), l.TransformPosition(
                        this.a7o.BornLocationOffset, e), i = UE.KismetMathLibrary.D_FindLookAtRotation(t
                        .ActorLocation, e.ToUeVector()), (l = BulletPool_1.BulletPool.CreateVector())
                    .FromUeVector(this.a7o.InitPosition), l.AdditionEqual(e), l.DivisionEqual(2), e
                    .SubtractionEqual(this.a7o.InitPosition), this.xjo.FromUeVector(this.a7o.Size), this.xjo.X += e
                    .Size() / 2, this.Bjo.CollisionComponent instanceof UE.BoxComponent && this.Bjo
                    .CollisionComponent.D_SetBoxExtent(this.xjo.ToUeVector(), !1), t.SetActorLocationAndRotation(l
                        .ToUeVector(), i), BulletPool_1.BulletPool.RecycleVector(l), BulletPool_1.BulletPool
                    .RecycleVector(e))
        }
        jjo() {
            var t, e;
            this.Bjo.FinalScale.Equals(Vector_1.Vector.OneVectorProxy) || (t = this.a7o.BulletDataMain, this.Bjo
                .CollisionComponent || this.Bjo.RegionComponent || 7 === t.Base.Shape ? (t.Scale.ScaleCurve ? (
                        this.wjo.FromUeVector(BulletStaticFunction_1.BulletStaticFunction.CompCurveVector(this
                            .a7o.LiveTime, this.a7o.Duration * TimeUtil_1.TimeUtil.InverseMillisecond, t
                            .Scale.ScaleCurve)), this.wjo.MultiplyEqual(this.Bjo.FinalScale)) : Vector_1.Vector
                    .Lerp(Vector_1.Vector.OneVectorProxy, this.Bjo.FinalScale, this.a7o.LiveTime / (TimeUtil_1
                        .TimeUtil.InverseMillisecond * this.a7o.Duration), this.wjo), this.a7o.BaseSize
                    .Multiply(this.wjo, this.a7o.Size), this.Bjo.CollisionComponent ? (3 === t.Base.Shape && t
                        .Scale.ShapeSwitch && (e = this.a7o.BaseSize.X - this.a7o.BaseSize.Y, this.a7o.Size.Y =
                            this.a7o.Size.X - e), BulletCollisionUtil_1.BulletCollisionUtil
                        .UpdateCollisionExtend(t.Base.Shape, this.Bjo.CollisionComponent, this.a7o.Size, this
                            .Bjo.CenterLocalLocation, t.Base.Rotator)) : this.Bjo.RegionComponent &&
                    BulletCollisionUtil_1.BulletCollisionUtil.UpdateRegionExtend(t.Base.Shape, this.Bjo
                        .RegionComponent, this.a7o.Size)) : Log_1.Log.CheckError() && Log_1.Log.Error("Bullet",
                    17, "更新子弹缩放时，子弹没有碰撞组件，且不是大球体", ["BulletEntityId", this.a7o.BulletEntityId], [
                        "BulletRowName", this.a7o.BulletRowName
                    ]))
        }
        Wjo(t) {
            this.a7o.FrozenTime && (BulletUtil_1.BulletUtil.BulletFrozen(this.a7o), this.a7o.FrozenTime -= t, this
                .a7o.FrozenTime <= 0) && (BulletUtil_1.BulletUtil.BulletUnfrozen(this.a7o), this.a7o
                .FrozenTime = void 0)
        }
        OnAfterTick(t) {
            BulletCollisionSystem.fW.Start(), this.mie = t / TimeUtil_1.TimeUtil.InverseMillisecond;
            var e = ModelManager_1.ModelManager.BulletModel.GetBulletEntityMap();
            let i = 0;
            BulletInfo_1.BulletInfo.InAfterTick = !0;
            for (const o of e.values()) {
                PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest && (i = cpp_1.KuroTime
                    .GetMilliseconds64());
                var l = o.GetBulletInfo();
                if (!l.NeedDestroy && l.IsInit) {
                    if (!BulletUtil_1.BulletUtil.CheckBulletAttackerExist(l)) {
                        BulletController_1.BulletController.DestroyBullet(l.BulletEntityId, !1);
                        continue
                    }
                    StatDefine_1.BATTLESTAT_ENABLED && BulletController_1.BulletController
                        .GetBulletCollisionAfterTickStat(l.BulletRowName)
                        .Start(), this.Qjo(t, l), StatDefine_1.BATTLESTAT_ENABLED && BulletController_1
                        .BulletController.GetBulletCollisionAfterTickStat(l.BulletRowName)
                        .Stop()
                }
                PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest && PerformanceController_1
                    .PerformanceController.CollectTickPerformanceInfo("Bullet", !1, cpp_1.KuroTime
                        .GetMilliseconds64() - i, 1, l.BornFrameCount)
            }
            BulletInfo_1.BulletInfo.InAfterTick = !1, this.a7o = void 0, this.Bjo = void 0, this.bjo = void 0, this
                .qjo = void 0, BulletCollisionSystem.fW.Stop()
        }
        Qjo(t, i) {
            if (this.a7o = i, this.Bjo = i.CollisionInfo, this.bjo = i.BulletDataMain.Base.Shape, this.Xjo() && this
                .sSa()) {
                this.sIa = i.BulletDataMain.Base.HitActorType;
                let e = !0;
                if (7 === this.bjo) this.$jo();
                else {
                    var l = this.Yjo();
                    if (i.HasCheckedPosition || (l && i.BulletDataMain.Logic.DestroyOnHitObstacle && this.Jjo(), i
                            .CheckedPosition()), this.zjo(), !this.Bjo.HasSearchedHitActorsCurFrame) {
                        var l = (0, puerts_1.$ref)(void 0),
                            o = (0, puerts_1.$ref)(void 0);
                        if (this.Bjo.CollisionComponent) {
                            e = this.Bjo.CollisionComponent.bReceivedAsyncOverlapResult, UE.KuroCollisionLibrary
                                .GetOverlappingComponents(this.Bjo.CollisionComponent, l, o);
                            var s = (0, puerts_1.$unref)(l),
                                r = (0, puerts_1.$unref)(o);
                            if (s) {
                                var a = s.Num();
                                for (let t = 0; t < a; t++) {
                                    var n = s.Get(t),
                                        h = n.GetOwner();
                                    this.Kjo(h, n, r.Get(t))
                                }
                            }
                        }
                    }
                }
                this.Bjo.IsInProcessHit = !0;
                var _, l = this.a7o.GetCollisionLocation();
                if (this.Bjo.IsProcessOpen) {
                    var o = i.BulletDataMain.Base.IntervalAfterHit,
                        u = this.Bjo.IntervalMs;
                    if (u <= 0) {
                        let t = 1;
                        this.OLg(i.BulletDataMain.Base.IsRandomVictim);
                        for (const H of this.Bjo.ArrayHitActorData) this.cXs(H, t) && t++
                    } else if (o) {
                        this.OLg();
                        var B = i.LiveTime - this.Bjo.ActiveDelayMs,
                            c = this.Bjo.ActiveLengthMs <= 0 ? i.LiveTimeAddDelta - this.Bjo.ActiveDelayMs : Math
                            .min(i.LiveTimeAddDelta - this.Bjo.ActiveDelayMs, this.Bjo.ActiveLengthMs + MathUtils_1
                                .MathUtils.SmallNumber),
                            C = Math.floor((c - B) / u) + 1,
                            v = this.Bjo.ObjectsHitCurrent;
                        for (let e = 0; e < C; e++) {
                            var f = 0 === e;
                            let t = 1;
                            for (const D of this.Bjo.ArrayHitActorData) {
                                var m = D.Entity?.Id;
                                if (m) {
                                    var E = v.get(m);
                                    if (void 0 !== E) {
                                        E = E + u;
                                        if (c < E) continue;
                                        i.LiveTimeCurHit = Math.max(E, B), v.delete(m)
                                    } else i.LiveTimeCurHit = B;
                                    E = i.BulletDataMain.Base.MultiDamageId;
                                    if (E && 0 < E.length) {
                                        var d = i.BulletDataMain.Base.MultiBeHitEffect,
                                            U = d?.length ?? 0,
                                            g = i.BulletDataMain.Base.MultiHitEffectWeakness,
                                            p = g?.length ?? 0,
                                            m = BulletHitCountUtil_1.BulletHitCountUtil.GetHitCountByVictim(i, m);
                                        if (E.length <= m) continue;
                                        this.Bjo.BeHitEffect = m < U ? d[m] : FNameUtil_1.FNameUtil.NONE, this.Bjo
                                            .WeaknessBeHitEffect = m < p ? g[m] : FNameUtil_1.FNameUtil.NONE, this
                                            .Bjo.DamageId = E[m]
                                    }
                                    this.mXs(D, t, f) && t++
                                } else 0 === e && this.cXs(D, t) && t++
                            }
                        }
                    } else {
                        let t = this.Bjo.StageInterval - this.Bjo.LastStageInterval;
                        if (0 < t) {
                            var P = this.Bjo.LastStageInterval;
                            0 !== P || 1 !== this.Bjo.StageInterval || e ? (this.Bjo.LastStageInterval = this.Bjo
                                .StageInterval, u < MIN_DELTA_TIME && (t = 1)) : (Log_1.Log.CheckDebug() &&
                                Log_1.Log.Debug("Bullet", 17, "作用间隔基于子弹，刚创建时没有收到命中，暂不进入间隔CD，下一帧继续判定", [
                                    "BulletEntityId", this.a7o.BulletEntityId
                                ], ["BulletRowName", this.a7o.BulletRowName]), this.Bjo.LastStageInterval = 0,
                                t = 0);
                            for (let e = 0; e < t; e++) {
                                this.Bjo.AllowedEnergy = !0, this.Bjo.AllowedAddEnergyBuff = !0;
                                var T = i.BulletDataMain.Base.IsRandomVictim,
                                    M = (T && (i.EntityHitSet.clear(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug(
                                        "Bullet", 20, "清理子弹命中个数"), this.Bjo.ObjectsHitCurrent.clear(), this.OLg(
                                        T), 0 === e);
                                let t = 1;
                                T = i.BulletDataMain.Base.MultiDamageId;
                                if (T && 0 < T.length) {
                                    var S = i.BulletDataMain.Base.MultiBeHitEffect,
                                        y = S?.length ?? 0,
                                        I = i.BulletDataMain.Base.MultiHitEffectWeakness,
                                        L = I?.length ?? 0,
                                        A = P + e;
                                    if (T.length <= A) continue;
                                    this.Bjo.DamageId = T[A], this.Bjo.BeHitEffect = A < y ? S[A] : FNameUtil_1
                                        .FNameUtil.NONE, this.Bjo.WeaknessBeHitEffect = A < L ? I[A] : FNameUtil_1
                                        .FNameUtil.NONE
                                }
                                for (const R of this.Bjo.ArrayHitActorData) this.mXs(R, t, M) && t++
                            }
                        }
                    }
                    this.aag(i)
                }
                for (const k of this.Bjo.LastArrayHitActorData) k.IsValidHit && (!(_ = k.Actor) || (_ = this.Bjo
                        .MapHitActorData.get(_)) && _.IsValidHit || BulletCollisionUtil_1.BulletCollisionUtil
                    .EntityLeave(this.a7o, k));
                this.Bjo.LastFramePosition.FromUeVector(l), this.Bjo.IsInProcessHit = !1, this.Bjo
                    .UpdateLastHitActorData()
            } else {
                if (0 < this.Bjo.LastArrayHitActorData.length) {
                    this.Bjo.IsInProcessHit = !0;
                    for (const e of this.Bjo.LastArrayHitActorData) e.IsValidHit && BulletCollisionUtil_1
                        .BulletCollisionUtil.EntityLeave(this.a7o, e);
                    this.Bjo.IsInProcessHit = !1, this.Bjo.ClearLastHitActorData()
                }
                0 < this.Bjo.ArrayHitActor.length && this.Bjo.ClearHitActorData(), this.Bjo.LastFramePosition
                    .FromUeVector(this.a7o.GetCollisionLocation())
            }
        }
        OLg(e = !1) {
            var i = this.Bjo.ArrayHitActorData,
                l = i.length;
            if (1 < l) {
                for (let t = 0; t < l; t++) {
                    var o, s = i[t],
                        r = BulletCollisionInfo_1.bulletHitPriorityList[s.Type];
                    void 0 !== r ? e && 1 === s.Type ? (o = Math.floor(999 * Math.random()), s.Priority = r - o) : s
                        .Priority = r - t : s.Priority = 0
                }
                i.sort((t, e) => e.Priority - t.Priority)
            }
        }
        aag(t) {
            var e = t.BulletDataMain;
            if (e.IsPerformance)
                if (e.Logic.DestroyOnHitObstacle && BulletCollisionSystem.CheckHitGround(t)) {
                    var i = BulletPool_1.BulletPool.CreateBulletHitActorData();
                    i.Type = 4, this.LWo(i), BulletPool_1.BulletPool.RecycleBulletHitActorData(i)
                } else if (0 < e.Execution.ReboundBitMask)
                for (const s of ModelManager_1.ModelManager.BulletModel.GetAttackers())
                    if (t.AttackerId !== s) {
                        var l = ModelManager_1.ModelManager.BulletModel.GetBulletSetByAttacker(s);
                        if (l)
                            for (const r of l) {
                                var o = r.GetBulletInfo();
                                if (0 < (e.Execution.ReboundBitMask & o.BulletDataMain.Logic.ReboundChannel))
                                return this.Ojo.ActionRebound(o), BulletController_1.BulletController
                                    .DestroyBullet(t.BulletEntityId, !1), void EventSystem_1.EventSystem
                                    .EmitWithTarget(o.Attacker, EventDefine_1.EEventName.BulletRebound, t
                                        .Attacker, t.BulletInitParams.SkillId)
                            }
                    }
        }
        cXs(t, e) {
            return this.Zjo(t) ? (t.ValidProcessIndex = e, t.IsValidHit = !0, this.Bjo.LastMapHitActorData.get(t
                    .Actor)
                ?.IsValidHit && (t.IsContinueHit = !0), this.eWo(t), !0) : (t.IsValidHit = !1, t
                .IsContinueHit = !1)
        }
        mXs(t, e, i) {
            return this.Zjo(t) ? (t.ValidProcessIndex = e, i ? (t.IsValidHit = !0, this.Bjo.LastMapHitActorData.get(
                    t.Actor)
                ?.IsValidHit && (t.IsContinueHit = !0)) : t.IsValidHit || (t.IsValidHit = !0, t
                .IsContinueHit = !0), this.eWo(t), !0) : (i ? (t.IsValidHit = !1, t.IsContinueHit = !1) : t
                .IsValidHit && ((e = this.Bjo.LastMapHitActorData.get(t.Actor))
                    ?.IsValidHit && (e.IsValidHit = !1, BulletCollisionUtil_1.BulletCollisionUtil.EntityLeave(
                        this.a7o, t)), t.IsValidHit = !1, t.IsContinueHit = !1), !1)
        }
        Xjo() {
            var t = this.a7o;
            return !((t.CloseCollision || t.NeedDestroy || !t.CollisionInfo.IsStartup || t.ActorComponent.Owner
                ?.IsActorBeingDestroyed()) ?? t.IsFrozen) && !t.IsTensile
        }
        sSa() {
            var e = this.a7o,
                i = this.Bjo;
            if (!i.IsProcessOpen) return !1;
            if (0 < i.ActiveLengthMs && e.LiveTime - i.ActiveDelayMs > i.ActiveLengthMs) return !1;
            if (0 < i.IntervalMs && !e.BulletDataMain.Base.IntervalAfterHit) {
                let t = e.LiveTimeAddDelta - i.ActiveDelayMs;
                if (0 < i.ActiveLengthMs && (t = Math.min(t, i.ActiveLengthMs + MathUtils_1.MathUtils.SmallNumber)),
                    i.StageInterval = Math.floor(t / i.IntervalMs) + 1, i.StageInterval - i.LastStageInterval <= 0)
                    return !1
            }
            return !0
        }
        tWo(t) {
            var e;
            return !(!t.ActorComponent.NeedDetach || t.ActorComponent.NeedDetachForBaseMovement) || !(0 == (e = (e =
                    t.MoveInfo)
                .BulletSpeed * e.BulletSpeedRatio) || e * this.mie < t.Size.X)
        }
        Yjo() {
            if (4 === this.bjo || this.Bjo.RegionComponent) return !1;
            var t = this.a7o,
                e = this.Bjo.NeedHitObstacles,
                i = t.BulletDataMain.Base.IsOversizeForTrace;
            let l = !0,
                o = !0;
            l = this.Bjo.HasObstaclesCollision ? (o = e, !i && this.tWo(t)) : (o = !1, e ? !i : !i && this.tWo(t)),
                this.Bjo.ClearHitActorData();
            var s = BulletPool_1.BulletPool.CreateVector();
            if (s.FromUeVector(t.GetCollisionLocation()), this.Bjo.LastFramePosition.Equals(s) && s.AdditionEqual(t
                    .ActorComponent.ActorForwardProxy), o && this.iWo(t, s), !l) return BulletPool_1.BulletPool
                .RecycleVector(s), !1;
            let r = !(this.Bjo.HasSearchedHitActorsCurFrame = !0),
                a = void 0,
                n = void 0;
            switch (t.BulletDataMain.Base.Shape) {
                case 0:
                    this.Bjo.UpdateTraceBox || (this.Bjo.UpdateTraceBox = BulletTraceElementPool_1
                            .BulletTraceElementPool.GetTraceBoxElement(ModelManager_1.ModelManager.BulletModel
                                .GetFastMoveTrace(t.BulletDataMain.Logic.ProfileName.toString(), t.BulletRowName), t
                                .AttackerId, this.Bjo.IgnoreQueries)), n = this.Bjo.UpdateTraceBox,
                        TraceElementCommon_1.TraceElementCommon.SetStartLocation(n, this.Bjo.LastFramePosition),
                        TraceElementCommon_1.TraceElementCommon.SetEndLocation(n, s), TraceElementCommon_1
                        .TraceElementCommon.SetBoxHalfSize(n, t.Size), TraceElementCommon_1.TraceElementCommon
                        .SetBoxOrientation(n, t.CollisionRotator), (r = TraceElementCommon_1.TraceElementCommon
                            .BoxTrace(n, PROFILE_UPDATETRACE_BOX)) && (a = n.HitResult);
                    break;
                case 1:
                    this.Bjo.UpdateTraceSphere || (this.Bjo.UpdateTraceSphere = BulletTraceElementPool_1
                            .BulletTraceElementPool.GetTraceSphereElement(ModelManager_1.ModelManager.BulletModel
                                .GetFastMoveTrace(t.BulletDataMain.Logic.ProfileName.toString(), t.BulletRowName), t
                                .AttackerId, this.Bjo.IgnoreQueries)), (n = this.Bjo.UpdateTraceSphere)
                        .Radius = t.Size.X, TraceElementCommon_1.TraceElementCommon.SetStartLocation(n, this.Bjo
                            .LastFramePosition), TraceElementCommon_1.TraceElementCommon.SetEndLocation(n, s), (r =
                            TraceElementCommon_1.TraceElementCommon.SphereTrace(n, PROFILE_UPDATETRACE_SPHERE)) && (
                            a = n.HitResult);
                    break;
                case 3:
                    this.Bjo.UpdateTraceBox || (this.Bjo.UpdateTraceBox = BulletTraceElementPool_1
                            .BulletTraceElementPool.GetTraceBoxElement(ModelManager_1.ModelManager.BulletModel
                                .GetFastMoveTrace(t.BulletDataMain.Logic.ProfileName.toString(), t.BulletRowName), t
                                .AttackerId, this.Bjo.IgnoreQueries)), n = this.Bjo.UpdateTraceBox,
                        TraceElementCommon_1.TraceElementCommon.SetStartLocation(n, this.Bjo.LastFramePosition),
                        TraceElementCommon_1.TraceElementCommon.SetEndLocation(n, s);
                    var h = BulletPool_1.BulletPool.CreateVector();
                    h.Set(this.a7o.Size.X, this.a7o.Size.X, this.a7o.Size.Z), TraceElementCommon_1
                        .TraceElementCommon.SetBoxHalfSize(n, h), BulletPool_1.BulletPool.RecycleVector(h),
                        TraceElementCommon_1.TraceElementCommon.SetBoxOrientation(n, t.CollisionRotator), (r =
                            TraceElementCommon_1.TraceElementCommon.BoxTrace(n, PROFILE_UPDATETRACE_BOX)) && (a = n
                            .HitResult);
                    break;
                case 2:
                    this.Bjo.UpdateTraceBox || (this.Bjo.UpdateTraceBox = BulletTraceElementPool_1
                            .BulletTraceElementPool.GetTraceBoxElement(ModelManager_1.ModelManager.BulletModel
                                .GetFastMoveTrace(t.BulletDataMain.Logic.ProfileName.toString(), t.BulletRowName), t
                                .AttackerId, this.Bjo.IgnoreQueries)), n = this.Bjo.UpdateTraceBox,
                        TraceElementCommon_1.TraceElementCommon.SetStartLocation(n, this.Bjo.LastFramePosition),
                        TraceElementCommon_1.TraceElementCommon.SetEndLocation(n, s), TraceElementCommon_1
                        .TraceElementCommon.SetBoxHalfSize(n, BulletCollisionUtil_1.BulletCollisionUtil
                            .GetSectorExtent(this.a7o.Size, this.Bjo.CenterLocalLocation)), TraceElementCommon_1
                        .TraceElementCommon.SetBoxOrientation(n, t.CollisionRotator), (r = TraceElementCommon_1
                            .TraceElementCommon.BoxTrace(n, PROFILE_UPDATETRACE_BOX)) && (a = n.HitResult);
                    break;
                default:
                    this.Bjo.UpdateTraceLine || (this.Bjo.UpdateTraceLine = BulletTraceElementPool_1
                            .BulletTraceElementPool.GetTraceLineElement(ModelManager_1.ModelManager.BulletModel
                                .GetFastMoveTrace(t.BulletDataMain.Logic.ProfileName.toString(), t.BulletRowName), t
                                .AttackerId, this.Bjo.IgnoreQueries)), n = this.Bjo.UpdateTraceLine,
                        TraceElementCommon_1.TraceElementCommon.SetStartLocation(n, this.Bjo.LastFramePosition),
                        TraceElementCommon_1.TraceElementCommon.SetEndLocation(n, s), (r = TraceElementCommon_1
                            .TraceElementCommon.LineTrace(n, PROFILE_UPDATE_TRACE_DEFAULT)) && (a = n.HitResult)
            }
            if (BulletConstant_1.BulletConstant.OpenMoveLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("Bullet", 20,
                    "BulletCollisionSystem TraceHighSpeed", ["Bullet", t.BulletRowName], ["Last", this.Bjo
                        .LastFramePosition
                    ], ["Current", s], ["NeedDetach", t.ActorComponent.NeedDetach]), BulletPool_1.BulletPool
                .RecycleVector(s), r) {
                var _ = a.GetHitCount();
                if (!(_ <= 0))
                    if (1 === _) this.Kjo(a.Actors.Get(0), a.Components.Get(0), a.ItemArray.Get(0), void 0, a, 0);
                    else {
                        var u = new Array,
                            B = a.Components,
                            c = a.Actors,
                            C = a.ItemArray,
                            v = a.LocationX_Array,
                            f = a.LocationY_Array,
                            m = a.LocationZ_Array;
                        for (let t = 0; t < _; t++) {
                            var E = BulletPool_1.BulletPool.CreateBulletHitTempResult();
                            E.Index = t, E.ImpactPoint.X = v.Get(t), E.ImpactPoint.Y = f.Get(t), E.ImpactPoint.Z = m
                                .Get(t), E.DistSquared = Vector_1.Vector.DistSquared(E.ImpactPoint, this.Bjo
                                    .LastFramePosition), E.Component = B.Get(t), E.Actor = c.Get(t), E.HitItem = C
                                .Get(t), u.push(E)
                        }
                        0 < u.length && u.sort((t, e) => t.DistSquared - e.DistSquared);
                        for (const d of u) this.Kjo(d.Actor, d.Component, d.HitItem, d, a), BulletPool_1.BulletPool
                            .RecycleBulletHitTempResult(d)
                    }
            }
            return !0
        }
        Jjo() {
            var e = this.a7o;
            if ("" !== e.BulletDataMain.Move.BoneNameString) {
                var t = BulletPool_1.BulletPool.CreateVector(),
                    i = (t.FromUeVector(e.AttackerActorComp.ActorLocationProxy), BulletPool_1.BulletPool
                        .CreateVector()),
                    l = (i.FromUeVector(e.InitPosition), i.Z = t.Z, Math.sqrt(e.AttackerActorComp.ScaledRadius));
                if (Vector_1.Vector.DistSquared2D(t, i) < l) BulletPool_1.BulletPool.RecycleVector(t), BulletPool_1
                    .BulletPool.RecycleVector(i);
                else {
                    l = BulletTraceElementPool_1.BulletTraceElementPool.GetTraceLineElement(ModelManager_1
                            .ModelManager.BulletModel.ObjectTypeObstacles, e.AttackerId, this.Bjo.IgnoreQueries),
                        t = (TraceElementCommon_1.TraceElementCommon.SetStartLocation(l, t), TraceElementCommon_1
                            .TraceElementCommon.SetEndLocation(l, i), BulletPool_1.BulletPool.RecycleVector(t),
                            BulletPool_1.BulletPool.RecycleVector(i), TraceElementCommon_1.TraceElementCommon
                            .LineTrace(l, "BulletCheckPosition"));
                    if (t) {
                        var i = l.HitResult,
                            o = i.GetHitCount(),
                            s = i.Components,
                            r = i.Actors,
                            a = i.ItemArray;
                        for (let t = 0; t < o; t++) {
                            var n = r.Get(t),
                                h = e.AttackerActorComp.Owner,
                                h = h instanceof TsBaseCharacter_1.default ? h.BasePlatform : void 0;
                            h && n === h || this.Kjo(n, s.Get(t), a.Get(t))
                        }
                    }
                    BulletTraceElementPool_1.BulletTraceElementPool.RecycleTraceLineElement(l)
                }
            }
        }
        $jo() {
            this.Bjo.HasSearchedHitActorsCurFrame = !0;
            var e = [],
                i = BulletCollisionSystem.czd(this.bjo, this.a7o.Size);
            if (ControllerHolder_1.ControllerHolder.WorldController.GetEntitiesInRangeWithLocation(this.a7o
                    .ActorComponent.ActorLocation, i, 511, e, !0), 0 < e.length) {
                i = this.a7o.BulletDataMain.Base;
                let t = i.BigRangeHitSceneItem;
                t && (this.a7o.CollisionInfo.IntervalMs < BIG_BULLET_SEARCH_SCENE_ITME_MIN_TIME || i
                    .IntervalAfterHit) && (CombatLog_1.CombatLog.Error("Bullet", this.a7o?.Entity,
                    "大范围子弹对场景物件生效必须配置【作用间隔】大于0.1秒且不能勾选【作用间隔基于个体】", ["BulletRowName", this.a7o
                        ?.BulletRowName]), t = !1), BulletCollisionSystem.oWo.Start();
                for (const l of e) this.rWo(l, t);
                BulletCollisionSystem.oWo.Stop()
            }
        }
        rWo(t, e) {
            var i, e = this.aSa(t, e);
            0 !== e && (i = t.Entity.GetComponent(1))
                ?.ActorLocationProxy && this.hSa(t, i, e)
        }
        aSa(t, e) {
            var i;
            return t?.IsInit && (t = t.Entity) && (i = t.GetComponent(0)) ? (i = i.GetEntityType()) === Protocol_1
                .Aki.Protocol.kks.Proto_Player || i === Protocol_1.Aki.Protocol.kks.Proto_Monster || i ===
                Protocol_1.Aki.Protocol.kks.Proto_Vision ? this.aIa(1) : e && i === Protocol_1.Aki.Protocol.kks
                .Proto_SceneItem && t.GetComponent(168) ? this.aIa(3) : 0 : 0
        }
        zjo() {
            var e = this.Bjo.RegionDetectComponent,
                t = this.Bjo.RegionComponent,
                i = this.a7o.BulletDataMain.Base.BigRangeSearchType;
            if (e && t) {
                this.Bjo.HasSearchedHitActorsCurFrame = !0;
                var l = [],
                    t = this.a7o.IsCollisionRelativeLocationZero ? this.a7o.ActorComponent.ActorLocation : t
                    .D_K2_GetComponentLocation(),
                    o = BulletCollisionSystem.czd(this.bjo, this.a7o.Size);
                if (ControllerHolder_1.ControllerHolder.WorldController.GetEntitiesInRangeWithLocation(t, o, 511, l,
                        !0), 0 < l.length) {
                    var s = this.a7o.BulletDataMain.Base;
                    let t = s.BigRangeHitSceneItem;
                    t && (this.a7o.CollisionInfo.IntervalMs < BIG_BULLET_SEARCH_SCENE_ITME_MIN_TIME || s
                        .IntervalAfterHit) && (CombatLog_1.CombatLog.Error("Bullet", this.a7o?.Entity,
                        "大范围子弹对场景物件生效必须配置【作用间隔】大于0.1秒且不能勾选【作用间隔基于个体】", ["BulletRowName", this.a7o
                            ?.BulletRowName
                        ]), t = !1), BulletCollisionSystem.oWo.Start();
                    for (const r of l) this.sWo(r, e, t, i);
                    BulletCollisionSystem.oWo.Stop()
                }
                UE.KuroDestructibleActor.D_ApplyDamageForActorsInRange(e, t, o)
            }
        }
        sWo(e, i, l, o) {
            l = this.aSa(e, l);
            if (0 !== l) {
                var s = e.Entity.GetComponent(1),
                    r = s?.ActorLocation;
                if (r) {
                    let t = i.Detect(r, BulletConstant_1.BulletConstant.RegionKey);
                    if (!t && 1 === o && 1 === l) {
                        var a = s,
                            r = a.GetMapPartCollision();
                        if (0 < r.size)
                            for (var [n, h] of r.entries())
                                if (a.GetPartHitConf(n) && a.IsPartComponentEnable(n) && i.Detect(h
                                        .D_K2_GetComponentLocation(), BulletConstant_1.BulletConstant.RegionKey)) {
                                    t = !0;
                                    break
                                }
                    }
                    t && this.hSa(e, s, l)
                }
            }
        }
        iWo(t, e) {
            var i = t.MoveInfo;
            if (t.CollisionInfo.HasObstaclesCollision) {
                this.Bjo.ObstaclesTraceElement || (this.Bjo.ObstaclesTraceElement = BulletTraceElementPool_1
                    .BulletTraceElementPool.GetTraceSphereElement(ModelManager_1.ModelManager.BulletModel
                        .ObjectTypeObstacles, t.AttackerId, this.Bjo.IgnoreQueries));
                var l, o, s = this.Bjo.ObstaclesTraceElement,
                    t = t.BulletDataMain.Obstacle;
                if (s.Radius = t.Radius, i.ObstaclesOffset.IsZero() ? (TraceElementCommon_1.TraceElementCommon
                        .SetStartLocation(s, this.Bjo.LastFramePosition), TraceElementCommon_1.TraceElementCommon
                        .SetEndLocation(s, e)) : (t = BulletPool_1.BulletPool.CreateVector(), l = BulletPool_1
                        .BulletPool.CreateVector(), o = UE.KismetMathLibrary.FindLookAtRotation(this.Bjo
                            .LastFramePosition.ToUeVectorOld(), e.ToUeVectorOld()), BulletCollisionSystem.aWo
                        .SetRotation(o.Quaternion()), BulletCollisionSystem.aWo.SetLocation(this.Bjo
                            .LastFramePosition), BulletCollisionSystem.aWo.TransformPosition(i.ObstaclesOffset, t),
                        BulletCollisionSystem.aWo.SetLocation(e), BulletCollisionSystem.aWo.TransformPosition(i
                            .ObstaclesOffset, l), TraceElementCommon_1.TraceElementCommon.SetStartLocation(s, t),
                        TraceElementCommon_1.TraceElementCommon.SetEndLocation(s, l), BulletPool_1.BulletPool
                        .RecycleVector(t), BulletPool_1.BulletPool.RecycleVector(l)), TraceElementCommon_1
                    .TraceElementCommon.SphereTrace(s, PROFILE_OBSTACLES)) {
                    var r = s.HitResult,
                        a = r.Components,
                        n = r.Actors,
                        h = r.GetHitCount();
                    for (let t = 0; t < h; t++) this.hWo(n.Get(t), a.Get(t), r, t)
                }
            }
        }
        lWo(t) {
            let e = this.Bjo.MapBulletConditionResult.get(t);
            return e || (e = BulletPool_1.BulletPool.CreateBulletConditionResult(), this.Bjo
                .MapBulletConditionResult.set(t, e)), !e.KeepDisable && !(e.HasConstResult && !e.ConstResult ||
                (e.ConstResult = this._Wo(t), e.HasConstResult = !0, !e.ConstResult))
        }
        uWo(t) {
            var e = t.ConditionResult;
            return e ? 0 !== t.Type && !!this.cWo(t) || !(e.KeepDisable = !0) : (Log_1.Log.CheckError() && Log_1.Log
                .Error("Bullet", 17, "生成HitActorData前没有经过PreCheckCondition"), !1)
        }
        cWo(t) {
            return !(4 === this.a7o.BulletDataMain.Base.Shape && 1 === t.Type && !this.qjo.BlockByCharacter)
        }
        Zjo(t) {
            if (t.Actor?.IsValid()) {
                var e = t.ConditionResult;
                if (e) return !e.KeepDisable && (this.mWo(t) ? !!this.dWo(t) && this.uTf(t) : !(e.KeepDisable = !
                0));
                Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17, "生成HitActorData前没有经过PreCheckCondition");
                for (const i of this.Bjo.MapBulletConditionResult.keys()) {
                    i === t.Actor && Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17,
                        "MapBulletConditionResult有该actor的数据");
                    break
                }
            }
            return !1
        }
        _Wo(t) {
            var e;
            return !(!t || (e = this.a7o.BulletDataMain, t === this.a7o.Actor) || !(e.Base.HitConditionTagId || this
                    .a7o.BulletCamp & BulletActionInitHit_1.SELF_NUMBER) && t === this.a7o.AttackerActorComp
                .Owner)
        }
        mWo(t) {
            if (0 === t.Type) return !1;
            if (!t.Actor?.IsValid()) return !1;
            if (t.EntityHandle && !t.EntityHandle.Valid) return !1;
            if (1 === t.Type) {
                var e = this.a7o.Attacker.GetComponent(63)
                    ?.GetAttributeHolder() ?? this.a7o.Attacker;
                if (ExtraEffectDamageFilter_1.DamageFilter.ApplyEffects(e, t.Entity, this.a7o.BulletInitParams
                        .BulletRowName, this.a7o.Tags, this.a7o.BulletInitParams.SkillId, this.a7o.CollisionInfo
                        .DamageId, this.a7o.BulletInitParams.BattleContext?.BattleFlags)) return !1
            }
            return !0
        }
        uTf(t) {
            var e, i;
            return 1 !== t.Type || !(e = t.Entity?.GetComponent(188))
                ?.HasBuffTrigger(18) || 0 === (i = this.a7o.CollisionInfo.DamageId) || !(i = ModelManager_1
                    .ModelManager.DamageModel?.GetDamageConfigById(i)) || 0 === AbilityUtils_1.AbilityUtils
                .GetLevelValue(i.RateLv, 0, 0) && 0 === i.FormulaType || (i = (this.a7o.Attacker.GetComponent(63)
                        ?.GetAttributeHolder() ?? this.a7o.Attacker)
                    .GetComponent(188), e.TriggerEvents(18, i, {}), this.fWo(t))
        }
        dWo(t) {
            return !!this.CWo(t) && !!this.gWo(t) && !!this.fWo(t)
        }
        CWo(t) {
            var e = this.a7o.BulletDataMain,
                i = e.Base.HitConditionTagId;
            return !(i && !BulletUtil_1.BulletUtil.DoesEntityContainsTag(t.Entity, i) || (i = e.Base.BanHitTagId) &&
                BulletUtil_1.BulletUtil.DoesEntityContainsTag(t.Entity, i))
        }
        gWo(t) {
            if (this.a7o.CloseCollision) return !0;
            switch (this.a7o.BulletDataMain.Base.Shape) {
                case 3:
                    var e = this.a7o.CenterLocation,
                        i = this.a7o.AttackerMoveComp?.IsStandardGravity ?? !0 ? void 0 : this.a7o.AttackerMoveComp
                        .GravityUp,
                        l = t.Components;
                    if (!l || !l.length) return !0;
                    for (const r of l)
                        if (SpaceUtils_1.SpaceUtils.IsComponentInRingArea(e, this.a7o.Size, r, i)) return !0;
                    return !1;
                case 2:
                    var o = this.a7o.CenterLocation,
                        s = BulletPool_1.BulletPool.CreateRotator(),
                        l = (s.FromUeRotator(this.a7o.CollisionInfo.CollisionTransform.Rotator()), t.Components);
                    if (!l || !l.length) return BulletPool_1.BulletPool.RecycleRotator(s), !0;
                    for (const a of l)
                        if (SpaceUtils_1.SpaceUtils.IsComponentInSectorArea(o, this.a7o.Size, s.Quaternion(), a))
                            return BulletPool_1.BulletPool.RecycleRotator(s), !0;
                    return BulletPool_1.BulletPool.RecycleRotator(s), !1;
                default:
                    return !0
            }
        }
        fWo(t) {
            var e = t.Type;
            return 1 !== e && 7 !== e || (e = t.Entity.GetComponent(1), BulletUtil_1.BulletUtil.AttackedCondition(
                this.a7o, e))
        }
        Kjo(i, l, o, s, r, a) {
            if (BulletConstant_1.BulletConstant.OpenHitActorLog && BulletLog_1.BulletLog.Debug(this.a7o.Attacker,
                    "触发碰撞", ["BulletRowName", this.a7o.BulletRowName], ["Actor", i.GetName()], ["Component", l
                        .GetName()
                    ], ["Bone", r?.BoneNameArray?.Num() ?? 0]), this.lWo(i)) {
                let t = this.Bjo.MapHitActorData.get(i),
                    e = !1;
                if (t) {
                    if (t.HasComponent(l)) return
                } else if (e = !0, !(t = this.pWo(i, l, o))) return;
                this.vWo(t, l) ? (t.AddComponent(l), r && 4 === t.Type && (s ? t.AddHitTempResult(s, r.BoneNameArray
                        .Get(a)) : t.AddHitResult(r, a)), e && (o = this.Bjo.MapBulletConditionResult.get(i), t
                        .ConditionResult = o, this.uWo(t) ? (this.Bjo.AddHitActorData(i, t), BulletConstant_1
                            .BulletConstant.OpenHitActorLog && BulletLog_1.BulletLog.Debug(this.a7o.Attacker,
                                "碰撞通过预检测", ["BulletRowName", this.a7o.BulletRowName], ["actor", i.GetName()], [
                                    "type", t.Type
                                ])) : BulletPool_1.BulletPool.RecycleBulletHitActorData(t))) : e && BulletPool_1
                    .BulletPool.RecycleBulletHitActorData(t)
            }
        }
        hWo(e, t, i, l) {
            if (this.Bjo.HasObstaclesCollision && !this.a7o.NeedDestroy && 2 !== this.a7o.BulletDataMain.Move
                .FollowType) {
                var o = ModelManager_1.ModelManager.SceneInteractionModel.GetEntityByActor(e);
                if (!(o?.Entity?.GetComponent(168) ?? o?.Entity?.GetComponent(176)) && !(e && (e instanceof UE
                        .KuroEntityActor || UE.KuroStaticLibrary.IsImplementInterface(e.GetClass(), UE
                            .BPI_CreatureInterface_C.StaticClass())) || e instanceof UE.TriggerVolume)) {
                    o = this.Bjo.MapHitActorData.get(e);
                    if (!o) {
                        o = this.MWo(e);
                        let t = this.Bjo.MapBulletConditionResult.get(e);
                        t || (t = BulletPool_1.BulletPool.CreateBulletConditionResult(), this.Bjo
                                .MapBulletConditionResult.set(e, t), t.HasConstResult = !0, t.ConstResult = !0), o
                            .ConditionResult = t, o.AddHitResult(i, l), this.Bjo.AddHitActorData(e, o)
                    }
                    BulletConstant_1.BulletConstant.OpenHitActorLog && BulletLog_1.BulletLog.Debug(this.a7o
                        .Attacker, "触发碰撞 障碍物检测", ["Bullet", this.a7o?.BulletRowName], ["Actor", e.GetName()])
                }
            }
        }
        hSa(e, i, l) {
            var o = i.Owner;
            if (BulletConstant_1.BulletConstant.OpenHitActorLog && BulletLog_1.BulletLog.Debug(this.a7o.Attacker,
                    "触发碰撞（大范围子弹）", ["BulletRowName", this.a7o.BulletRowName], ["Actor", o.GetName()], ["entityId", e
                        .Id
                    ]), this.lWo(o)) {
                var s = this.Bjo.MapHitActorData.get(o);
                if (!s) {
                    if ((s = BulletPool_1.BulletPool.CreateBulletHitActorData())
                        .Actor = o, s.EntityHandle = e, 1 === (s.Type = l)) {
                        var r = i,
                            a = r.GetMapPartCollision();
                        if (0 === a.size) s.AddComponent(r.Actor.CapsuleComponent);
                        else {
                            let t = !1;
                            for (var [n, h] of a.entries()) r.GetPartHitConf(n) && r.IsPartComponentEnable(n) && (s
                                .AddComponent(h), t = !0);
                            if (!t) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 17,
                                    "大范围子弹搜索到多部位的实体，没找到合适的碰撞部位", ["BulletRowName", this.a7o.BulletRowName], [
                                        "Actor", o.GetName()
                                    ], ["entityId", e.Id]), void BulletPool_1.BulletPool
                                .RecycleBulletHitActorData(s)
                        }
                    } else {
                        if (3 !== l) return void BulletPool_1.BulletPool.RecycleBulletHitActorData(s);
                        {
                            let t = !1;
                            a = i, l = a.GetMainCollisionActor()
                                ?.GetComponentByClass(UE.PrimitiveComponent.StaticClass());
                            if (l ? (s.AddComponent(l), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 17,
                                    "大范围子弹搜索到场景物", ["BulletRowName", this.a7o.BulletRowName], ["Actor", o
                                        .GetName()
                                    ], ["entityId", e.Id]), t = !0) : (i = a.GetPrimitiveComponent()) && (Log_1.Log
                                    .CheckDebug() && Log_1.Log.Debug("Bullet", 17,
                                        "大范围子弹搜索到场景物，没找到MainCollisionActor,用BaseItem的PrimitiveComponent代替", [
                                            "BulletRowName", this.a7o.BulletRowName
                                        ], ["Actor", o.GetName()], ["entityId", e.Id]), s.AddComponent(i), t = !0),
                                !t) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 17,
                                    "大范围子弹搜索到场景物件，没找到合适的碰撞体", ["BulletRowName", this.a7o.BulletRowName], [
                                        "Actor", o.GetName()
                                    ], ["entityId", e.Id]), void BulletPool_1.BulletPool
                                .RecycleBulletHitActorData(s)
                        }
                    }
                    l = this.Bjo.MapBulletConditionResult.get(o);
                    s.ConditionResult = l, this.uWo(s) ? (this.Bjo.AddHitActorData(o, s), BulletConstant_1
                        .BulletConstant.OpenHitActorLog && BulletLog_1.BulletLog.Debug(this.a7o.Attacker,
                            "碰撞通过预检测", ["BulletRowName", this.a7o.BulletRowName], ["actor", o.GetName()], [
                                "type", s.Type
                            ])) : BulletPool_1.BulletPool.RecycleBulletHitActorData(s)
                }
            }
        }
        vWo(t, e) {
            if (1 === t.Type) {
                t = t.Entity.GetComponent(3), e = e.GetName();
                if (t.IsPartHit && (e === BulletConstant_1.BulletConstant.MoveCylinder || !t.IsPartComponentEnable(
                        e))) return !1
            }
            return !0
        }
        pWo(e, t, i) {
            var l = BulletPool_1.BulletPool.CreateBulletHitActorData();
            if (l.Actor = e) {
                let t = void 0;
                if (e instanceof UE.KuroEntityActor ? t = e.EntityId : UE.KuroStaticLibrary.IsImplementInterface(e
                        .GetClass(), UE.BPI_CreatureInterface_C.StaticClass()) && (t = e.GetEntityId()), void 0 !==
                    t) {
                    var o = ModelManager_1.ModelManager.CharacterModel.GetHandle(t);
                    if ((l.EntityHandle = o)
                        ?.Valid) {
                        var o = o.Entity,
                            s = o.GetComponent(0),
                            r = s?.GetEntityType();
                        if (r === Protocol_1.Aki.Protocol.kks.Proto_SceneItem) return l.Type = this.aIa(3), l;
                        if (r === Protocol_1.Aki.Protocol.kks.HI_) return l.Type = this.aIa(7), l;
                        if (r === Protocol_1.Aki.Protocol.kks.Proto_Npc) return l.Type = this.aIa(5), l;
                        if (r === Protocol_1.Aki.Protocol.kks.Proto_Animal && 2 === s.GetEntityCamp()) return l
                            .Type = this.aIa(6), l;
                        if (o.GetComponent(3)) return l.Type = this.aIa(1), l
                    } else {
                        r = ModelManager_1.ModelManager.BulletModel.GetBulletEntityById(t);
                        if (r && r instanceof BulletEntity_1.BulletEntity) return l.Type = this.aIa(2), l
                            .BulletEntityId = t, l
                    }
                    return l.Type = 0, l
                }
            }
            s = ModelManager_1.ModelManager.SceneInteractionModel.GetEntityByActor(e);
            return s?.Valid ? (l.EntityHandle = s, l.Type = this.aIa(3), l) : this.Bjo.HasObstaclesCollision ?
                void 0 : (this.a7o.BulletDataMain.Logic.IgnoreWater && BulletConstant_1.BulletConstant
                    .ProfileNameWater.op_Equality(UE.KuroCollisionLibrary.GetCollisionProfileName(t, i)) ? l.Type =
                    0 : l.Type = this.aIa(4), l)
        }
        aIa(t) {
            return 0 === this.sIa || t === this.sIa ? t : 0
        }
        MWo(t) {
            var e = BulletPool_1.BulletPool.CreateBulletHitActorData();
            return e.Actor = t, e.Type = 4, e.FromObstaclesCollision = !0, e
        }
        eWo(t) {
            var e = this.a7o;
            if (!e.NeedDestroy) {
                BulletCollisionSystem.EWo.Start();
                var i = this.SWo(t);
                try {
                    switch (i?.Start(), t.Type) {
                        case 1:
                            this.yWo(t);
                            break;
                        case 2:
                            this.IWo(t);
                            break;
                        case 3:
                            this.TWo(t);
                            break;
                        case 7:
                            this.Wr_(t);
                            break;
                        case 4:
                            this.LWo(t);
                            break;
                        case 5:
                        case 6:
                            if (t.EntityHandle?.Valid) break;
                            return void EventSystem_1.EventSystem.EmitWithTarget(t.Entity, EventDefine_1.EEventName
                                .BulletHitSpecialCharacter, e)
                    }
                    BulletHitCountUtil_1.BulletHitCountUtil.CheckHitCountTotal(this.a7o) && (BulletStaticFunction_1
                        .BulletStaticFunction.SpawnHitEffect(this.a7o, 8, "[BulletCollisionSystem.ProcessHit]"),
                        this.a7o.ChildInfo?.SetIsNumberNotEnough(!0), BulletController_1.BulletController
                        .DestroyBullet(e.BulletEntityId, !1))
                } catch (t) {
                    t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Bullet", 17,
                        "Bullet ProcessHit Error", t, ["BulletEntityId", this.a7o.BulletEntityId], [
                            "BulletRowName", this.a7o.BulletRowName
                        ], ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17,
                        "Bullet ProcessHit Error", ["BulletEntityId", this.a7o.BulletEntityId], [
                            "BulletRowName", this.a7o.BulletRowName
                        ], ["error", t])
                } finally {
                    i?.Stop()
                }
                BulletCollisionSystem.EWo.Stop()
            }
        }
        SWo(t) {
            var e;
            if (Stats_1.Stat.Enable && t.Entity) return e = t.Entity.Id, t = t.Entity.GetComponent(0)
                ?.GetPbDataId() ?? 0, Stats_1.Stat.CreateNoFlameGraph(`HitEntityId${e}PbDataId` + t)
        }
        yWo(t) {
            var e;
            t.EntityHandle?.Valid && ((e = t.Entity.GetComponent(76))
                ?.Valid && e.IsMultiPart ? this.DWo(t) : this.RWo(t))
        }
        DWo(s) {
            var r = s.Entity.GetComponent(3),
                a = (this.UWo(s.Entity), this.a7o);
            if (this.AWo(s) && BulletHitCountUtil_1.BulletHitCountUtil.CheckHitCountPerVictim(a, s.Entity)) {
                var n = r.Entity,
                    h = r.ActorForwardProxy,
                    _ = n.GetComponent(76),
                    u = [],
                    B = [],
                    c = [];
                let i = !1;
                var C = new Map,
                    v = new Map;
                let l = 0;
                var f = s.Components;
                let o = void 0;
                var m = new Array;
                for (let t = 0, e = f.length; t < e; t++) {
                    var E = f[t];
                    const g = E.GetName();
                    if (g !== BulletConstant_1.BulletConstant.MoveCylinder) {
                        m.push(FNameUtil_1.FNameUtil.GetDynamicFName(g));
                        var d = _.GetPart(g);
                        if (!(u.includes(d) || B.includes(d) || c.includes(d))) {
                            if (BulletConstant_1.BulletConstant.OpenHitActorLog && Log_1.Log.CheckDebug() && Log_1
                                .Log.Debug("Bullet", 20, "子弹击中部位", ["部位", g], ["子弹ID", a.BulletRowName]), d?.Active)
                                if (d.HitBoneName = g, v.set(g, E), d.IsShield) {
                                    var U = BulletPool_1.BulletPool.CreateVector();
                                    if (BulletCollisionUtil_1.BulletCollisionUtil.GetImpactPointCharacter(E, a, U),
                                        C.set(g, U), this.CheckAngle(d.BlockAngle, a, U, h)) {
                                        u.push(d), l = t;
                                        break
                                    }
                                } else d.SeparateDamage ? (B.push(d), d.IsWeakness && (U = BulletPool_1.BulletPool
                                    .CreateVector(), BulletCollisionUtil_1.BulletCollisionUtil
                                    .GetImpactPointCharacter(E, a, U), C.set(g, U))) : (c.push(d), d
                                    .IsWeakness && (d = BulletPool_1.BulletPool.CreateVector(),
                                        BulletCollisionUtil_1.BulletCollisionUtil.GetImpactPointCharacter(E, a,
                                            d), C.set(g, d)), i = !0);
                            else i = !0;
                            d = BulletCollisionUtil_1.BulletCollisionUtil.CalcPartDistance(E, a);
                            BulletConstant_1.BulletConstant.OpenHitActorLog && Log_1.Log.CheckDebug() && Log_1.Log
                                .Debug("Bullet", 20, "命中特效 选择", ["boneName", g], ["cos", d], ["bulletRowName", a
                                    .BulletRowName
                                ]), (void 0 === o || d < o) && (o = d, l = t)
                        }
                    }
                }
                let e = !1;
                if (0 < u.length) BulletHitCountUtil_1.BulletHitCountUtil.AddHitCount(a, n);
                else {
                    for (const P of B) {
                        if (!BulletHitCountUtil_1.BulletHitCountUtil.CheckHitCountPerVictim(a, n)) break;
                        P.IsWeakness && (P.IsWeaknessHit = this.CheckWeakness(P, a, C.get(P.HitBoneName), h, v.get(P
                                .HitBoneName)), P.IsWeaknessHit) && (e = !0), BulletHitCountUtil_1
                            .BulletHitCountUtil.AddHitCount(a, n)
                    }
                    if (0 < c.length) {
                        let t = void 0;
                        for (const T of c)
                            if (T.IsWeakness && (T.IsWeaknessHit = this.CheckWeakness(T, a, C.get(T.HitBoneName), h,
                                    v.get(T.HitBoneName)), T.IsWeaknessHit)) {
                                t = T;
                                break
                            } t && (c.length = 0, e = !0, c.push(t))
                    }
                }
                BulletHitCountUtil_1.BulletHitCountUtil.CheckHitCountPerVictim(a, n) ? i && BulletHitCountUtil_1
                    .BulletHitCountUtil.AddHitCount(a, n) : i = !1;
                r = f[l];
                const g = r.GetName(),
                    p = BulletPool_1.BulletPool.CreateVector();
                C.has(g) ? p.FromUeVector(C.get(g)) : BulletCollisionUtil_1.BulletCollisionUtil
                    .GetImpactPointCharacter(r, a, p), BulletConstant_1.BulletConstant.OpenHitActorLog && Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("Bullet", 20, "命中特效 最终", ["boneName", g], ["bulletRowName", a
                        .BulletRowName
                    ]);
                r = this.a7o.BulletDataMain;
                let t = !0;
                this.Bjo.StopHit || (t = this.PWo(s, r, p, i, g, m, u, B, c, e)), this.Bjo.StopHit = !1, t || (
                    BulletUtil_1.BulletUtil.SummonBullet(this.a7o, 1, s.Entity, !1, p, a.CollisionInfo
                        .LastFramePosition), 0 === a.BulletInitParams.SyncType && this.$ba(r.Logic
                        .DestroyOnHitCharacter, a.BulletEntityId, "本地子弹"));
                for (const [, p] of C) BulletPool_1.BulletPool.RecycleVector(p);
                BulletPool_1.BulletPool.RecycleVector(p)
            }
        }
        GetPreciseForward(t, e) {
            var t = (t.BaseEntity?.GetComponent(76))
                ?.PartForwardByBone?.get(e.GetName()),
                i = this.ro0;
            return "-X" === t ? (i.FromUeVector(e.D_GetForwardVector()), i.MultiplyEqual(-1)) : "-Y" === t ? (i
                    .FromUeVector(e.D_GetRightVector()), i.MultiplyEqual(-1)) : "-Z" === t ? (i.FromUeVector(e
                    .D_GetUpVector()), i.MultiplyEqual(-1)) : "Y" === t ? i.FromUeVector(e.D_GetRightVector()) :
                "Z" === t ? i.FromUeVector(e.D_GetUpVector()) : i.FromUeVector(e.D_GetForwardVector()), i
        }
        CheckWeakness(t, e, i, l, o) {
            var s;
            if (t && (t.IsWeakness && (!t.WeaknessTypeSet || 0 === t.WeaknessTypeSet.size || t.WeaknessTypeSet.has(e
                    .BulletDataMain.Logic.Type)))) return l = t.PreciseWeaknessAngle && o ? this.GetPreciseForward(
                    t, o) : l, s = this.CheckAngle(t.WeaknessAngle, e, i, l), BulletCollisionSystem
                .WeaknessAngleDebugEnabled && BulletCollisionSystem.oo0(t, e, i, t.WeaknessAngle, l, o, s), s;
            return !1
        }
        static oo0(t, e, i, l, o, s, r) {
            var a = e.Entity,
                n = a.Data.Logic.HitDirectionType,
                h = Vector_1.Vector.Create(),
                a = (1 === n ? (a.GetComponent(1)
                    .ActorLocationProxy.Subtraction(i, h), h.Normalize(MathCommon_1.MathCommon.KindaSmallNumber)
                    ) : 0 === n ? (h.FromUeVector(e.AttackerActorComp.ActorLocationProxy), h.SubtractionEqual(
                    i), h.Normalize(MathCommon_1.MathCommon.KindaSmallNumber)) : h.FromUeVector(Vector_1.Vector
                    .ForwardVectorProxy), 0 <= l ? 1 : -1),
                n = Vector_1.Vector.DotProduct(h, o) * a,
                e = 180 * Math.acos(Math.max(-1, Math.min(1, n))) / Math.PI,
                a = (CombatLog_1.CombatLog.Info("Bullet", t.BaseEntity, "WeaknessPartComponentDebug：", ["弱点受击角度判定",
                    r
                ], ["部位名", t.BoneName?.toString()], ["碰撞框名", s?.GetName()], ["受击角度°", e.toFixed(1)], [
                    "受击角度配置°", l.toFixed(1)
                ]), new UE.VectorDouble(i.X, i.Y, i.Z)),
                n = (UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, a, new UE.VectorDouble(i
                        .X + 200 * h.X, i.Y + 200 * h.Y, i.Z + 200 * h.Z), 20, new UE.LinearColor(1, 1, 1, .9),
                    6, 2), 0 <= l ? o.X : -o.X),
                r = 0 <= l ? o.Y : -o.Y,
                t = 0 <= l ? o.Z : -o.Z;
            UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, a, new UE.VectorDouble(i.X +
                200 * n, i.Y + 200 * r, i.Z + 200 * t), 20, new UE.LinearColor(0, 0, 0, .9), 6, 2)
        }
        CheckAngle(t, e, i, l) {
            var o, s;
            return 0 === t || (1 === (s = (o = e.Entity)
                    .Data.Logic.HitDirectionType) ? (o.GetComponent(1)
                    .ActorLocationProxy.Subtraction(i, this.Gjo), this.Gjo.Normalize(MathCommon_1.MathCommon
                        .KindaSmallNumber)) : 0 === s ? (this.Gjo.FromUeVector(e.AttackerActorComp
                    .ActorLocationProxy), this.Gjo.SubtractionEqual(i), this.Gjo.Normalize(MathCommon_1
                    .MathCommon.KindaSmallNumber)) : this.Gjo.FromUeVector(Vector_1.Vector.ForwardVectorProxy),
                this.Njo.FromUeVector(l), t < 0 && this.Njo.MultiplyEqual(-1), Vector_1.Vector.DotProduct(this
                    .Gjo, this.Njo) >= Math.cos(t * (Math.PI / 180)))
        }
        UWo(e) {
            if (e.GetComponent(19)) {
                !this.Bjo.CharacterEntityMap.has(e) && this.Bjo.CharacterEntityMap.set(e, -1);
                var i = this.a7o.BulletDataMain;
                if (i.Base.ContinuesCollision && (this.Bjo.HaveCharacterInBullet = !0, BulletUtil_1.BulletUtil
                        .SummonBullet(this.a7o, 1, e, !0), BulletCollisionUtil_1.BulletCollisionUtil.EntityEnter(
                            this.a7o, e), i.Execution.GeIdApplyToVictim)) {
                    var l, o = this.a7o.AttackerBuffComp,
                        s = e.CheckGetComponent(226),
                        r = e.CheckGetComponent(221);
                    let t = !0;
                    if (t = e.GetComponent(0)
                        .IsRole() && !e.GetComponent(3)
                        .IsRoleAndCtrlByMe ? !1 : t)
                        for (const h of i.Execution.GeIdApplyToVictim) {
                            var a = s.GetBuffApplyTarget(h, o.CreatureDataId),
                                n = i.Execution.WaitEnterGeReply && a?.IsPendingAddBuff(h);
                            a?.HasBuff(h) || n || s.AddBuff(h, {
                                InstigatorId: o.CreatureDataId,
                                Level: this.a7o.SkillLevel,
                                PreMessageId: this.a7o.ContextId,
                                Reason: `子弹${i.BulletRowName}命中`,
                                BulletMessageId: this.a7o.ContextId
                            })
                        }
                    r.HasTag(-648310348) || (r = i.TimeScale.TimeScaleOnHit, i.TimeScale.AreaTimeScale ? 0 < this
                        .Bjo.CharacterEntityMap.get(e) || ((l = e.GetComponent(136)) ? (l = l.SetTimeScale(r
                                .优先级, r.时间膨胀值, r.时间膨胀变化曲线, this.a7o.Duration, 2), this.Bjo
                            .CharacterEntityMap.set(e, l)) : this.Bjo.CharacterEntityMap.set(e, 0)) : this.Bjo
                        .CharacterEntityMap.set(e, 0))
                }
            }
        }
        $ba(t, e, i) {
            t && (BulletController_1.BulletController.DestroyBullet(e, !1), Log_1.Log.CheckDebug()) && Log_1.Log
                .Debug("Bullet", 20, "子弹碰撞单位销毁", ["Info", i])
        }
        Qo0(t, e, i = e.ContextId) {
            var l = e.Attacker?.GetComponent(0)
                ?.GetCreatureDataId();
            l && ModelManager_1.ModelManager.BulletModel.SendDodgeInfoPush(t, l, BigInt(e.BulletRowName), i)
        }
        RWo(i) {
            var l = i.Entity,
                o = i.Entity.GetComponent(3),
                s = this.a7o;
            if (this.UWo(i.Entity), this.AWo(i) && BulletHitCountUtil_1.BulletHitCountUtil.HitCountCondition(s, i
                    .Entity)) {
                var r = s.BulletDataMain;
                if (this.xWo(i.Entity)) UE.AbilitySystemBlueprintLibrary.SendGameplayEventToActor(o.Actor,
                        GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(-63529668), void 0), this.a7o
                    ?.Attacker && l && (this.Qo0(l, this.a7o), u = [this.a7o.Attacker, l, this.a7o.BulletInitParams
                        .SkillId, BigInt(this.a7o.BulletRowName ?? -1)
                    ], SceneTeamController_1.SceneTeamController.EmitEvent(l, EventDefine_1.EEventName
                        .CharLimitDodge, ...u)), BulletStaticFunction_1.BulletStaticFunction.SpawnHitEffect(s, 10,
                        "极限闪避"), this.$ba(r.Logic.DestroyOnHitCharacter, s.BulletEntityId, "极限闪避");
                else {
                    var l = BulletPool_1.BulletPool.CreateVector(),
                        a = i.Components,
                        n = a.length;
                    let t = void 0;
                    var h = new Array;
                    if (0 < n) {
                        let e = 0,
                            i = void 0;
                        for (let t = 0; t < n; t++) {
                            var _ = BulletCollisionUtil_1.BulletCollisionUtil.CalcPartDistance(a[t], s);
                            (void 0 === i || _ < e) && (e = _, i = t), h.push(FNameUtil_1.FNameUtil.GetDynamicFName(
                                a[t].GetName()))
                        }
                        var u = a[i];
                        t = u.GetName(), BulletCollisionUtil_1.BulletCollisionUtil.GetImpactPointCharacter(u, s, l)
                    } else l.FromUeVector(o.GetSocketLocation(BulletConstant_1.BulletConstant.HitCase));
                    let e = !0;
                    this.Bjo.StopHit || (e = this.PWo(i, r, l, !0, t, h)), this.Bjo.StopHit = !1, e || (BulletUtil_1
                            .BulletUtil.SummonBullet(this.a7o, 1, i.Entity, !1, l, s.CollisionInfo
                                .LastFramePosition), 0 === s.BulletInitParams.SyncType && this.$ba(r.Logic
                                .DestroyOnHitCharacter, s.BulletEntityId, "本地子弹")), BulletPool_1.BulletPool
                        .RecycleVector(l)
                }
            }
        }
        xWo(t) {
            return !!this.a7o.BulletDataMain.Logic.CanDodge && !!BulletUtil_1.BulletUtil.DoesEntityContainsTag(t, -
                549410347) && !BulletUtil_1.BulletUtil.DoesEntityContainsTag(t, -1221493771)
        }
        UYm(t, e, i, l, o, s, r) {
            t.HasBuffTrigger(r) && (i = i.Entity.GetComponent(45), l = 0 < l ? o : void 0, (o =
                    new ExtraEffectBaseTypes_1.RequirementPayload)
                .SkillId = Number(s.BulletInitParams.SkillId ?? -1), i = i.GetSkill(o.SkillId), o.SkillGenre =
                i ? i.SkillInfo.SkillGenre : -1, o.BattleFlags = s.BulletInitParams.BattleContext
                ?.BattleFlags ?? [], l && (o.DamageType = l.Type, o.DamageSubTypes = l.SubType, o
                    .CalculateType = l.CalculateType, o.SmashType = l.SmashType, o.ElementType =
                    ExtraEffectSnapModifier_1.ModifyDamageElement.ApplyEffects(e, l.Id) ?? l.Element), o
                .BulletId = BigInt(s.BulletRowName), o.BulletTags = s.Tags ?? [], t.TriggerEvents(r, e, o))
        }
        PWo(t, e, i, l, o, s, r, a, n, h = !1) {
            var _ = this.a7o,
                u = _.AttackerActorComp,
                B = t.Entity.GetComponent(3),
                c = this.Bjo,
                C = ExpressionTreeController_1.ExpressionTreeController.GetEffectDamageId(c.DamageId, _.Attacker),
                v = ModelManager_1.ModelManager.DamageModel?.GetDamageConfigById(C),
                f = 0 < C ? v.CalculateType : -1;
            let m = void 0;
            m = h && !FNameUtil_1.FNameUtil.IsNothing(c.WeaknessBeHitEffect) ? c.WeaknessBeHitEffect : c
            .BeHitEffect;
            var E = ConfigManager_1.ConfigManager.BulletConfig.GetBulletHitData(_.Attacker, m),
                E = new BulletTypes_1.HitInformation(_.Attacker, t.Entity, E, Number(_.BulletRowName), UE
                    .KismetMathLibrary.D_TransformRotation(u.Owner?.IsA(UE.BaseCharacter.StaticClass()) ? u.Owner
                        .Mesh.D_K2_GetComponentToWorld() : u.ActorTransform, e.Base.AttackDirection.ToUeRotator()),
                    BulletUtil_1.BulletUtil.ShakeTest(_, t.Entity.GetComponent(1)), FNameUtil_1.FNameUtil
                    .GetDynamicFName(o) ?? FNameUtil_1.FNameUtil.NONE, i, _.SkillLevel, e, this.a7o.BulletRowName,
                    C, e.Logic.Data, _.BulletEntityId, f, !!_.Attacker.GetComponent(68)
                    ?.ShouldOptimize);
            if (GlobalData_1.GlobalData.BpEventManager.子弹命中前.Broadcast(this.a7o.BulletEntityId, t.Entity.Id),
                EventSystem_1.EventSystem.EmitWithTarget(_.Entity, EventDefine_1.EEventName.BulletHit, E, void 0),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BulletHit, E, void 0), this.Ojo.ActionHit(
                t), !this.wWo(B)) return !1;
            var o = B.Entity.Id,
                f = (c.ObjectsHitCurrent.set(o, _.LiveTimeCurHit), this.BWo(e.Base.IntervalAfterHit, _, o), t.Entity
                    .GetComponent(68)),
                o = (BulletCollisionUtil_1.BulletCollisionUtil.PlayHitEffect(_, B, E.HitPart.toString(), h, E
                        .HitPosition, E.HitEffectRotation, f), BulletCollisionUtil_1.BulletCollisionUtil
                    .PlayHitMesh(_, t.Entity, E.HitPart, E.HitPosition, E.HitEffectRotation), B.Entity.GetComponent(
                        68)
                    .OnHit(E, _.Entity, c.AllowedEnergy, l, r, a, n, s, h), e.Execution
                    .SendGameplayEventTagToAttacker),
                l = (o.TagName !== StringUtils_1.NONE_STRING && ((f = new UE.GameplayEventData)
                        .Target = B.Actor, f.Instigator = _.Actor, UE.AbilitySystemBlueprintLibrary
                        .SendGameplayEventToActor(_.AttackerActorComp.Owner, o, f)), e.Execution
                    .SendGameplayEventTagToVictim),
                d = (l.TagName !== StringUtils_1.NONE_STRING && t.Entity.GetComponent(19)
                    .SendGameplayEventToActor(l), u.Entity.CheckGetComponent(226)),
                r = E.ReBulletData.Execution;
            for (const p of r.SendGeIdToAttacker) d?.AddBuff(p, {
                InstigatorId: d.CreatureDataId,
                Level: _.SkillLevel,
                PreMessageId: _.ContextId,
                Reason: `子弹${_.BulletRowName}命中后对攻击者应用GE添加`,
                BulletMessageId: _.ContextId
            });
            var U = B.Entity.GetComponent(226);
            if (U?.Valid) {
                for (const P of r.SendGeIdToVictim) U.AddBuff(P, {
                    InstigatorId: d.CreatureDataId,
                    Level: _.SkillLevel,
                    Reason: `子弹${_.BulletRowName}命中后对受击者应用GE添加`,
                    PreMessageId: _.ContextId,
                    BulletMessageId: _.ContextId
                });
                this.UYm(U, d, u, C, v, _, 16)
            }
            if (c.AllowedEnergy && E.IsAddEnergy && (c.AllowedEnergy = !1), c.AllowedAddEnergyBuff) {
                for (const T of r.EnergyRecoverGeIds) d.AddBuff(T, {
                    InstigatorId: d.CreatureDataId,
                    Level: _.SkillLevel,
                    PreMessageId: _.ContextId,
                    Reason: `子弹${_.BulletRowName}命中后对攻击者应用能量恢复类GE`,
                    BulletMessageId: _.ContextId
                });
                c.AllowedAddEnergyBuff = !1
            }
            if (r.SendGeIdToRoleInGame) {
                var g = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.CheckGetComponent(226);
                if (g)
                    for (const M of r.SendGeIdToRoleInGame) g.AddBuff(M, {
                        InstigatorId: d.CreatureDataId,
                        Level: _.SkillLevel,
                        PreMessageId: _.ContextId,
                        Reason: `子弹${_.BulletRowName}命中后对场上角色应用GE添加`,
                        BulletMessageId: _.ContextId
                    })
            }
            return BulletUtil_1.BulletUtil.SummonBullet(this.a7o, 1, t.Entity, !1, i, c.LastFramePosition, !1), this
                .$ba(e.Logic.DestroyOnHitCharacter, _.BulletEntityId, "结算时"), !0
        }
        BWo(e, i, l) {
            if (e) {
                e = i.EntityHitCount;
                let t = !0;
                var o, s, r = e.get(l);
                for ([o, s] of e)
                    if (o !== l && r <= s) {
                        t = !1;
                        break
                    } t && (this.Bjo.AllowedEnergy = !0, this.Bjo.AllowedAddEnergyBuff = !0), BulletConstant_1
                    .BulletConstant.OpenCollisionLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 20,
                        "RoleHit", ["BulletId", i.BulletRowName], ["Stage", this.Bjo.StageInterval], [
                            "AllowedEnergy", this.Bjo.AllowedEnergy
                        ], ["EntityId", i.Entity.Id])
            }
        }
        wWo(t) {
            var e, i, l, o = this.a7o.AttackerActorComp;
            return !(!o?.Valid || !t?.Valid) && (i = o.Entity, l = t.Entity, e = (i = i.GetComponent(0))
                .IsRole() || i.IsVision(), i = i.GetSummonerPlayerId(), (l = l.GetComponent(0))
                .IsRole() || l.IsVision() ? t.IsAutonomousProxy : e ? o.IsAutonomousProxy : 0 < i ? i ===
                ModelManager_1.ModelManager.PlayerInfoModel.GetId() : t.IsAutonomousProxy)
        }
        dtd(t, e) {
            if (t && e) {
                t = t.GetComponent(218)
                    ?.GetInteractionMainActor();
                if (t) {
                    var i = t.ReferenceActors;
                    if (i) {
                        var l = i.Num();
                        for (let t = 0; t < l; t++) {
                            var o = i.GetKey(t);
                            if (i.Get(o) === e) return o
                        }
                    }
                }
            }
        }
        IWo(t) {
            if (!t.IsContinueHit && this.a7o) {
                t = ModelManager_1.ModelManager.BulletModel.GetBulletEntityById(t.BulletEntityId);
                if (t) {
                    this.bWo(t);
                    var e, i, l = this.a7o.BulletDataMain,
                        o = t.GetBulletInfo();
                    if (o.IsTensile) this.a7o.IsAutonomousProxy && (i = o.Attacker) && this.xWo(i) && !this.qWo(
                        i) && (RoleAudioController_1.RoleAudioController.PlayRoleAudio(i, 2004), e = i.GetComponent(
                                3), (0, RegisterComponent_1.isComponentInstance)(e, 3) && (UE
                                .AbilitySystemBlueprintLibrary.SendGameplayEventToActor(e.Actor, GameplayTagUtils_1
                                    .GameplayTagUtils.GetGameplayTagById(-63529668), void 0), BulletStaticFunction_1
                                .BulletStaticFunction.SpawnHitEffect(this.a7o, 10, "极限闪避"), this.$ba(l.Logic
                                    .DestroyOnHitCharacter, this.a7o.BulletEntityId, "闪避子弹"), this.a7o.Attacker) &&
                            (this.Qo0(i, this.a7o), e = [this.a7o.Attacker, i, this.a7o.BulletInitParams.SkillId,
                                BigInt(this.a7o.BulletRowName ?? -1)
                            ], SceneTeamController_1.SceneTeamController.EmitEvent(i, EventDefine_1.EEventName
                                .CharLimitDodge, ...e)), i.GetComponent(0)
                            .GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Monster && (l = this.a7o.Attacker
                                ?.GetComponent(188))
                            ?.Valid && l.AddTagWithReturnHandle([-2043183300], this.a7o.Duration),
                            BulletController_1.BulletController.DestroyBullet(t.Id, !1));
                    else {
                        if (o.IsShield) return o.IsAutonomousProxy && o.Attacker?.Valid && BulletHitCountUtil_1
                            .BulletHitCountUtil.CheckHitCountPerVictim(this.a7o, o.Attacker) ? void t
                            .GetComponent(13)
                            ?.ActionHitBullet(this.a7o) : void 0;
                        this.a7o.IsAutonomousProxy && (e = 0 < (this.a7o.BulletDataMain.Execution.ReboundBitMask & o
                                .BulletDataMain.Logic.ReboundChannel), i = BulletUtil_1.BulletUtil.CheckSupport(
                                o, this.a7o.AttackerCamp), l = this.a7o.BulletDataMain.Execution.HasCollision,
                            e || i || l) && (i ? t.GetComponent(13)
                            .ActionSupport(this.a7o.Entity) : e && 0 === o.AttackerCamp && BulletUtil_1
                            .BulletUtil.AttackedCampCondition(this.a7o, o.AttackerActorComp) ? (this.Ojo
                                .ActionRebound(o), BulletController_1.BulletController.DestroyBullet(this.a7o
                                    .BulletEntityId, !1), EventSystem_1.EventSystem.EmitWithTarget(o.Attacker,
                                    EventDefine_1.EEventName.BulletRebound, this.a7o.Attacker, this.a7o
                                    .BulletInitParams.SkillId)) : l && this.a7o.AttackerId === o.AttackerId &&
                            this.Ojo.ActionCollision(o))
                    }
                }
            }
        }
        bWo(t) {
            var e = t.GetBulletInfo(),
                i = e.BulletDataMain,
                l = this.a7o.BulletDataMain;
            !l.Base.ContinuesCollision || !l.TimeScale.ForceBulletTimeScaleInArea || i.TimeScale
                .TimeScaleWithAttacker || i.Base.ContinuesCollision || this.Bjo.BulletEntityMap.get(t) || (
                    BulletCollisionUtil_1.BulletCollisionUtil.EntityEnter(this.a7o, t), i = l.TimeScale
                    .TimeScaleOnHit, l = BulletUtil_1.BulletUtil.SetTimeScale(e, i.优先级, i.时间膨胀值, i.时间膨胀变化曲线, this
                        .a7o.Duration, 2), this.Bjo.BulletEntityMap.set(t, l))
        }
        qWo(t) {
            var e = t.GetComponent(1);
            return !BulletUtil_1.BulletUtil.AttackedCondition(this.a7o, e) || !BulletHitCountUtil_1
                .BulletHitCountUtil.HitCountCondition(this.a7o, t)
        }
        TWo(e) {
            var l = this.a7o,
                i = this.dtd(e.Entity, e.Actor);
            if (this.AWo(e, i)) {
                var o = l.BulletDataMain;
                if (e.EntityHandle?.Valid) {
                    var s = e.Entity,
                        r = BulletPool_1.BulletPool.CreateVector();
                    if (e.HitResult) r.Set(e.HitResult.ImpactPointX[0], e.HitResult.ImpactPointY[0], e.HitResult
                        .ImpactPointZ[0]);
                    else {
                        var a = e.Components,
                            n = a.length;
                        if (0 < n) {
                            let e = 0,
                                i = void 0;
                            for (let t = 0; t < n; t++) {
                                var h = BulletCollisionUtil_1.BulletCollisionUtil.CalcPartDistance(a[t], l);
                                (void 0 === i || h < e) && (e = h, i = t)
                            }
                            BulletCollisionUtil_1.BulletCollisionUtil.GetImpactPointSceneItem(a[i], l, r)
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 20, "命中场景物获取不到碰撞体", [
                            "bulletRowName", l.BulletRowName
                        ], ["SceneItemId", e.Entity.GetComponent(0)
                            .GetCreatureDataId()
                        ])
                    }
                    var _ = s.Id,
                        u = l.AttackerActorComp,
                        B = ConfigManager_1.ConfigManager.BulletConfig.GetBulletHitData(this.a7o.Attacker, l
                            .CollisionInfo.BeHitEffect),
                        c = (GlobalData_1.GlobalData.BpEventManager.子弹命中前.Broadcast(l.BulletEntityId, _), l
                            .BulletEntityId),
                        C = ExpressionTreeController_1.ExpressionTreeController.GetEffectDamageId(l.CollisionInfo
                            .DamageId, l.Attacker),
                        v = ModelManager_1.ModelManager.DamageModel?.GetDamageConfigById(C),
                        v = 0 < C ? v.CalculateType : -1,
                        B = new BulletTypes_1.HitInformation(l.Attacker, void 0, B, Number(l.BulletRowName), UE
                            .KismetMathLibrary.D_TransformRotation(u.Owner?.IsA(UE.BaseCharacter.StaticClass()) ? u
                                .Owner.Mesh.D_K2_GetComponentToWorld() : u.ActorTransform, o.Base.AttackDirection
                                .ToUeRotator()), !1, i ? FNameUtil_1.FNameUtil.GetDynamicFName(i) : void 0, r, 0, o,
                            this.a7o.BulletRowName, C, o.Logic.Data, c, v, !!l.Attacker.GetComponent(68)
                            ?.ShouldOptimize);
                    this.Ojo.ActionHitObstacles(e), EventSystem_1.EventSystem.EmitWithTarget(l.Entity, EventDefine_1
                        .EEventName.BulletHit, B, void 0), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.BulletHit, B, void 0), BulletLog_1.BulletLog.Debug(l.Attacker,
                        "HitSceneItem", ["BulletId", l.BulletRowName], ["EntityId", c], ["VitimEntityId", _]);
                    let t = IMatch_1.EBulletPenetrationType.Penetrable;
                    u = s.GetComponent(168);
                    u ? (BulletCollisionUtil_1.BulletCollisionUtil.EntityEnter(this.a7o, e.Entity), C = u
                            .OnSceneItemHit(B, e), v = (t = void 0 === (t = u.GetPenetrationType()) ? IMatch_1
                                .EBulletPenetrationType.Penetrable : t) === IMatch_1.EBulletPenetrationType
                            .Penetrable ? o.Logic.DestroyOnHitCharacter : o.Logic.DestroyOnHitObstacle, C ? (
                                BulletUtil_1.BulletUtil.SummonBullet(l, t === IMatch_1.EBulletPenetrationType
                                    .Penetrable ? 1 : 2, e.Entity, !1), v && BulletController_1.BulletController
                                .DestroyBullet(l.BulletEntityId, !1)) : BulletUtil_1.BulletUtil.SummonBullet(l, 2, e
                                .Entity, !1)) : (BulletUtil_1.BulletUtil.SummonBullet(l, 2, e.Entity, !1), o.Logic
                            .DestroyOnHitObstacle && (BulletStaticFunction_1.BulletStaticFunction.BulletHitEffect(
                                this.a7o, r.ToUeVector()), BulletController_1.BulletController.DestroyBullet(l
                                .BulletEntityId, !1))), BulletPool_1.BulletPool.RecycleVector(r), this.Bjo
                        .ObjectsHitCurrent.set(_, l.LiveTimeCurHit), i && this.Bjo.SceneItemPartsHitCurrent.add(i),
                        this.BWo(o.Base.IntervalAfterHit, l, _)
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Bullet", 20, "HitSceneItem victim entity invalid", [
                    "BulletId", l.BulletRowName
                ])
            }
        }
        Wr_(e) {
            if (e.EntityHandle?.Valid) {
                var l = this.a7o;
                if (this.UWo(e.Entity), this.AWo(e) && BulletHitCountUtil_1.BulletHitCountUtil.HitCountCondition(l,
                        e.Entity)) {
                    var i = e.Entity,
                        o = i.Id,
                        s = i.GetComponent(1),
                        r = l.AttackerActorComp,
                        a = l.BulletDataMain,
                        n = BulletPool_1.BulletPool.CreateVector(),
                        h = e.Components,
                        _ = h.length;
                    let t = void 0;
                    if (0 < _) {
                        let e = 0,
                            i = void 0;
                        for (let t = 0; t < _; t++) {
                            var u = BulletCollisionUtil_1.BulletCollisionUtil.CalcPartDistance(h[t], l);
                            (void 0 === i || u < e) && (e = u, i = t)
                        }
                        var B = h[i];
                        t = B.GetName(), BulletCollisionUtil_1.BulletCollisionUtil.GetImpactPointCharacter(B, l, n)
                    } else n.DeepCopy(s.ActorLocationProxy);
                    B = ExpressionTreeController_1.ExpressionTreeController.GetEffectDamageId(l.CollisionInfo
                            .DamageId, l.Attacker), s = ModelManager_1.ModelManager.DamageModel
                        ?.GetDamageConfigById(B), s = 0 < B ? s.CalculateType : -1, r = new BulletTypes_1
                        .HitInformation(l.Attacker, i, void 0, Number(l.BulletRowName), UE.KismetMathLibrary
                            .D_TransformRotation(r.Owner?.IsA(UE.BaseCharacter.StaticClass()) ? r.Owner.Mesh
                                .D_K2_GetComponentToWorld() : r.ActorTransform, a.Base.AttackDirection.ToUeRotator()
                                ), BulletUtil_1.BulletUtil.ShakeTest(l, i.GetComponent(1)), FNameUtil_1.FNameUtil
                            .GetDynamicFName(t) ?? FNameUtil_1.FNameUtil.NONE, n, l.SkillLevel, a, this.a7o
                            .BulletRowName, B, a.Logic.Data, l.BulletEntityId, s, !!l.Attacker.GetComponent(68)
                            ?.ShouldOptimize);
                    GlobalData_1.GlobalData.BpEventManager.子弹命中前.Broadcast(this.a7o.BulletEntityId, i.Id),
                        EventSystem_1.EventSystem.EmitWithTarget(l.Entity, EventDefine_1.EEventName.BulletHit, r,
                            void 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BulletHit, r, void 0),
                        this.Ojo.ActionHit(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 48, "HitVehicle",
                            ["BulletId", l.BulletRowName]), BulletPool_1.BulletPool.RecycleVector(n), this.Bjo
                        .ObjectsHitCurrent.set(o, l.LiveTimeCurHit), BulletCollisionUtil_1.BulletCollisionUtil
                        .PlayVehicleHitEffect(l, r.HitPosition, r.HitEffectRotation), i.GetComponent(309)
                        .OnHit(r, l), BulletUtil_1.BulletUtil.SummonBullet(this.a7o, 1, e.Entity, !1, n, l
                            .CollisionInfo.LastFramePosition, !1), this.$ba(a.Logic.DestroyOnHitCharacter, l
                            .BulletEntityId, "结算时")
                }
            }
        }
        LWo(t) {
            var e, i;
            t.IsContinueHit || (e = BulletPool_1.BulletPool.CreateVector(), t.HitResult ? e.Set(t.HitResult
                    .ImpactPointX[0], t.HitResult.ImpactPointY[0], t.HitResult.ImpactPointZ[0]) : e
                .FromUeVector(this.a7o.ActorComponent.ActorLocationProxy), BulletUtil_1.BulletUtil.SummonBullet(
                    this.a7o, 2, t.Entity, !1), this.Ojo.ActionHitObstacles(t), i = e.ToUeVector(),
                BulletStaticFunction_1.BulletStaticFunction.BulletHitEffect(this.a7o, i), t.Actor && UE
                .KuroStaticLibrary.IsImplementInterface(t.Actor.GetClass(), UE.BulletHitActorInterface
                    .StaticClass()) && cpp_1.FBulletHitActorInterface.Execute_OnBulletHit(t.Actor, this.a7o
                    .BulletEntityId, i), BulletPool_1.BulletPool.RecycleVector(e), this.a7o.BulletDataMain.Logic
                .DestroyOnHitObstacle && BulletController_1.BulletController.DestroyBullet(this.a7o
                    .BulletEntityId, !1))
        }
        AWo(t, e = void 0) {
            return !(!e || this.Bjo.SceneItemPartHitEntityId && t.Entity.Id !== this.Bjo.SceneItemPartHitEntityId ||
                this.Bjo.SceneItemPartsHitCurrent.has(e)) || !this.Bjo.ObjectsHitCurrent.has(t.Entity.Id)
        }
        static czd(t, e) {
            let i = 0;
            switch (t) {
                case 6:
                    i = e.Size();
                    break;
                case 7:
                    i = e.X;
                    break;
                case 8:
                case 9:
                    i = Math.sqrt(e.X * e.X + e.Z * e.Z)
            }
            return i
        }
        static CheckHitGround(t) {
            BulletCollisionSystem.hag.Start();
            var e = BulletPool_1.BulletPool.CreateVector(),
                i = t.Size.X,
                i = (e.Set(i, i, .5 * Math.abs(t.GetCollisionLocation()
                    .Z - t.CollisionInfo.LastFramePosition.Z) + i), (0, puerts_1.$ref)(void 0)),
                l = UE.NavigationSystemV1.D_K2_ProjectPointToNavigation(GlobalData_1.GlobalData.World, t
                    .CenterLocation.ToUeVector(), i, void 0, void 0, e.ToUeVector());
            return BulletPool_1.BulletPool.RecycleVector(e), BulletCollisionSystem.hag.Stop(), !!l && (e = (0,
                    puerts_1.$unref)(i), BulletConstant_1.BulletConstant.OpenCollisionLog && Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Bullet", 20, "CheckHitGround", ["Id", t.BulletRowName], [
                    "Project", e.ToString()
                ], ["ret", l], ["Location", t.CenterLocation]), t.CenterLocation.Z <= e.Z)
        }
    }(exports.BulletCollisionSystem = BulletCollisionSystem)
    .gW = Stats_1.Stat.Create("BulletCollisionTick"), BulletCollisionSystem.oWo = Stats_1.Stat.Create(
        "BulletCollisionRegionSearchEntity"), BulletCollisionSystem.fW = Stats_1.Stat.Create(
    "BulletCollisionAfterTick"), BulletCollisionSystem.aWo = Transform_1.Transform.Create(), BulletCollisionSystem.EWo =
    Stats_1.Stat.Create("BulletProcessHit"), BulletCollisionSystem.WeaknessAngleDebugEnabled = !1, BulletCollisionSystem
    .hag = Stats_1.Stat.Create("CheckHitGround");
//# sourceMappingURL=BulletCollisionSystem.js.map
