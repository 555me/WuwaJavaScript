"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletActionInitMove = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ActorUtils_1 = require("../../../Utils/ActorUtils"),
    ColorUtils_1 = require("../../../Utils/ColorUtils"),
    BulletConstant_1 = require("../../Bullet/BulletConstant"),
    BulletController_1 = require("../BulletController"),
    BulletLog_1 = require("../BulletStaticMethod/BulletLog"),
    BulletUtil_1 = require("../BulletUtil"),
    BulletMoveInfo_1 = require("../Model/BulletMoveInfo"),
    BulletPool_1 = require("../Model/BulletPool"),
    BulletTraceElementPool_1 = require("../Model/BulletTraceElementPool"),
    BulletActionBase_1 = require("./BulletActionBase"),
    DEFAULT_GRAVITY = -1e3,
    DEFAULT_UP_DISTANCE = 500,
    PROFILE_AIMED_TOWARD = "BulletMoveAimedToward",
    PROFILE_STICK_GROUND = "BulletMoveStickGround",
    PROFILE_STICK_WATER = "BulletMoveStickWater",
    MAX_CLAMPED_DIST = 15e3;
class BulletActionInitMove extends BulletActionBase_1.BulletActionBase {
        constructor() {
            super(...arguments), this.Pe = void 0, this.z5o = !1, this.Z5o = void 0, this.eVo = void 0, this.tVo = !
                1
        }
        get iVo() {
            return this.z5o || (this.z5o = !0, this.Z5o = this.oVo(this.rVo, this.Pe.Move.SkeletonComponentName)),
                this.Z5o
        }
        set rVo(t) {
            this.eVo !== t && (this.eVo = t, this.z5o = !1, this.Z5o = void 0)
        }
        get rVo() {
            return this.eVo || (this.eVo = this.BulletInfo.AttackerActorComp), this.eVo
        }
        Clear() {
            super.Clear(), this.Pe = void 0, this.z5o = !1, this.Z5o = void 0, this.eVo = void 0, this.tVo = !1
        }
        OnExecute() {
            var t = this.BulletInfo.BulletInitParams;
            const e = this.BulletInfo.BulletDataMain;
            var l = (this.Pe = e)
                .Move,
                o = e.Obstacle,
                i = this.BulletInfo.MoveInfo,
                _ = (i.BulletSpeedRatio = 1, this.BulletInfo.AttackerSkillComp),
                _ = (this.BulletInfo.Target?.Valid && _?.Valid && (1 === this.BulletInfo.BulletInitParams
                        .CreateSource || _.CurrentSkill) && _.SkillTargetSocket && (this.BulletInfo.SkillBoneName =
                        FNameUtil_1.FNameUtil.GetDynamicFName(_.SkillTargetSocket)), i.BulletSpeed = l.Speed, i
                    .ObstaclesOffset.FromUeVector(o.Center), BulletActionInitMove.nVo.Start(), this.sVo(), this
                    .aVo(), BulletActionInitMove.nVo.Stop(), BulletActionInitMove.hVo.Start(), e.Base),
                o = e.Aimed,
                _ = (!_.StickGround && o.AimedCtrlDir && (t.FromRemote ? i.BeginSpeedRotator.FromUeRotator(t
                            .InitialTransform.Rotator()) : this.lVo(i.BeginSpeedRotator), this.BulletInfo
                        .SetActorRotation(i.BeginSpeedRotator.ToUeRotator())), this.BulletInfo.AttackerMoveComp
                    ?.IsStandardGravity ?? !0);
            if (_ ? this.p3c() : this._Vo(), this.uVo(), _ ? this.v3c() : this.cVo(), this.mVo(), 0 < l.TrackParams
                .length) {
                const e = l.TrackParams[0];
                i.MinFollowHeight = e.Y, i.SpeedFollowTarget = e.X, 0 < e.Z && (i.FollowTargetBottom = !1)
            }
            BulletActionInitMove.hVo.Stop(), i.LastFramePosition.FromUeVector(this.BulletInfo.GetActorLocation()), i
                .FollowBoneBulletRotator.FromUeRotator(this.BulletInfo.GetActorRotation()), this.BulletInfo
                .ApplyCacheLocationAndRotation()
        }
        oVo(t, e) {
            if (e !== StringUtils_1.NONE_STRING) {
                var l = t.Owner?.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass()),
                    o = l ? l.Num() : 0;
                for (let t = 0; t < o; t++) {
                    var i = l.Get(t);
                    if (i?.IsValid() && i.GetName() === e) return i
                }
            }
            return t.SkeletalMesh
        }
        dVo(t) {
            var e, l, o = this.Pe.Move;
            0 === o.FollowType ? (l = this.BulletInfo, e = this.oVo(t?.Valid ? t : l.AttackerActorComp, o
                        .SkeletonComponentName), o.IsLockScale && l.Actor.RootComponent.SetAbsolute(!1, !1, !0), l
                    .ApplyCacheLocationAndRotation(), l.ActorComponent.SetAttachToComponent(e, o.BoneName, 1, 1, 1,
                        !0), l.InitPosition.FromUeVector(l.ActorComponent.ActorLocationProxy)) : 3 === o
                .FollowType && (e = this.BulletInfo, l = this.oVo(t?.Valid ? t : e.AttackerActorComp, o
                        .SkeletonComponentName), o.IsLockScale && e.Actor.RootComponent.SetAbsolute(!1, !1, !0), e
                    .ApplyCacheLocationAndRotation(), e.ActorComponent.SetAttachToComponent(l, o.BoneName, 0, 0, 0,
                        !0), e.Actor.D_K2_SetActorRelativeLocation(e.BornLocationOffset.ToUeVector(), !1, void 0, !
                        1), e.Actor.K2_SetActorRelativeRotation(Rotator_1.Rotator.ZeroRotator, !1, void 0, !0), e
                    .InitPosition.FromUeVector(e.ActorComponent.ActorLocationProxy))
        }
        sVo() {
            var t = this.BulletInfo;
            switch (this.Pe.Base.BornPositionStandard) {
                case 0:
                    this.CVo(t.AttackerActorComp);
                    break;
                case 1:
                    this.gVo(t.BaseTransformEntity?.Entity?.GetComponent(1), !1);
                    break;
                case 12:
                    this.gVo(t.BaseTransformEntity?.Entity?.GetComponent(1), !0);
                    break;
                case 7:
                case 8:
                case 5:
                case 10:
                case 9:
                case 4:
                    this.fVo(t.BaseTransformEntity);
                    break;
                case 11:
                    this.fVo(t.BaseTransformEntity, !0);
                    break;
                case 3:
                    this.vVo(t);
                    break;
                case 2:
                    this.MVo(MathUtils_1.MathUtils.DefaultTransformProxy);
                    break;
                case 6:
                    this.EVo()
            }
            BulletConstant_1.BulletConstant.OpenMoveLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("Bullet", 20,
                "BulletActionInitMove OnStartBaseLocation", ["Location", this.BulletInfo?.GetActorLocation()],
                ...BulletLog_1.BulletLog.ToPairs(this.BulletInfo))
        }
        CVo(t) {
            this.MVo(void 0), this.dVo(t)
        }
        gVo(t, e) {
            var l = BulletMoveInfo_1.BulletMoveInfo.TempTransform1;
            this.SVo(t, l, !1, e), this.MVo(l), t?.Owner?.IsA(UE.BaseCharacter.StaticClass()) && this.dVo(t)
        }
        fVo(t, e = !1) {
            var l = BulletMoveInfo_1.BulletMoveInfo.TempTransform1,
                t = t?.Entity?.GetComponent(1);
            t?.Owner?.IsA(UE.BaseCharacter.StaticClass()) ? (this.SVo(t, l, e), this.rVo = t, e ? this.j2a(l) : this
                .MVo(l), this.dVo(t)) : (this.SVo(t, l), this.MVo(l))
        }
        vVo(t) {
            var e, l, o, i;
            4 === this.Pe.Move.FollowType ? this.yVo(t) : (e = BulletMoveInfo_1.BulletMoveInfo.TempTransform1, o = t
                .BulletInitParams, i = this.Pe.Base, l = BulletPool_1.BulletPool.CreateVector(), e
                .FromUeTransform(o.InitialTransform), l.FromUeVector(e.GetLocation()), l.Equals(Vector_1.Vector
                    .ZeroVectorProxy) ? this.MVo(e) : (t.BulletInitParams.FromRemote || (o = i
                    .BornPositionRandom, i = BulletPool_1.BulletPool.CreateVector(!0), o.Equals(Vector_1
                        .Vector.ZeroVectorProxy) || (i.X = this.HY(o.X), i.Y = this.HY(o.Y), i.Z = this.HY(o
                        .Z)), t.BornLocationOffset.Equals(Vector_1.Vector.ZeroVectorProxy) || i
                    .AdditionEqual(t.BornLocationOffset), i.Equals(Vector_1.Vector.ZeroVectorProxy) || e
                    .TransformPosition(i, l), BulletPool_1.BulletPool.RecycleVector(i)), t.SetActorLocation(
                    l), t.InitPosition.FromUeVector(l)), BulletPool_1.BulletPool.RecycleVector(l))
        }
        yVo(t) {
            var e, l = ModelManager_1.ModelManager.BulletModel.GetBulletEntityById(t.ParentEntityId);
            l ? (l = l.GetBulletInfo(), t.ParentEffect = l.EffectInfo.Effect, (e = EffectSystem_1.EffectSystem
                .GetSureEffectActor(t.ParentEffect)) ? BulletUtil_1.BulletUtil.AttachParentEffectSkeleton(t,
                e, t.ParentEffect) && t.InitPosition.FromUeVector(t.ActorComponent.ActorLocationProxy) : (
                e = l.MoveInfo.LastFramePosition, t.SetActorLocation(e), t.InitPosition.FromUeVector(e),
                BulletController_1.BulletController.AddSimpleAction(t, 10))) : (Log_1.Log.CheckWarn() && Log_1
                .Log.Warn("Temp", 17, "子弹为跟随父子弹特效骨骼，但是找不到父子弹", ["EntityId", t.BulletEntityId], ["BulletRowName",
                    t.BulletRowName
                ], ["ParentEntityId", t.ParentEntityId]), this.MVo(void 0))
        }
        EVo() {
            var t = BulletUtil_1.BulletUtil.GetCurrentRole(this.BulletInfo),
                e = BulletMoveInfo_1.BulletMoveInfo.TempTransform1;
            e.FromUeTransform(t.ActorTransform), this.rVo = t, this.MVo(e), this.dVo(t)
        }
        j2a(t) {
            var e = this.BulletInfo,
                l = this.Pe.Base,
                o = BulletPool_1.BulletPool.CreateVector(),
                l = l.BornPositionRandom,
                l = (l.Equality(Vector_1.Vector.ZeroVectorProxy) ? o.FromUeVector(e.BornLocationOffset) : (e
                    .BulletInitParams.FromRemote ? o.FromUeVector(e.RandomPosOffset) : (o.X = this.HY(l.X), o
                        .Y = this.HY(l.Y), o.Z = this.HY(l.Z), e.RandomPosOffset.FromUeVector(o)), o
                    .AdditionEqual(e.BornLocationOffset)), BulletPool_1.BulletPool.CreateVector());
            t.TransformPosition(o, l), e.SetActorLocation(l), e.InitPosition.FromUeVector(l), BulletPool_1
                .BulletPool.RecycleVector(o), BulletPool_1.BulletPool.RecycleVector(l)
        }
        MVo(t) {
            var e = this.BulletInfo,
                l = e.MoveInfo,
                o = this.Pe.Base,
                i = this.Pe.Move,
                _ = o.BornPositionRandom,
                a = e.AttackerActorComp,
                r = BulletPool_1.BulletPool.CreateVector(),
                _ = (_.Equality(Vector_1.Vector.ZeroVectorProxy) ? r.FromUeVector(e.BornLocationOffset) : (e
                    .BulletInitParams.FromRemote ? r.FromUeVector(e.RandomPosOffset) : (r.X = this.HY(_.X), r
                        .Y = this.HY(_.Y), r.Z = this.HY(_.Z), e.RandomPosOffset.FromUeVector(r)), r
                    .AdditionEqual(e.BornLocationOffset)), BulletPool_1.BulletPool.CreateVector()),
                s = BulletPool_1.BulletPool.CreateVector();
            FNameUtil_1.FNameUtil.IsNothing(i.BoneName) || !this.iVo ? (0 === o.BornPositionStandard && (r.Z -= a
                        .ScaledHalfHeight), (t || ((o = BulletMoveInfo_1.BulletMoveInfo.TempTransform1)
                        .SetRotation(a.ActorQuatProxy), o.SetLocation(a.ActorLocationProxy), o.SetScale3D(a
                            .ActorScaleProxy), o))
                    .TransformPosition(r, _)) : (l.SocketTransform.FromUeTransform(this.iVo.D_GetSocketTransform(i
                        .BoneName, 0)), _.FromUeVector(l.SocketTransform.GetLocation()), a.ActorQuatProxy
                    .RotateVector(r, s), _.AdditionEqual(s)), e.SetActorLocation(_), e.InitPosition.FromUeVector(_),
                BulletPool_1.BulletPool.RecycleVector(r), BulletPool_1.BulletPool.RecycleVector(_), BulletPool_1
                .BulletPool.RecycleVector(s)
        }
        SVo(t, e, l = !1, o = !1) {
            var i = this.BulletInfo,
                _ = i.AttackerActorComp;
            t?.Valid ? (o ? e.FromUeTransform(t.ActorTransform) : (t = t.GetSocketTransform(i.SkillBoneName), e
                    .SetRotation(t.GetRotation()), e.SetLocation(t.GetLocation()), e.SetScale3D(Vector_1.Vector
                        .OneVectorProxy)), (t = BulletPool_1.BulletPool.CreateVector())
                .FromUeVector(e.GetLocation()), this.IVo(t), e.SetLocation(t), BulletPool_1.BulletPool
                .RecycleVector(t)) : (l && Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 20,
                    "出生位置需要完全基于目标, 但是目标不存在", ["子弹ID", i.BulletRowName]), e.Reset(), (t = BulletPool_1.BulletPool
                    .CreateVector())
                .FromUeVector(_.ActorLocation), this.IVo(t), e.SetLocation(t), BulletPool_1.BulletPool
                .RecycleVector(t)), l || o || e.SetRotation(_.ActorQuat)
        }
        IVo(t) {
            var e = this.BulletInfo,
                l = e.BulletDataMain.Base;
            this.tVo = !1;
            let o = l.BornDistLimit.Y;
            o <= 0 && (o = MAX_CLAMPED_DIST);
            var i, _ = e.AttackerActorComp.ActorLocationProxy,
                a = BulletPool_1.BulletPool.CreateVector(),
                r = (a.FromUeVector(t), Vector_1.Vector.Dist(a, _));
            r > o ? (this.tVo = !0, a.SubtractionEqual(_), a.Normalize(), a.MultiplyEqual(o), a.Addition(_, t)) : (
                i = l.BornDistLimit.X, e.Target?.Valid ? r < i && (this.tVo = !0, a.SubtractionEqual(_), a
                    .Normalize(), a.MultiplyEqual(i), a.Addition(_, t)) : 0 < (r = l.BornDistLimit.Z) && (this
                    .tVo = !0, a.FromUeVector(e.AttackerActorComp.ActorForward), a.MultiplyEqual(r), a.Addition(
                        _, t))), BulletPool_1.BulletPool.RecycleVector(a)
        }
        lVo(t) {
            var e = this.BulletInfo,
                l = this.BulletInfo.BulletDataMain.Aimed,
                o = Global_1.Global.CharacterCameraManager,
                i = BulletPool_1.BulletPool.CreateVector(),
                _ = BulletPool_1.BulletPool.CreateVector(),
                a = BulletPool_1.BulletPool.CreateVector(),
                r = BulletPool_1.BulletPool.CreateVector(),
                l = (i.FromUeVector(o.D_GetCameraLocation()), _.FromUeVector(o.GetActorForwardVector()), _
                    .MultiplyEqual(l.DistLimit), _.AdditionEqual(i), e.MoveInfo.AimedLineTraceElement || (e.MoveInfo
                        .AimedLineTraceElement = BulletTraceElementPool_1.BulletTraceElementPool
                        .GetTraceLineElement(ModelManager_1.ModelManager.BulletModel.ObjectTypeTakeAim, e
                            .AttackerId, e.CollisionInfo.IgnoreQueries)), e.MoveInfo.AimedLineTraceElement),
                s = (TraceElementCommon_1.TraceElementCommon.SetStartLocation(l, i), TraceElementCommon_1
                    .TraceElementCommon.SetEndLocation(l, _), TraceElementCommon_1.TraceElementCommon.LineTrace(l,
                        PROFILE_AIMED_TOWARD));
            let n = -1;
            if (s) {
                var u = l.HitResult,
                    h = u.GetHitCount(),
                    B = BulletPool_1.BulletPool.CreateVector(),
                    c = BulletPool_1.BulletPool.CreateVector(),
                    v = (c.FromUeVector(o.GetActorForwardVector()), u.ItemArray);
                for (let t = 0; t < h; t++) {
                    BulletConstant_1.BulletConstant.OpenMoveLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "Bullet", 20, "BulletAimedToward", ["ActorLabel", GlobalData_1.GlobalData
                            .IsPlayInEditor ? u.Actors.Get(t)
                            ?.ActorLabel : u.Actors.Get(t)
                            ?.GetName()
                        ]);
                    var m = UE.KuroCollisionLibrary.GetCollisionProfileName(u.Components.Get(t), v.Get(t));
                    if (!BulletConstant_1.BulletConstant.ProfileNameWater.op_Equality(m))
                        if (TraceElementCommon_1.TraceElementCommon.GetHitLocation(u, t, a), B.FromUeVector(a), B
                            .SubtractionEqual(e.GetActorLocation()), B.Normalize(), 0 < Vector_1.Vector.DotProduct(
                                c, B)) {
                            m = u.Actors?.Get(t);
                            if (m?.IsValid()) {
                                m = ActorUtils_1.ActorUtils.GetEntityByActor(m, !1)
                                    ?.Entity?.GetComponent(1);
                                if (!m || BulletUtil_1.BulletUtil.AttackedCondition(e, m)) {
                                    n = t;
                                    break
                                }
                            }
                        }
                }
                BulletPool_1.BulletPool.RecycleVector(B), BulletPool_1.BulletPool.RecycleVector(c)
            }
            BulletConstant_1.BulletConstant.OpenMoveLog && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1
                .GlobalData.World, (n < 0 ? _ : a)
                .ToUeVector(), 10, 10, ColorUtils_1.ColorUtils.LinearGreen, 10), r.FromUeVector(e
                .GetActorLocation());
            s = n < 0 ? _ : a, r.SubtractionEqual(s), r.MultiplyEqual(-1), l = UE.KismetMathLibrary
                .FindLookAtRotation(e.GetActorLocation()
                    .ToUeVectorOld(), s.ToUeVectorOld()), o = e.AttackerActorComp?.ActorForwardProxy;
            o && o.Normalize(MathCommon_1.MathCommon.KindaSmallNumber), r.Normalize(MathCommon_1.MathCommon
                    .KindaSmallNumber), t.FromUeRotator(l), BulletPool_1.BulletPool.RecycleVector(i), BulletPool_1
                .BulletPool.RecycleVector(_), BulletPool_1.BulletPool.RecycleVector(a), BulletPool_1.BulletPool
                .RecycleVector(r)
        }
        aVo() {
            var t, e, l, o, i, _ = this.Pe.Aimed,
                a = this.Pe.Move;
            _.AimedCtrlDir || 3 === a.FollowType || 5 === a.Trajectory || 4 === a.Trajectory || (t = (_ = this
                    .BulletInfo)
                .MoveInfo, e = this.Pe.Base, this.TVo(t.BeginSpeedRotator), l = BulletPool_1.BulletPool
                .CreateRotator(), a.InitVelocityRot.IsNearlyZero() || (l.FromUeRotator(t.BeginSpeedRotator),
                    MathUtils_1.MathUtils.ComposeRotator(a.InitVelocityRot, l, t.BeginSpeedRotator)), (o = _
                    .BulletInitParams.BeginRotatorOffset) && ((i = BulletPool_1.BulletPool.CreateRotator())
                    .FromUeRotator(o), l.FromUeRotator(t.BeginSpeedRotator), MathUtils_1.MathUtils
                    .ComposeRotator(i, l, t.BeginSpeedRotator), BulletPool_1.BulletPool.RecycleRotator(i)), e
                .StickGround && !e.IgnoreGradient ? BulletPool_1.BulletPool.RecycleRotator(l) : (e.Rotator
                    .IsNearlyZero() || (_.IsCollisionRelativeRotationModify = !0), a.InitVelocityDirRandom
                    .IsZero() || this.LVo(t.BeginSpeedRotator, a.InitVelocityDirRandom), BulletUtil_1.BulletUtil
                    .ClampBeginRotator(_), _.SetActorRotation(t.BeginSpeedRotator), BulletPool_1.BulletPool
                    .RecycleRotator(l), BulletConstant_1.BulletConstant.OpenMoveLog && Log_1.Log.CheckDebug() &&
                    Log_1.Log.Debug("Bullet", 20, "BulletActionInitMove OnStartSpeedRotator", ["Rot", _
                        .GetActorRotation()
                    ], ...BulletLog_1.BulletLog.ToPairs(_))))
        }
        LVo(t, e) {
            var l, o;
            0 < e.X ? (o = BulletPool_1.BulletPool.CreateVector(), this.BulletInfo.BulletInitParams.FromRemote ? o
                .FromUeVector(this.BulletInfo.RandomInitSpeedOffset) : (l = UE.KismetMathLibrary
                    .RandomUnitVectorInConeInDegrees(Vector_1.Vector.ForwardVector, e.X), o.FromUeVector(l),
                    this.BulletInfo.RandomInitSpeedOffset.FromUeVector(o)), t.Quaternion()
                .RotateVector(o, o), MathUtils_1.MathUtils.VectorToRotator(o, t), BulletPool_1.BulletPool
                .RecycleVector(o)) : (0 < e.Y || 0 < e.Z) && (l = BulletPool_1.BulletPool.CreateRotator(), this
                .BulletInfo?.BulletInitParams.FromRemote ? l.Set(this.BulletInfo.RandomInitSpeedOffset.Y, this
                    .BulletInfo.RandomInitSpeedOffset.Z, 0) : (o = this.HY(e.Y), e = this.HY(e.Z), l.Set(o, e,
                    0), this.BulletInfo.RandomInitSpeedOffset.Set(0, o, e)), (o = BulletPool_1.BulletPool
                    .CreateRotator())
                .FromUeRotator(t), MathUtils_1.MathUtils.ComposeRotator(l, o, t), BulletPool_1.BulletPool
                .RecycleRotator(l), BulletPool_1.BulletPool.RecycleRotator(o))
        }
        TVo(t) {
            let e = void 0;
            var l = this.BulletInfo,
                o = l.MoveInfo,
                i = this.Pe.Move,
                _ = i.InitVelocityDirParam;
            switch (i.InitVelocityDirStandard) {
                case 0:
                    if (FNameUtil_1.FNameUtil.IsEmpty(i.BoneName) || 0 === i.FollowType) return void t
                        .FromUeRotator(l.AttackerActorComp.ActorRotationProxy);
                    o.SocketTransform.GetRotation()
                        .Rotator(t);
                    var a = i.FollowSkeletonRotLimit,
                        r = l.GetActorRotation();
                    return 1 <= a.X && (t.Roll = r.Roll), 1 <= a.Y && (t.Pitch = r.Pitch), void(1 <= a.Z && (t.Yaw =
                        l.AttackerActorComp.ActorRotationProxy.Yaw));
                case 3:
                    r = l.TransformCreate.Rotator();
                    if (Rotator_1.Rotator.ZeroRotatorProxy.Equals2(r)) break;
                    return void t.FromUeRotator(r);
                case 2:
                    a = l.AttackerActorComp;
                    if (a) return e = a.GetSocketLocation(FNameUtil_1.FNameUtil.GetDynamicFName(_)), void t
                        .FromUeRotator(l.AttackerMoveComp?.IsStandardGravity ?? !0 ? BulletUtil_1.BulletUtil
                            .FindLookAtRotDoubleStandard(l.GetActorLocation(), e, i.InitVelocityKeepUp) :
                            BulletUtil_1.BulletUtil.FindLookAtRotDouble(l.GetActorLocation(), e, i
                                .InitVelocityKeepUp, l.AttackerMoveComp?.GravityUp.ToUeVector() ?? Vector_1
                                .Vector.UpVectorDouble));
                    break;
                case 1:
                    return (e = BulletUtil_1.BulletUtil.GetTargetLocation(l.TargetActorComp, StringUtils_1
                        .StringUtils.IsNothing(_) ? l.SkillBoneName : FNameUtil_1.FNameUtil.GetDynamicFName(
                            _), l)) ? void t.FromUeRotator(l.AttackerMoveComp?.IsStandardGravity ?? !0 ?
                        BulletUtil_1.BulletUtil.FindLookAtRotDoubleStandard(l.GetActorLocation(), e, i
                            .InitVelocityKeepUp) : BulletUtil_1.BulletUtil.FindLookAtRotDouble(l
                            .GetActorLocation(), e, i.InitVelocityKeepUp, l.AttackerMoveComp?.GravityUp
                            .ToUeVector() ?? Vector_1.Vector.UpVectorDouble)) : void t.FromUeRotator(l
                        .AttackerActorComp.ActorRotationProxy);
                case 4:
                    return void t.FromUeRotator(l.GetActorRotation());
                case 5:
                case 8:
                case 9:
                case 11:
                case 6:
                case 10:
                    r = l.GetBaseVelocityTarget();
                    return r?.Valid ? (e = r.GetSocketLocation(FNameUtil_1.FNameUtil.GetDynamicFName(_)), void t
                        .FromUeRotator(l.AttackerMoveComp?.IsStandardGravity ?? !0 ? BulletUtil_1.BulletUtil
                            .FindLookAtRotDoubleStandard(l.GetActorLocation(), e, i.InitVelocityKeepUp) :
                            BulletUtil_1.BulletUtil.FindLookAtRotDouble(l.GetActorLocation(), e, i
                                .InitVelocityKeepUp, l.AttackerMoveComp?.GravityUp.ToUeVector() ?? Vector_1
                                .Vector.UpVectorDouble))) : void t.FromUeRotator(l.AttackerActorComp
                        .ActorRotationProxy);
                case 12:
                    a = l.GetBaseVelocityTarget();
                    return a?.Valid ? void t.FromUeRotator(a.ActorRotationProxy) : void t.FromUeRotator(l
                        .AttackerActorComp.ActorRotationProxy);
                case 7:
                    r = BulletUtil_1.BulletUtil.GetCurrentRole(this.BulletInfo);
                    return r?.Valid ? (e = r.GetSocketLocation(FNameUtil_1.FNameUtil.GetDynamicFName(_)), void t
                        .FromUeRotator(l.AttackerMoveComp?.IsStandardGravity ?? !0 ? BulletUtil_1.BulletUtil
                            .FindLookAtRotDoubleStandard(l.GetActorLocation(), e, i.InitVelocityKeepUp) :
                            BulletUtil_1.BulletUtil.FindLookAtRotDouble(l.GetActorLocation(), e, i
                                .InitVelocityKeepUp, l.AttackerMoveComp?.GravityUp.ToUeVector() ?? Vector_1
                                .Vector.UpVectorDouble))) : void t.FromUeRotator(l.AttackerActorComp
                        .ActorRotationProxy);
                case 13:
                    if (l.TransformCreate) return void t.FromUeRotator(l.TransformCreate.Rotator());
                    break;
                case 14:
                    a = l.GetBaseVelocityTarget();
                    if (a?.Valid) return void t.FromUeRotator(a.ActorRotation)
            }
            t.FromUeRotator(Rotator_1.Rotator.ZeroRotatorProxy)
        }
        uVo() {
            var e = this.BulletInfo,
                l = e.MoveInfo,
                o = e.BulletDataMain.Move;
            if (3 === o.Trajectory) {
                var i = o.TrackParams,
                    _ = i.length,
                    a = i[0],
                    i = 1 < _ ? i[1] : void 0,
                    r = BulletPool_1.BulletPool.CreateVector();
                let t = 0;
                const s = e.AttackerMoveComp?.IsStandardGravity ?? !0;
                if (0 === o.TrackTarget || 10 === o.TrackTarget) {
                    var o = BulletUtil_1.BulletUtil.GetCurrentRole(e);
                    if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 20, "围绕中心旋转子弹获取不到当前玩家控制的角色",
                            ["Id", e.BulletRowName], ["Attacker", e.AttackerActorComp.Owner?.GetName()]),
                        BulletController_1.BulletController.DestroyBullet(e.BulletEntityId, !1),
                        void BulletPool_1.BulletPool.RecycleVector(r);
                    l.RoundCenter.FromUeVector(e.InitPosition), i ? BulletUtil_1.BulletUtil
                        .AroundBulletAxisAndBeginVector(a, i, l.RoundOnceAxis, r, o, s ? void 0 : e.AttackerMoveComp
                            .GravityUp) : (t = o.ActorRotation.Yaw, r.FromUeVector(Vector_1.Vector
                            .ForwardVectorProxy))
                } else e.Target?.Valid ? (o = e.TargetActorComp, this.DVo(o), i ? BulletUtil_1.BulletUtil
                    .AroundBulletAxisAndBeginVector(a, i, l.RoundOnceAxis, r, o, s ? void 0 : e.AttackerMoveComp
                        .GravityUp) : (t = o.ActorRotation.Yaw, r.FromUeVector(o.ActorForward))) : (l
                    .RoundCenter.FromUeVector(e.InitPosition), i ? BulletUtil_1.BulletUtil
                    .AroundBulletAxisAndBeginVector(a, i, l.RoundOnceAxis, r, void 0, s ? void 0 : e
                        .AttackerMoveComp.GravityUp) : r.FromUeVector(Vector_1.Vector.ForwardVectorProxy));
                o = BulletPool_1.BulletPool.CreateVector();
                if (1 < _) r.RotateAngleAxis(a.Y, l.RoundOnceAxis, o), o.MultiplyEqual(a.X), o.AdditionEqual(l
                    .RoundCenter), e.SetActorLocation(o);
                else {
                    const s = e.AttackerMoveComp?.IsStandardGravity ?? !0;
                    s ? (r.RotateAngleAxis(a.Y, Vector_1.Vector.UpVectorProxy, o), i = a.Z * MathCommon_1.MathCommon
                        .DegToRad, o.Z = -Math.sin((t + a.Y) * MathCommon_1.MathCommon.DegToRad) * Math.tan(i),
                        o.Normalize(), o.MultiplyEqual(a.X), o.AdditionEqual(l.RoundCenter), e.SetActorLocation(
                            o), l.RoundOnceAxis.Set(0, Math.sin(i), Math.cos(i))) : (_ = e.AttackerMoveComp
                        .GravityUp, r.RotateAngleAxis(a.Y, _, o), o.Normalize(), o.MultiplyEqual(a.X), o
                        .AdditionEqual(l.RoundCenter), e.SetActorLocation(o), i = BulletPool_1.BulletPool
                        .CreateVector(), Vector_1.Vector.CrossProduct(_, Vector_1.Vector.ForwardVectorProxy, i),
                        Vector_1.Vector.Lerp(_, i, MathUtils_1.MathUtils.Clamp(a.Z, 0, 90) / 90, l
                            .RoundOnceAxis), BulletPool_1.BulletPool.RecycleVector(i))
                }
                l.AroundAngle = a.Y, BulletPool_1.BulletPool.RecycleVector(r), BulletPool_1.BulletPool
                    .RecycleVector(o)
            }
        }
        DVo(t) {
            var e = this.BulletInfo,
                l = e.MoveInfo;
            e.ClearCacheLocationAndRotation(), e.ActorComponent.SetActorTransform(t.ActorTransform), l.RoundCenter
                .FromUeVector(t.ActorTransform.TransformPosition(e.BornLocationOffset.ToUeVector())), l
                .RoundCenterLastLocation.FromUeVector(t.ActorLocation)
        }
        cVo() {
            var _ = this.Pe.Move,
                a = _.Trajectory,
                r = 4 === a;
            if (r || 5 === a) {
                a = _.TrackParams;
                if (a && !(a.length < 2)) {
                    var s = this.BulletInfo,
                        n = s.MoveInfo;
                    let e = 0,
                        l = !1,
                        t = 0,
                        o = void 0,
                        i = 0;
                    r ? (u = a[2], o = a[3], i = a[0].X, u && (e = u.X, l = 0 < u.Z, t = u.Y)) : (u = a[1], o = a[
                        2], u && (e = u.Y), i = o ? o.Y : a[0].X), n.GravityMoveRotator.Reset();
                    var u = s.AttackerActorComp,
                        h = s.Target?.Valid ? s.TargetActorComp : void 0,
                        B = BulletPool_1.BulletPool.CreateVector(),
                        c = FNameUtil_1.FNameUtil.GetDynamicFName(_.TrackTargetBlackboardKey),
                        c = BulletUtil_1.BulletUtil.GetTargetLocation(h, FNameUtil_1.FNameUtil.IsNothing(c) ? s
                            .SkillBoneName : c, s),
                        v = s.AttackerMoveComp?.GravityUp ?? Vector_1.Vector.UpVectorProxy;
                    if (c) {
                        if (h?.Valid && (0, RegisterComponent_1.isComponentInstance)(h, 3)) {
                            B.FromUeVector(c);
                            let t = 0;
                            0 !== e && (t = h.Actor.CapsuleComponent.CapsuleHalfHeight * e), l && (m = h.Entity
                                ?.GetComponent(192)) && (t -= m.GetHeightAboveGround());
                            var m = s.Target?.GetComponent(50),
                                M = BulletPool_1.BulletPool.CreateVector();
                            M.FromUeVector(m?.GravityUp ?? Vector_1.Vector.UpVectorProxy), M.MultiplyEqual(t), B
                                .AdditionEqual(M), BulletPool_1.BulletPool.RecycleVector(M)
                        } else B.FromUeVector(c);
                        var P = BulletPool_1.BulletPool.CreateVector();
                        switch (_.DestOffsetForward) {
                            case 0:
                                P.FromUeVector(s.AttackerActorComp.ActorForwardProxy);
                                break;
                            case 2:
                                var U = BulletPool_1.BulletPool.CreateVector();
                                B.Subtraction(s.AttackerActorComp.ActorLocationProxy, U), U.Normalize(), Vector_1
                                    .Vector.VectorPlaneProject(U, v, P), BulletPool_1.BulletPool.RecycleVector(U), P
                                    .Normalize();
                                break;
                            case 1:
                                P.FromUeVector(h.ActorForwardProxy)
                        }
                        var m = BulletPool_1.BulletPool.CreateVector(!0),
                            M = _.DestOffset.X,
                            c = _.DestOffset.Y,
                            C = _.DestOffset.Z;
                        0 !== c && (f = BulletPool_1.BulletPool.CreateVector(), Vector_1.Vector.CrossProduct(v, P,
                                    f), f.MultiplyEqual(c), m.AdditionEqual(f), BulletPool_1.BulletPool
                                .RecycleVector(f)), 0 !== M && (P.MultiplyEqual(M), m.AdditionEqual(P)), 0 !== C &&
                            ((c = BulletPool_1.BulletPool.CreateVector())
                                .FromUeVector(v), c.MultiplyEqual(C), m.AdditionEqual(c), BulletPool_1.BulletPool
                                .RecycleVector(c)), B.AdditionEqual(m), BulletPool_1.BulletPool.RecycleVector(m),
                            BulletPool_1.BulletPool.RecycleVector(P)
                    } else B.FromUeVector(u.ActorForwardProxy), B.MultiplyEqual(i), B.AdditionEqual(u
                        .ActorLocationProxy);
                    var f = BulletPool_1.BulletPool.CreateVector(),
                        M = (B.Subtraction(s.GetActorLocation(), f), f.Normalize(), n.GravityMoveRotator),
                        C = (Vector_1.Vector.VectorPlaneProject(f, v, s.MoveInfo.GravityMoveForward), MathUtils_1
                            .MathUtils.LookRotationUpFirst(s.MoveInfo.GravityMoveForward, v, M), BulletPool_1
                            .BulletPool.RecycleVector(f), a[0]);
                    r ? (m = 0 < (c = a[1])
                            .Z ? c.Z : 1, n.Gravity = 0 !== C.Z ? C.Z : DEFAULT_GRAVITY, u = BulletPool_1.BulletPool
                            .CreateVector(), B.Subtraction(s.GetActorLocation(), u), f = Vector_1.Vector.DotProduct(
                                u, s.MoveInfo.GravityMoveForward), f += t, f = Math.max(f, C.X), f = Math.min(f, C
                                .Y), n.BulletSpeed2D = f / m, BulletPool_1.BulletPool.RecycleVector(u), r = Vector_1
                            .Vector.DotProduct(u, v), r = Math.max(r, c.X), r = Math.min(r, c.Y), n.BulletSpeedZ =
                            r / m - .5 * n.Gravity * m, n.BulletSpeed = Math.sqrt(Math.pow(n.BulletSpeed2D, 2) +
                                Math.pow(n.BulletSpeedZ, 2))) : (f = a[1].X, n.Gravity = 0 !== C.Z ? C.Z :
                            DEFAULT_GRAVITY, u = BulletPool_1.BulletPool.CreateVector(), B.Subtraction(s
                                .GetActorLocation(), u), c = Vector_1.Vector.DotProduct(u, s.MoveInfo
                                .GravityMoveForward), r = Vector_1.Vector.DotProduct(u, v), BulletPool_1.BulletPool
                            .RecycleVector(u), n.BulletSpeed2D = Math.sqrt(Math.abs(c * c * n.Gravity / (2 * r - 2 *
                                Math.tan(f * MathCommon_1.MathCommon.DegToRad) * c))), n.BulletSpeedZ = Math.tan(f *
                                MathCommon_1.MathCommon.DegToRad) * n.BulletSpeed2D, n.BulletSpeed = Math.sqrt(Math
                                .pow(n.BulletSpeed2D, 2) + Math.pow(n.BulletSpeedZ, 2)), n.BulletSpeed = Math.max(C
                                .X, n.BulletSpeed), n.BulletSpeed = Math.min(C.Y, n.BulletSpeed), n.BulletSpeedZ =
                            Math.sin(f * MathCommon_1.MathCommon.DegToRad) * n.BulletSpeed, n.BulletSpeed2D = Math
                            .cos(f * MathCommon_1.MathCommon.DegToRad) * n.BulletSpeed), _.InitVelocityRot
                        .IsNearlyZero() || ((m = BulletPool_1.BulletPool.CreateRotator())
                            .FromUeRotator(M), MathUtils_1.MathUtils.ComposeRotator(_.InitVelocityRot, m, M),
                            BulletPool_1.BulletPool.RecycleRotator(m)), !o || 1 !== o.X && 2 !== o.X || (s
                            .SetActorRotation(M), n.ActorRotateParabola = 2 === o.X), BulletPool_1.BulletPool
                        .RecycleVector(B)
                }
            }
        }
        v3c() {
            var a = this.Pe.Move,
                r = a.Trajectory,
                s = 4 === r;
            if (s || 5 === r) {
                r = a.TrackParams;
                if (r && !(r.length < 2)) {
                    var n = this.BulletInfo,
                        u = n.MoveInfo;
                    let t = 0,
                        e = !1,
                        l = 0,
                        o = void 0,
                        i = 0;
                    s ? (h = r[2], o = r[3], i = r[0].X, h && (t = h.X, e = 0 < h.Z, l = h.Y)) : (h = r[1], o = r[
                        2], (i = o ? o.Y : i) <= 0 && (i = r[0].X), h && (t = h.Y)), u.GravityMoveRotator
                    .Reset();
                    var h = n.AttackerActorComp,
                        B = n.Target?.Valid ? n.TargetActorComp : void 0,
                        c = BulletPool_1.BulletPool.CreateVector(),
                        v = FNameUtil_1.FNameUtil.GetDynamicFName(a.TrackTargetBlackboardKey),
                        v = BulletUtil_1.BulletUtil.GetTargetLocation(B, FNameUtil_1.FNameUtil.IsNothing(v) ? n
                            .SkillBoneName : v, n);
                    if (v) {
                        B?.Valid && (0, RegisterComponent_1.isComponentInstance)(B, 3) ? (c.FromUeVector(v), 0 !==
                            t && (c.Z += B.Actor.CapsuleComponent.CapsuleHalfHeight * t), e && (m = B.Entity
                                ?.GetComponent(192)) && (c.Z -= m.GetHeightAboveGround())) : c.FromUeVector(v);
                        var m = BulletPool_1.BulletPool.CreateVector(!0);
                        const C = BulletPool_1.BulletPool.CreateVector();
                        switch (a.DestOffsetForward) {
                            case 0:
                                C.FromUeVector(n.AttackerActorComp.ActorForwardProxy);
                                break;
                            case 2:
                                c.Subtraction(n.AttackerActorComp.ActorLocationProxy, C), C.Z = 0, C.Normalize();
                                break;
                            case 1:
                                C.FromUeVector(B.ActorForwardProxy)
                        }
                        var v = a.DestOffset.X,
                            M = a.DestOffset.Y,
                            P = a.DestOffset.Z;
                        0 !== M && (U = BulletPool_1.BulletPool.CreateVector(), Vector_1.Vector.CrossProduct(
                                    Vector_1.Vector.UpVectorProxy, C, U), U.MultiplyEqual(M), m.AdditionEqual(U),
                                BulletPool_1.BulletPool.RecycleVector(U)), 0 !== v && (C.MultiplyEqual(v), m
                                .AdditionEqual(C)), 0 !== P && ((M = BulletPool_1.BulletPool.CreateVector())
                                .FromUeVector(Vector_1.Vector.UpVectorProxy), M.MultiplyEqual(P), m.AdditionEqual(
                                M), BulletPool_1.BulletPool.RecycleVector(M)), c.AdditionEqual(m), BulletPool_1
                            .BulletPool.RecycleVector(m), BulletPool_1.BulletPool.RecycleVector(C)
                    } else c.FromUeVector(h.ActorForwardProxy), c.MultiplyEqual(i), c.AdditionEqual(h
                        .ActorLocationProxy);
                    let _ = 0;
                    var U = r[0],
                        M = (s ? (P = 0 < (v = r[1])
                                .Z ? v.Z : 1, u.Gravity = 0 !== U.Z ? U.Z : DEFAULT_GRAVITY, M = Vector_1.Vector
                                .Dist2D(c, n.GetActorLocation()), M += l, M = Math.max(M, U.X), M = Math.min(M, U
                                .Y), u.BulletSpeed2D = M / P, m = c.Z - n.GetActorLocation()
                                .Z, m = Math.max(m, v.X), m = Math.min(m, v.Y), u.BulletSpeedZ = m / P - .5 * u
                                .Gravity * P, u.BulletSpeed = Math.sqrt(Math.pow(u.BulletSpeed2D, 2) + Math.pow(u
                                    .BulletSpeedZ, 2)), _ = Math.atan(u.BulletSpeedZ / u.BulletSpeed2D) *
                                MathCommon_1.MathCommon.RadToDeg) : (_ = r[1].X, u.Gravity = 0 !== U.Z ? U.Z :
                                DEFAULT_GRAVITY, h = Vector_1.Vector.Dist2D(c, n.GetActorLocation()), s = c.Z - n
                                .GetActorLocation()
                                .Z, u.BulletSpeed2D = Math.sqrt(Math.abs(h * h * u.Gravity / (2 * s - 2 * Math.tan(
                                    _ * MathCommon_1.MathCommon.DegToRad) * h))), u.BulletSpeedZ = Math.tan(_ *
                                    MathCommon_1.MathCommon.DegToRad) * u.BulletSpeed2D, u.BulletSpeed = Math.sqrt(
                                    Math.pow(u.BulletSpeed2D, 2) + Math.pow(u.BulletSpeedZ, 2)), u.BulletSpeed =
                                Math.max(U.X, u.BulletSpeed), u.BulletSpeed = Math.min(U.Y, u.BulletSpeed), u
                                .BulletSpeedZ = Math.sin(_ * MathCommon_1.MathCommon.DegToRad) * u.BulletSpeed, u
                                .BulletSpeed2D = Math.cos(_ * MathCommon_1.MathCommon.DegToRad) * u.BulletSpeed), u
                            .GravityMoveRotator);
                    const C = BulletPool_1.BulletPool.CreateVector();
                    c.Subtraction(n.GetActorLocation(), C), C.Normalize(), MathUtils_1.MathUtils
                        .LookRotationUpFirst(C, Vector_1.Vector.UpVectorProxy, M), BulletPool_1.BulletPool
                        .RecycleVector(C), M.Pitch = _, a.InitVelocityRot.IsNearlyZero() || ((v = BulletPool_1
                                .BulletPool.CreateRotator())
                            .FromUeRotator(M), MathUtils_1.MathUtils.ComposeRotator(a.InitVelocityRot, v, M),
                            BulletPool_1.BulletPool.RecycleRotator(v)), !o || 1 !== o.X && 2 !== o.X || (n
                            .SetActorRotation(M), u.ActorRotateParabola = 2 === o.X), BulletPool_1.BulletPool
                        .RecycleVector(c)
                }
            }
        }
        mVo() {
            var t = this.BulletInfo,
                e = t.MoveInfo,
                l = t.AttackerMoveComp,
                o = this.Pe.Move,
                i = o.FollowType;
            (0 === i || 3 === i) && (t.ActorComponent.NeedDetach = !0, BulletConstant_1.BulletConstant
            .OpenMoveLog) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Bullet", 20,
                    "BulletActionInitMove OnStartMovingPlatform", ["Bullet", this.BulletInfo.BulletRowName], [
                        "followType", i.toString()
                    ], ["NeedDetach", this.BulletInfo.ActorComponent.NeedDetach]), l?.HasBaseMovement && !this.Pe
                .Base.NotFollowMovePlatform && (0 === o.Speed ? t.ActorComponent.NeedDetach || (t
                    .ApplyCacheLocationAndRotation(), (i = t.AttackerActorComp?.Owner)
                    ?.IsA(UE.BaseCharacter.StaticClass()) && (t.ActorComponent.SetAttachToComponent(i
                            .BasedMovement.MovementBase, FNameUtil_1.FNameUtil.NONE, 1, 1, 1, !1), t
                        .ActorComponent.NeedDetach || (t.ActorComponent.NeedDetachForBaseMovement = !0), t
                        .ActorComponent.NeedDetach = !0, BulletConstant_1.BulletConstant.OpenMoveLog) && Log_1
                    .Log.CheckInfo() && Log_1.Log.Info("Bullet", 20,
                        "BulletActionInitMove OnStartMovingPlatform", ["Bullet", this.BulletInfo.BulletRowName],
                        ["BaseMovement", i.BasedMovement.MovementBase?.GetName()], ["NeedDetach", this
                            .BulletInfo.ActorComponent.NeedDetach
                        ])) : (e.IsOnBaseMovement = !0, (o = l.DeltaBaseMovementSpeed) && e
                    .LastBaseMovementSpeed.FromUeVector(o)))
        }
        _Vo() {
            var o = this.BulletInfo,
                i = this.Pe.Base;
            if (i.StickGround) {
                var _ = BulletPool_1.BulletPool.CreateVector(),
                    e = BulletPool_1.BulletPool.CreateVector(),
                    a = (BulletMoveInfo_1.BulletMoveInfo.StickGroundLineTrace || (BulletMoveInfo_1.BulletMoveInfo
                            .StickGroundLineTrace = BulletTraceElementPool_1.BulletTraceElementPool
                            .NewTraceElementByTraceChannel(UE.TraceLineElement.StaticClass(), QueryTypeDefine_1
                                .KuroTraceTypeQuery.IkGround)), Info_1.Info.IsBuildDevelopmentOrDebug && (a = (r =
                                ModelManager_1.ModelManager.BulletModel.ShowBulletTrace(this.BulletInfo.Attacker.Id)
                                ) ? 2 : 0, BulletMoveInfo_1.BulletMoveInfo.StickGroundLineTrace.SetDrawDebugTrace(
                            a), r) && (TraceElementCommon_1.TraceElementCommon.SetTraceColor(BulletMoveInfo_1
                                .BulletMoveInfo.StickGroundLineTrace, ColorUtils_1.ColorUtils.LinearGreen),
                            TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(BulletMoveInfo_1.BulletMoveInfo
                                .StickGroundLineTrace, ColorUtils_1.ColorUtils.LinearRed)), BulletMoveInfo_1
                        .BulletMoveInfo.StickGroundLineTrace),
                    r = o.BaseTransformEntity?.Entity?.GetComponent(3),
                    s = (e.FromUeVector(o.GetActorLocation()), r?.Valid && !this.tVo && (0, RegisterComponent_1
                        .isComponentInstance)(r, 3)),
                    n = BulletPool_1.BulletPool.CreateVector(),
                    u = o.AttackerMoveComp?.GravityUp ?? Vector_1.Vector.UpVectorProxy,
                    h = BulletPool_1.BulletPool.CreateVector(),
                    s = (s ? n.FromUeVector(r.GetSocketLocation(o.SkillBoneName)) : (u.Multiply(DEFAULT_UP_DISTANCE,
                        h), e.AdditionEqual(h), n.FromUeVector(o.GetActorLocation())), e.X),
                    B = e.Y,
                    c = e.Z,
                    v = (a.SetStartLocation(s, B, c), u.Multiply(i.StickTraceLen + DEFAULT_UP_DISTANCE, h), e
                        .SubtractionEqual(h), e.X),
                    m = e.Y,
                    M = e.Z,
                    e = (BulletPool_1.BulletPool.RecycleVector(e), a.SetEndLocation(v, m, M), TraceElementCommon_1
                        .TraceElementCommon.LineTrace(a, PROFILE_STICK_GROUND));
                const d = a.HitResult;
                let t = !1,
                    l = Number.MAX_VALUE;
                var P = BulletPool_1.BulletPool.CreateVector();
                if (e) {
                    var U = d.GetHitCount();
                    if (0 < U) {
                        TraceElementCommon_1.TraceElementCommon.GetHitLocation(d, 0, P), l = Vector_1.Vector
                            .DistSquared(P, n);
                        let e = 0;
                        t = !0;
                        for (let t = 1; t < U; t++) {
                            TraceElementCommon_1.TraceElementCommon.GetHitLocation(d, t, P);
                            var C = Vector_1.Vector.DistSquared(P, n);
                            l > C && (l = C, e = t)
                        }
                        TraceElementCommon_1.TraceElementCommon.GetHitLocation(d, e, _), o.SetActorLocation(_), i
                            .IgnoreGradient || TraceElementCommon_1.TraceElementCommon.GetImpactNormal(d, e, _)
                    }
                }
                if (i.StickWater) {
                    BulletMoveInfo_1.BulletMoveInfo.StickWaterLineTrace || (BulletMoveInfo_1.BulletMoveInfo
                        .StickWaterLineTrace = BulletTraceElementPool_1.BulletTraceElementPool
                        .NewTraceElementByTraceChannel(UE.TraceLineElement.StaticClass(), QueryTypeDefine_1
                            .KuroTraceTypeQuery.Water));
                    a = BulletMoveInfo_1.BulletMoveInfo.StickWaterLineTrace, e = (a.SetStartLocation(s, B, c), a
                        .SetEndLocation(v, m, M), TraceElementCommon_1.TraceElementCommon.LineTrace(a,
                            PROFILE_STICK_WATER));
                    if (e) {
                        const d = a.HitResult;
                        var f = d.GetHitCount();
                        if (0 < f) {
                            let e = -1;
                            t = !0;
                            for (let t = 0; t < f; t++) {
                                TraceElementCommon_1.TraceElementCommon.GetHitLocation(d, t, P);
                                var E = Vector_1.Vector.DistSquared(P, n);
                                l > E && (l = E, e = t)
                            } - 1 < e && (TraceElementCommon_1.TraceElementCommon.GetHitLocation(d, e, _), o
                                .SetActorLocation(_), i.IgnoreGradient || TraceElementCommon_1
                                .TraceElementCommon.GetImpactNormal(d, e, _))
                        }
                    }
                }
                BulletPool_1.BulletPool.RecycleVector(n), BulletPool_1.BulletPool.RecycleVector(P), t ? i
                    .IgnoreGradient && _.FromUeVector(u) : (h.FromUeVector(u), (r?.Valid ? (h.MultiplyEqual(r
                            .ScaledHalfHeight), r.ActorLocationProxy) : (h.MultiplyEqual(o.Size.Z), o
                            .GetActorLocation()))
                        .Subtraction(h, _), o.SetActorLocation(_), _.FromUeVector(u)), i.IgnoreGradient || (s =
                        BulletPool_1.BulletPool.CreateRotator(), MathUtils_1.MathUtils.LookRotationUpFirst(Vector_1
                            .Vector.ForwardVectorProxy, _, s), o.SetActorRotation(s), 0 !== o.AttackerActorComp
                        .ActorRotationProxy.Yaw && (s.Set(0, o.AttackerActorComp.ActorRotationProxy.Yaw, 0), o
                            .AddBulletLocalRotator(s.ToUeRotator())), BulletPool_1.BulletPool.RecycleRotator(s)),
                    BulletPool_1.BulletPool.RecycleVector(h), BulletPool_1.BulletPool.RecycleVector(_)
            }
        }
        p3c() {
            var i = this.BulletInfo,
                _ = this.Pe.Base;
            if (_.StickGround) {
                var a = BulletPool_1.BulletPool.CreateVector(),
                    e = BulletPool_1.BulletPool.CreateVector(),
                    r = (BulletMoveInfo_1.BulletMoveInfo.StickGroundLineTrace || (BulletMoveInfo_1.BulletMoveInfo
                            .StickGroundLineTrace = BulletTraceElementPool_1.BulletTraceElementPool
                            .NewTraceElementByTraceChannel(UE.TraceLineElement.StaticClass(), QueryTypeDefine_1
                                .KuroTraceTypeQuery.IkGround)), Info_1.Info.IsBuildDevelopmentOrDebug && (r = (s =
                                ModelManager_1.ModelManager.BulletModel.ShowBulletTrace(this.BulletInfo.Attacker.Id)
                                ) ? 2 : 0, BulletMoveInfo_1.BulletMoveInfo.StickGroundLineTrace.SetDrawDebugTrace(
                            r), s) && (TraceElementCommon_1.TraceElementCommon.SetTraceColor(BulletMoveInfo_1
                                .BulletMoveInfo.StickGroundLineTrace, ColorUtils_1.ColorUtils.LinearGreen),
                            TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(BulletMoveInfo_1.BulletMoveInfo
                                .StickGroundLineTrace, ColorUtils_1.ColorUtils.LinearRed)), BulletMoveInfo_1
                        .BulletMoveInfo.StickGroundLineTrace),
                    s = i.BaseTransformEntity?.Entity?.GetComponent(3),
                    n = (e.FromUeVector(i.GetActorLocation()), s?.Valid && !this.tVo && (0, RegisterComponent_1
                        .isComponentInstance)(s, 3));
                let l = 0;
                l = (n ? s.GetSocketLocation(i.SkillBoneName) : (e.Z += DEFAULT_UP_DISTANCE, i.GetActorLocation()))
                    .Z;
                var n = e.X,
                    u = e.Y,
                    h = e.Z,
                    B = (r.SetStartLocation(n, u, h), e.Z -= _.StickTraceLen + DEFAULT_UP_DISTANCE, e.X),
                    c = e.Y,
                    v = e.Z,
                    m = (r.SetEndLocation(B, c, v), TraceElementCommon_1.TraceElementCommon.LineTrace(r,
                        PROFILE_STICK_GROUND));
                const f = r.HitResult;
                let t = !1,
                    o = Number.MAX_VALUE;
                if (m) {
                    var M = f.GetHitCount();
                    if (0 < M) {
                        o = Math.abs(f.LocationZ_Array.Get(0) - l);
                        let e = 0;
                        t = !0;
                        for (let t = 1; t < M; t++) {
                            var P = f.LocationZ_Array.Get(t),
                                P = Math.abs(P - l);
                            o > P && (o = P, e = t)
                        }
                        TraceElementCommon_1.TraceElementCommon.GetHitLocation(f, e, a), i.SetActorLocation(a), _
                            .IgnoreGradient || TraceElementCommon_1.TraceElementCommon.GetImpactNormal(f, e, a)
                    }
                }
                if (_.StickWater) {
                    BulletMoveInfo_1.BulletMoveInfo.StickWaterLineTrace || (BulletMoveInfo_1.BulletMoveInfo
                        .StickWaterLineTrace = BulletTraceElementPool_1.BulletTraceElementPool
                        .NewTraceElementByTraceChannel(UE.TraceLineElement.StaticClass(), QueryTypeDefine_1
                            .KuroTraceTypeQuery.Water));
                    r = BulletMoveInfo_1.BulletMoveInfo.StickWaterLineTrace, m = (r.SetStartLocation(n, u, h), r
                        .SetEndLocation(B, c, v), TraceElementCommon_1.TraceElementCommon.LineTrace(r,
                            PROFILE_STICK_WATER));
                    if (m) {
                        const f = r.HitResult;
                        var U = f.GetHitCount();
                        if (0 < U) {
                            let e = -1;
                            t = !0;
                            for (let t = 0; t < U; t++) {
                                var C = f.LocationZ_Array.Get(t),
                                    C = Math.abs(C - l);
                                o > C && (o = C, e = t)
                            } - 1 < e && (TraceElementCommon_1.TraceElementCommon.GetHitLocation(f, e, a), i
                                .SetActorLocation(a), _.IgnoreGradient || TraceElementCommon_1
                                .TraceElementCommon.GetImpactNormal(f, e, a))
                        }
                    }
                }
                t ? _.IgnoreGradient && a.FromUeVector(Vector_1.Vector.UpVectorProxy) : (s?.Valid ? (a.FromUeVector(
                    s.ActorLocationProxy), a.Z -= s.ScaledHalfHeight) : (a.FromUeVector(i
                .GetActorLocation()), a.Z -= i.Size.Z), i.SetActorLocation(a), a.FromUeVector(Vector_1
                    .Vector.UpVectorProxy));
                n = BulletPool_1.BulletPool.CreateRotator();
                _.IgnoreGradient || (MathUtils_1.MathUtils.LookRotationUpFirst(Vector_1.Vector.ForwardVectorProxy,
                        a, n), i.SetActorRotation(n), 0 !== i.AttackerActorComp.ActorRotationProxy.Yaw && (n
                        .Set(0, i.AttackerActorComp.ActorRotationProxy.Yaw, 0), i.AddBulletLocalRotator(n
                            .ToUeRotator()))), BulletPool_1.BulletPool.RecycleVector(a), BulletPool_1.BulletPool
                    .RecycleVector(e), BulletPool_1.BulletPool.RecycleRotator(n)
            }
        }
        HY(t) {
            return 0 === t ? 0 : Math.random() * t
        }
    }(exports.BulletActionInitMove = BulletActionInitMove)
    .nVo = Stats_1.Stat.Create("BulletInitMoveBase"), BulletActionInitMove.hVo = Stats_1.Stat.Create(
        "BulletInitMoveSpecial");
//# sourceMappingURL=BulletActionInitMove.js.map
