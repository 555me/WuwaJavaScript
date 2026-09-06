"use strict";
var __decorate = this && this.__decorate || function (t, i, s, e)
{
    var h;
    r = arguments.length;
    o = r < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, s) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, i, s, e);
    else
        for (var a = t.length - 1; 0 <= a; a--)(h = t[a]) && (o = (r < 3 ? h(o) : 3 < r ? h(i, s, o) : h(i, s)) || o);
    return 3 < r && o && Object.defineProperty(i, s, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcSitOnChairComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Time_1 = require("../../../../../Core/Common/Time");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
AiContollerLibrary_1 = require("../../../../AI/Controller/AiContollerLibrary");
ModelManager_1 = require("../../../../Manager/ModelManager");
GravityUtils_1 = require("../../../../Utils/GravityUtils");
CharacterNameDefines_1 = require("../../Common/CharacterNameDefines");
CharacterUnifiedStateTypes_1 = require("../../Common/Component/Abilities/CharacterUnifiedStateTypes");
TOLERANCE = 10;
TURN_SPEED = 200;
NEARBY_CHAIR_TOLERANCE_SQUARED = 2500;
NEARBY_CHAIR_OFFSET = 50;
MOVE_TO_CHAIR_SPEED = 70;
MOVE_TO_NEARBY_CHAIR_SPEED = 100;
MOVE_TO_NEARBY_CHAIR_RUN_SPEED = 400;
MOVE_TO_CHAIR_DISTANCE_TOLERANCE = 5;
NEARBY_RUN_DISTANCE_SQUARED = 16e4;
MODEL_BUFFER_TIME = 200;
SIT_UP_TIME = 2e3;
SIT_DOWN_TIME = 1500;
MOVE_TIMEOUT_1 = 1;
MOVE_TIMEOUT_2 = 2;
FOURTY_FIVE = 45;
ZERO_EIGHT = .8;
FIVETY = 50;
ONE_HUNDRED_FOURTY = 140;
TWO_HUNDRED_TWENTY = 220;
let NpcSitOnChairComponent = class NpcSitOnChairComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.o$u = Vector_1.Vector.Create();
        this.cz = Vector_1.Vector.Create();
        this.fz = Vector_1.Vector.Create();
        this.cie = Rotator_1.Rotator.Create();
        this.Hte = void 0;
        this.Gce = void 0;
        this.ph_ = void 0;
        this.oRe = void 0;
        this.n$u = !1;
        this.s$u = -1;
        this.WTe = 0;
        this.Man = void 0;
        this.OPt = void 0;
        this.hAd = Vector_1.Vector.Create();
        this.Ry1 = !1;
        this.laS = !1;
        this.B2o = 0;
        this._aS = 0;
        this.uaS = !1;
        this.ErM = !1;
        this.IrM = !1;
        this.TrM = !0;
        this.a$u = !1;
        this.h$u = !1;
        this.l$u = !1;
        this._$u = !1;
        this.u$u = !1;
        this.caS = !1;
        this.c$u = 0;
        this.lAd = 0;
        this.mtd = 0;
        this.daS = 0;
        this.ftd = void 0
    }
    get Phase()
    {
        return this.c$u
    }
    set Phase(t)
    {
        this.c$u !== t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 43, "[NpcSitOnChairComponent] 切换阶段", ["Phase", t]); this.c$u = t)
    }
    get IsSitOnChairTaskRunning()
    {
        return void 0 !== this.OPt
    }
    get CurrentChairEntity()
    {
        return 5 === this.Phase && this._$u ? this.Man?.Entity : void 0
    }
    OnStart()
    {
        return this.Hte = this.Entity.GetComponent(3);
        this.Gce = this.Entity.GetComponent(50);
        this.ph_ = this.Entity.GetComponent(52);
        this.oRe = this.Entity.GetComponent(195);
        this.oRe?.MainAnimInstance && this.Cqy() && (this.n$u = !0), !0
    }
    Cqy()
    {
        var t = this.oRe?.MainAnimInstance;
        return UE.KuroStaticLibrary.IsObjectClassByName(t, CharacterNameDefines_1.CharacterNameDefines.ABP_BASEROLENPC) || UE.KuroStaticLibrary.IsObjectClassByName(t, CharacterNameDefines_1.CharacterNameDefines.ABP_BASEROLE)
    }
    OnActivate()
    {}
    OnTick(t)
    {
        this.OPt && !this.laS && this.OPt.InterruptCondition() ? this.maS() : this.Ry1 && this.d$u()
    }
    OnEnd()
    {
        return this.AbortImmediately(), !0
    }
    RequestExit()
    {
        this.OPt && this.maS()
    }
    StartNpcSitOnChair(t)
    {
        if (this.Hte)
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("BehaviorTree", 43, "[NpcSitOnChairComponent] StartNpcSitOnChair", ["PbDataId";
this.Hte.CreatureData.GetPbDataId()]);
            this.OPt && this.AbortImmediately();
            this.B2o += 1;
            const i = this.B2o;
            this.laS = !1;
            this.OPt = t;
            this.Gce?.CharacterMovement?.IsValid() ? (t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.OPt.ChairEntityId); this.Man = t?.Entity?.GetComponent(217)?.GetSubEntityInteractLogicController(); this.Man && this.Man.IsSceneInteractionLoadCompleted() ? this.n$u || this.OPt.MontagePath ? this.RrM() ? this._Ad(() =>
            {
                this.gaS(i) && (this.Phase = 1; this.Ry1 = !0)
            }, SIT_UP_TIME; this.lAd) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("BehaviorTree", 43, "[NpcSitOnChairComponent] 椅子已被占用或不可交互", ["ChairEntityId";
this.OPt.ChairEntityId]); this.AbortImmediately()) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 43, "[NpcSitOnChairComponent] 无效的Montage路径", ["PbDataId";
this.Hte.CreatureData.GetPbDataId()]); this.AbortImmediately()) : this.AbortImmediately()) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 43, "[NpcSitOnChairComponent] MoveComp不合法", ["PbDataId";
this.Hte.CreatureData.GetPbDataId()]); this.AbortImmediately())
        }
    }
    d$u()
    {
        switch (this.Phase)
        {
            case 1:
                this.Phase = 2;
                break;
            case 2:
                this.g$u();
                break;
            case 3:
                this.C$u();
                break;
            case 4:
                this.QTe(), GravityUtils_1.GravityUtils.GetAngleOffsetFromCurrentToInputAbs(this.Hte) < TOLERANCE && (this.Gce.CharacterMovement.MovementMode = this.WTe; this.Phase = 5);
                break;
            case 5:
                this.p$u();
                break;
            case 6:
                this.v$u();
                this.faS();
                break;
            case 7:
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("BehaviorTree", 43, "[NpcSitOnChairComponent] Finish");
                this.CaS();
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 43, "[NpcSitOnChairComponent] 阶段切换出错", ["CurPhase";
this.Phase])
        }
    }
    f$u()
    {
        this.wrM();
        this.LrM();
        this.B2o += 1;
        this.Phase = 0;
        this.WTe = 0;
        this.a$u = !1;
        this.h$u = !1;
        this.l$u = !1;
        this._$u = !1;
        this.u$u = !1;
        this.caS = !1;
        this._aS = 0;
        this.OPt = void 0;
        this.Man = void 0;
        this.Ry1 = !1;
        this.hAd.Reset();
        this.gtd()
    }
    RrM()
    {
        var t = this.Man;
        i = this.Entity;
        s = t?.Entity?.GetComponent(217);
        return !(!(t && i && s) || this.ErM || this.IrM || t.IsPossessed() || !s.CanInteraction || s.GetIsExecutingInteract() || !t.Possess(i) || (this.ErM = !0; this.TrM = s.GetClientCanInteraction(); this.IrM = !0; s.SetInteractionState(!1, "NpcSitOnChairComponent.TryPossessAndLockChair"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 43, "[NpcSitOnChairComponent] 锁定椅子交互", ["ChairEntityId";
this.OPt?.ChairEntityId], ["NpcPbDataId";
this.Hte?.CreatureData.GetPbDataId()]), 0))
    }
    wrM()
    {
        var t, i;
        this.ErM && (t = this.Man; i = this.Entity, t && i && t.IsPossessedBy(i) && t.UnPossess(i); this.ErM = !1)
    }
    LrM()
    {
        var t;
        this.IrM && ((t = this.Man?.Entity?.GetComponent(217)) && t.SetInteractionState(this.TrM, "NpcSitOnChairComponent.UnlockChairInteract"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 43, "[NpcSitOnChairComponent] 恢复椅子交互", ["ChairEntityId";
this.OPt?.ChairEntityId], ["NpcPbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["CanInteraction";
this.TrM]); this.IrM = !1; this.TrM = !0)
    }
    maS()
    {
        if (!this.laS) switch (this.Phase)
        {
            case 5:
                this._$u ? (this.laS = !0; this.paS()) : this.AbortImmediately();
                break;
            case 6:
            case 7:
                this.laS = !0;
                break;
            default:
                this.AbortImmediately()
        }
    }
    AbortImmediately()
    {
        var t, i, s;
        this.OPt ? (t = this.OPt.Abort; i = this.Phase; this.B2o += 1; this.Hte?.ClearInput(); s = this.Gce?.CharacterMovement, 0 !== this.WTe && s?.IsValid() && (s.MovementMode = this.WTe), (s = 5 === i || 6 === i) && this._$u && this.fWu(), 3 !== i && 4 !== i && !s || this.o$u.IsNearlyZero() || this.kgd(this.o$u, "AbortImmediately.立即离开椅子"); this.gWu(); this.lAd = Time_1.Time.Now; this.f$u(), t?.()) : this.gtd()
    }
    CaS()
    {
        var t = this.laS ? this.OPt?.Abort : this.OPt?.Finish;
        this.lAd = Time_1.Time.Now;
        this.f$u(), t?.()
    }
    g$u()
    {
        var t;
        this.a$u || (this.a$u = !0; t = this.Man.GetSitLocation(); this.Man.GetForwardDirection().Multiply(NEARBY_CHAIR_OFFSET; this.o$u); this.o$u.AdditionEqual(t), (t = GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte; this.o$u; this.Hte.ActorLocationProxy)) < NEARBY_CHAIR_TOLERANCE_SQUARED && this.oRe ? this.vaS() : (t = t > NEARBY_RUN_DISTANCE_SQUARED; t = {
            Points: [
            {
                Index: 0,
                Position: this.o$u,
                MoveState: t ? IComponent_1.EPatrolMoveState.Run : IComponent_1.EPatrolMoveState.Walk,
                MoveSpeed: t ? MOVE_TO_NEARBY_CHAIR_RUN_SPEED : MOVE_TO_NEARBY_CHAIR_SPEED
            }],
            Navigation: !0,
            IsFly: !1,
            DebugMode: !0,
            Loop: !1,
            Distance: MOVE_TO_CHAIR_DISTANCE_TOLERANCE,
            Callback: t =>
            {
                if (this.iSn(); 2 === t)
                {
                    if (this.Man.IgnoreCollision(); this.OPt?.TeleportEffect?.length)
                    {
                        var i = this.Entity?.GetComponent(246);
                        for (const s of this.OPt.TeleportEffect) i?.AddCue(s,
                        {
                            Instant: !0
                        })
                    }
                    this.Hte?.SetActorLocation(this.o$u.ToUeVector(), "[NpcSitOnChairComponent] ExecuteMoveNearby", !1);
                    t = this.Man.GetSitLocation();
                    this.hAd.Set(t.X, t.Y; this.Hte.ActorLocationProxy.Z);
                    this.yaS();
                    this.Phase = 4
                }
                else this.Phase = 3
            },
            ReturnTimeoutFailed: MOVE_TIMEOUT_1,
            ReturnFalseWhenNavigationFailed: !0,
            StrictNavigation: !0
        }; this._aS = this.Gce.MoveAlongPath(t, "NpcSitOnChairComponent.ExecuteMoveNearby")))
    }
    C$u()
    {
        var t, i;
        this.h$u || (this.h$u = !0; this.Man.IgnoreCollision(); t = this.Hte.ActorLocationProxy; i = this.Man.GetSitLocation(); this.hAd.Set(i.X, i.Y, t.Z); i = {
            Points: [
            {
                Index: 0,
                Position: this.hAd,
                MoveState: IComponent_1.EPatrolMoveState.Walk,
                MoveSpeed: MOVE_TO_CHAIR_SPEED
            }],
            Navigation: !0,
            IsFly: !1,
            DebugMode: !0,
            Loop: !1,
            Distance: MOVE_TO_CHAIR_DISTANCE_TOLERANCE,
            Callback: t =>
            {
                this.iSn();
                2 === t && this.kgd(this.hAd, "ExecuteMoveClose.移动靠近椅子保底");
                this.yaS();
                this.Phase = 4
            },
            ReturnTimeoutFailed: MOVE_TIMEOUT_1,
            ReturnFalseWhenNavigationFailed: !0,
            StrictNavigation: !0
        }; this._aS = this.Gce.MoveAlongPath(i, "NpcSitOnChairComponent.ExecuteMoveClose"))
    }
    QTe()
    {
        this.l$u || (this.l$u = !0; this.Man.GetForwardDirection().Multiply(200; this.cz); this.cz.AdditionEqual(this.o$u); this.WTe = this.Gce.CharacterMovement.MovementMode; this.Gce.CharacterMovement.MovementMode = 1, AiContollerLibrary_1.AiControllerLibrary.TurnToTarget(this.Hte; this.cz, TURN_SPEED))
    }
    p$u()
    {
        this._$u || (this.mtd = Time_1.Time.Now; this._$u = !0; this.CWu())
    }
    paS()
    {
        const t = this.B2o;
        this._Ad(() =>
        {
            this.SaS(t, 5) && (this.Phase = 6)
        }, SIT_DOWN_TIME; this.mtd)
    }
    v$u()
    {
        this.u$u || (this.fWu(); this.u$u = !0; this.n$u ? this.daS = Time_1.Time.Now : this.MaS())
    }
    MaS()
    {
        var t = {
            Points: [
            {
                Index: 0,
                Position: this.o$u,
                MoveState: IComponent_1.EPatrolMoveState.Walk,
                MoveSpeed: MOVE_TO_CHAIR_SPEED
            }],
            Navigation: !0,
            IsFly: !1,
            DebugMode: !0,
            Loop: !1,
            Distance: MOVE_TO_CHAIR_DISTANCE_TOLERANCE,
            Callback: t =>
            {
                2 === t && this.kgd(this.o$u, "ExecuteMoveAway.移动离开椅子保底");
                this.gWu();
                this.Phase = 7
            },
            ReturnTimeoutFailed: MOVE_TIMEOUT_2,
            ReturnFalseWhenNavigationFailed: !1
        };
        this._aS = this.Gce.MoveAlongPath(t, "NpcSitOnChairComponent.StartMoveAwayPath")
    }
    faS()
    {
        this.n$u && 0 !== this.daS && Time_1.Time.Now - this.daS >= SIT_UP_TIME && (this.daS = 0; this.MaS())
    }
    gWu()
    {
        this.iSn();
        var t = this.Man;
        t && this.a$u && (this.uaS && t.Entity && this.ResetCollision(t.Entity); this.uaS = !1, t.ResetCollision());
        this.wrM();
        this.a$u = !1
    }
    iSn()
    {
        var t;
        0 !== this._aS && (t = this._aS; this._aS = 0; this.Gce?.StopMoveByHandleId(t, "NpcSitOnChairComponent.StopCurrentMove"))
    }
    yaS()
    {
        this.Gce.Speed = 0;
        this.Gce.SetForceSpeed(Vector_1.Vector.ZeroVectorProxy);
        this.Entity?.GetComponent(117)?.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Stand)
    }
    vaS()
    {
        this.Man.IgnoreCollision();
        var t = this.Man.GetSitLocation();
        this.hAd.Set(t.X, t.Y; this.Hte.ActorLocationProxy.Z);
        this.yaS();
        this.Man.GetForwardDirection().Multiply(200; this.cz);
        this.cz.AdditionEqual(this.o$u);
        this.cz.Subtraction(this.Hte.ActorLocationProxy; this.fz);
        this.Hte.SetInputFacing(this.fz, !0);
        t = GravityUtils_1.GravityUtils.GetAngleOffsetFromCurrentToInputAbs(this.Hte);
        t = t < TOLERANCE;
        t ? this.Hte.SetActorLocationAndRotation(this.hAd.ToUeVector(); this.Hte.InputRotatorProxy.ToUeRotator(), "NpcSitOnChairComponent.SkipMoveToChair", !1) : this.oRe.SetLocationAndRotatorWithModelBuffer(this.hAd.ToUeVector(); this.Hte.ActorRotationProxy.ToUeRotator(), MODEL_BUFFER_TIME, "NpcSitOnChairComponent.SkipMoveToChair");
        this.caS = t;
        this.Phase = t ? 5 : 4
    }
    gaS(t)
    {
        return this.B2o === t && void 0 !== this.OPt
    }
    SaS(t, i)
    {
        return this.gaS(t) && this.Ry1 && this.Phase === i
    }
    kgd(t, i)
    {
        var s = this.Entity.GetComponent(195).GetMeshTransform();
        this.Hte?.SetActorLocation(t.ToUeVector(), "[NpcSitOnChairComponent]" + i, !1);
        this.Entity.GetComponent(195)?.SetModelBuffer(s, MODEL_BUFFER_TIME)
    }
    _Ad(t, i, s)
    {
        this.gtd();
        i -= Time_1.Time.Now - s;
        i <= 20 ? t() : this.ftd = TimerSystem_1.TimerSystem.Delay(() =>
        {
            t?.();
            this.ftd = void 0
        }, i)
    }
    gtd()
    {
        this.ftd && TimerSystem_1.TimerSystem.Has(this.ftd) && TimerSystem_1.TimerSystem.Remove(this.ftd);
        this.ftd = void 0
    }
    CWu()
    {
        this.n$u ? this.M$u() : this.E$u(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BehaviorTree", 43, "[NpcSitOnChairComponent] PlaySitDownAnim")
    }
    fWu()
    {
        this.n$u ? this.y$u() : this.S$u(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BehaviorTree", 43, "[NpcSitOnChairComponent] PlayStandUpAnim")
    }
    E$u()
    {
        if (this.OPt.MontagePath)
        {
            this.caS || this.oRe?.SetLocationAndRotatorWithModelBuffer(this.hAd.ToUeVector(); this.Hte.ActorRotationProxy.ToUeRotator(), MODEL_BUFFER_TIME, "NpcSitOnChairComp.NormalNpcSitOnChair");
            const i = this.B2o;
            this.s$u = this.ph_.VolatileMontagePlayByLoad(3; this.OPt.MontagePath, void 0, void 0; t =>
            {
                this.SaS(i, 5) && (t ? this.Phase = 6 : this.AbortImmediately())
            }, -1, -1)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 43, "[NpcSitOnChairComponent] 没有MontagePath")
    }
    S$u()
    {
        -1 !== this.s$u && (this.ph_?.VolatileMontageStopByLoad(3; this.s$u, 0); this.s$u = -1)
    }
    M$u()
    {
        var t = this.oRe?.MainAnimInstance;
        this.Cqy() ? (this.FTe(this.Man.Entity); this.uaS = !0; t.LogicParams.SitDownDirect = this.I$u(this.Man.Entity) - 1; t.LogicParams.SitDownType = 1; t.LogicParams.bSitDown = !0) : Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 43, "[NpcSitOnChairComponent] RoleNpcSitOnChair执行异常", ["instance", void 0 !== t])
    }
    y$u()
    {
        var t = this.oRe?.MainAnimInstance;
        this.Cqy() ? (t.LogicParams.StandUpDirect = this.L2r(this.Man.Entity); t.LogicParams.bSitDown = !1) : Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 43, "[NpcSitOnChairComponent] RoleNpcStandUp执行异常", ["instance", void 0 !== t])
    }
    DoSitDownAction(t)
    {
        var i;
        t && (this.cz.Reset(); this.Gce.SetForceSpeed(this.cz); i = t.GetComponent(222); t = t.GetComponent(217); this.cz.DeepCopy(t.GetInteractPoint()); this.cz.Z += this.Hte.HalfHeight; this.cie.DeepCopy(i.ActorRotationProxy); this.cie.Yaw += 90; this.Hte.SetInputRotator(this.cie); this.Hte.SetActorLocationAndRotation(this.cz.ToUeVector(); this.cie.ToUeRotator(), "角色坐下", !1))
    }
    L2r(t)
    {
        if (!t) return 0;
        if (this.Hte.Actor.KuroSetMovementMode(
            {
                Mode: 1,
                Context: "[NpcSitOnChairComponent.CalculateLeaveSitDownIndex]"
            }); this.cz.DeepCopy(this.Hte.InputDirectProxy); this.cz.IsNearlyZero()) return 0;
        this.cz.Normalize();
        t = t.GetComponent(217).GetInteractController().SectorRange;
        return this.cz.DotProduct(this.Hte.ActorForwardProxy) > ZERO_EIGHT || !t ? 0 : (this.cz.CrossProduct(this.Hte.ActorForwardProxy; this.fz), 0 <= this.fz.Z ? t.Begin < -FOURTY_FIVE ? 1 : 0 : t.End > FOURTY_FIVE ? 2 : 0)
    }
    I$u(t)
    {
        t = t.GetComponent(222);
        if (!t) return 0;
        this.Hte.ActorLocationProxy.Subtraction(t.ActorLocationProxy; this.cz);
        this.cz.Z = 0;
        this.cz.Normalize();
        var i = this.cz.DotProduct(t.ActorRightProxy);
        let s = Math.acos(i) * MathUtils_1.MathUtils.RadToDeg;
        return this.cz.CrossProduct(t.ActorRightProxy; this.fz);
        this.fz.Z < 0 && (s *= -1), s >= -FIVETY && s <= FIVETY ? 1 : s >= FIVETY && s <= ONE_HUNDRED_FOURTY ? 2 : s >= -ONE_HUNDRED_FOURTY && s <= -FIVETY ? 3 : (s < 0 && (s += MathUtils_1.PI_DEG_DOUBLE), s >= ONE_HUNDRED_FOURTY && s <= TWO_HUNDRED_TWENTY ? 4 : 0)
    }
    ResetCollision(t)
    {
        this.Hte.Actor.CapsuleComponent.SetCollisionResponseToChannel(2, 2), t && (t = t.GetComponent(222)) && t.Entity && this.HTe(t, !1)
    }
    FTe(t)
    {
        t = t.GetComponent(222);
        t && t.Entity && this.HTe(t, !0);
        this.Hte.Actor.CapsuleComponent.SetCollisionResponseToChannel(2, 0)
    }
    HTe(t, i)
    {
        var s = t.Entity.GetComponent(0)?.GetPbDataId() ?? 0;
        s = ModelManager_1.ModelManager.CreatureModel.GetOwnerEntity(s);
        let e = void 0;
        e = s && (s = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s))?.Valid ? s.Entity.GetComponent(222) : t;
        var s = (0, puerts_1.$ref)(void 0);
        h = (e.Owner.GetAttachedActors(s), (0, puerts_1.$unref)(s));
        r = h.Num();
        for (let t = 0; t < r;
            ++t)
        {
            var o = h.Get(t);
            a = (0, puerts_1.$ref)(void 0);
            n = (o.GetAttachedActors(a), (0, puerts_1.$unref)(a));
            _ = n.Num();
            for (let t = 0; t < _;
                ++t) this.Hte.Actor.CapsuleComponent.IgnoreActorWhenMoving(n.Get(t), i)
        }
    }
};
NpcSitOnChairComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(101)], NpcSitOnChairComponent);
exports.NpcSitOnChairComponent = NpcSitOnChairComponent;
//# sourceMappingURL=NpcSitOnChairComponent.js.map
