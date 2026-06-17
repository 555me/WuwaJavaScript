"use strict";
var __decorate = this && this.__decorate || function (t, i, e, s) {
    var h, o = arguments.length,
        r = o < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, e, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(h = t[a]) && (r = (o < 3 ? h(r) : 3 < o ? h(i, e, r) : h(i, e)) ||
            r);
    return 3 < o && r && Object.defineProperty(i, e, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NpcSitOnChairComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../Core/Common/Time"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    AiContollerLibrary_1 = require("../../../../AI/Controller/AiContollerLibrary"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../../Utils/GravityUtils"),
    CharacterNameDefines_1 = require("../../Common/CharacterNameDefines"),
    TOLERANCE = 10,
    TURN_SPEED = 200,
    NEARBY_CHAIR_TOLERANCE_SQUARED = 2500,
    NEARBY_CHAIR_OFFSET = 50,
    MOVE_TO_CHAIR_SPEED = 70,
    MOVE_TO_NEARBY_CHAIR_SPEED = 100,
    MOVE_TO_CHAIR_DISTANCE_TOLERANCE = 5,
    MODEL_BUFFER_TIME = 500,
    SIT_UP_TIME = 2e3,
    SIT_DOWN_TIME = 1500,
    MOVE_TIMEOUT_1 = 1,
    MOVE_TIMEOUT_2 = 2,
    FOURTY_FIVE = 45,
    ZERO_EIGHT = .8,
    FIVETY = 50,
    ONE_HUNDRED_FOURTY = 140,
    TWO_HUNDRED_TWENTY = 220;
let NpcSitOnChairComponent = class NpcSitOnChairComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.o$u = Vector_1.Vector.Create(), this.cz = Vector_1.Vector.Create(), this.fz =
            Vector_1.Vector.Create(), this.cie = Rotator_1.Rotator.Create(), this.Hte = void 0, this.Gce =
            void 0, this.ph_ = void 0, this.oRe = void 0, this.n$u = !1, this.s$u = -1, this.WTe = 0, this.Man =
            void 0, this.OPt = void 0, this.hAd = Vector_1.Vector.Create(), this.Ry1 = !1, this.a$u = !1, this
            .h$u = !1, this.l$u = !1, this._$u = !1, this.u$u = !1, this.c$u = 0, this.lAd = 0, this.mtd = 0,
            this.ftd = void 0
    }
    get Phase() {
        return this.c$u
    }
    set Phase(t) {
        this.c$u !== t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 42, "[NpcSitOnChairComponent] 切换阶段",
            ["Phase", t]), this.c$u = t)
    }
    OnStart() {
        this.Hte = this.Entity.GetComponent(3), this.Gce = this.Entity.GetComponent(50), this.ph_ = this.Entity
            .GetComponent(51), this.oRe = this.Entity.GetComponent(191);
        var t = this.oRe?.MainAnimInstance;
        return t && UE.KuroStaticLibrary.IsObjectClassByName(t, CharacterNameDefines_1.CharacterNameDefines
            .ABP_BASEROLENPC) && (this.n$u = !0), !0
    }
    OnActivate() {}
    OnTick(t) {
        this.Ry1 && this.d$u()
    }
    OnEnd() {
        return this.Finish(), this.gtd(), !0
    }
    Finish(t = !1) {
        this.lAd = Time_1.Time.Now, this.m$u(t), this.f$u()
    }
    StartNpcSitOnChair(t) {
        this.Hte && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("BehaviorTree", 42,
            "[NpcSitOnChairComponent] StartNpcSitOnChair", ["PbDataId", this.Hte.CreatureData
                .GetPbDataId()
            ]), this.Ry1 && this.Finish(), this.OPt = t, this.Gce?.CharacterMovement?.IsValid() ? (t =
            ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.OPt.ChairEntityId), this
            .Man = t?.Entity?.GetComponent(213)
            ?.GetSubEntityInteractLogicController(), this.Man && this.Man
            .IsSceneInteractionLoadCompleted() ? "" === this.OPt.MontagePath ? (Log_1.Log
            .CheckError() && Log_1.Log.Error("BehaviorTree", 42,
                    "[NpcSitOnChairComponent] 无效的Montage路径", ["PbDataId", this.Hte.CreatureData
                        .GetPbDataId()
                    ]), this.Finish()) : this._Ad(() => {
                this.Phase = 1, this.Ry1 = !0
            }, SIT_UP_TIME, this.lAd) : this.Finish()) : (Log_1.Log.CheckError() && Log_1.Log.Error(
            "BehaviorTree", 42, "[NpcSitOnChairComponent] MoveComp不合法", ["PbDataId", this.Hte
                .CreatureData.GetPbDataId()
            ]), this.Finish()))
    }
    d$u() {
        switch (this.Phase) {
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
                this.OPt?.InterruptCondition() ? this.Finish(!0) : (this.QTe(), GravityUtils_1.GravityUtils
                    .GetAngleOffsetFromCurrentToInputAbs(this.Hte) < TOLERANCE && (this.Gce
                        .CharacterMovement.MovementMode = this.WTe, this.Phase = 5));
                break;
            case 5:
                this.p$u();
                break;
            case 6:
                this.v$u();
                break;
            case 7:
                this.OPt?.Finish?.(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BehaviorTree", 42,
                    "[NpcSitOnChairComponent] Finish"), this.Finish();
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 42, "[NpcSitOnChairComponent] 阶段切换出错",
                    ["CurPhase", this.Phase])
        }
    }
    f$u() {
        this.Phase = 0, this.WTe = 0, this.a$u = !1, this.h$u = !1, this.l$u = !1, this._$u = !1, this.u$u = !1,
            this.OPt = void 0, this.Ry1 = !1, this.hAd.Reset(), this.gtd()
    }
    m$u(t = !1) {
        switch (this.Phase) {
            case 2:
            case 3:
                this.Gce?.StopMoveNew();
                break;
            case 4:
                this.Hte?.ClearInput(), this.gWu();
                break;
            case 5:
                this.gtd(), this.v$u(), this.gWu(), this.uAd();
                break;
            case 6:
                this.gWu(), this.uAd()
        }
        t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("BehaviorTree", 42, "[NpcSitOnChairComponent] Abort", [
            "Phase", this.Phase
        ]), this.OPt?.Abort?.())
    }
    g$u() {
        var t;
        this.a$u || (this.a$u = !0, this.Man.Possess(this.Entity), t = this.Man.GetSitLocation(), this.Man
            .GetForwardDirection()
            .Multiply(NEARBY_CHAIR_OFFSET, this.o$u), this.o$u.AdditionEqual(t), GravityUtils_1.GravityUtils
            .GetDistSquared2dForActor(this.Hte, this.o$u, this.Hte.ActorLocationProxy) <
            NEARBY_CHAIR_TOLERANCE_SQUARED ? this.Phase = 3 : (t = {
                Points: [{
                    Index: 0,
                    Position: this.o$u,
                    MoveState: IComponent_1.EPatrolMoveState.Walk,
                    MoveSpeed: MOVE_TO_NEARBY_CHAIR_SPEED
                }],
                Navigation: !0,
                IsFly: !1,
                DebugMode: !0,
                Loop: !1,
                Distance: MOVE_TO_CHAIR_DISTANCE_TOLERANCE,
                Callback: t => {
                    if (2 === t) {
                        if (this.Man.Possess(this.Entity), this.Man.IgnoreCollision(), this.OPt
                            ?.TeleportEffect?.length) {
                            var i = this.Entity?.GetComponent(242);
                            for (const e of this.OPt.TeleportEffect) i?.AddCue(e, {
                                Instant: !0
                            })
                        }
                        this.Hte?.SetActorLocation(this.o$u.ToUeVector(),
                                "[NpcSitOnChairComponent] ExecuteMoveNearby", !1), this.Gce
                            .StopMoveNew(), this.Phase = 4
                    } else this.Gce.StopMoveNew(), this.Phase = 3
                },
                ReturnTimeoutFailed: MOVE_TIMEOUT_1,
                ReturnFalseWhenNavigationFailed: !0,
                StrictNavigation: !0
            }, this.Gce.MoveAlongPath(t)))
    }
    C$u() {
        var t, i;
        this.h$u || (this.h$u = !0, this.Man.Possess(this.Entity), this.Man.IgnoreCollision(), t = this.Hte
            .ActorLocationProxy, i = this.Man.GetSitLocation(), this.hAd.Set(i.X, i.Y, t.Z), i = {
                Points: [{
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
                Callback: t => {
                    2 === t && this.kgd(this.hAd, "ExecuteMoveClose.移动靠近椅子保底"), this.Gce.StopMoveNew(),
                        this.Phase = 4
                },
                ReturnTimeoutFailed: MOVE_TIMEOUT_1,
                ReturnFalseWhenNavigationFailed: !0,
                StrictNavigation: !0
            }, this.Gce.MoveAlongPath(i))
    }
    QTe() {
        this.l$u || (this.l$u = !0, this.Man.GetForwardDirection()
            .Multiply(200, this.cz), this.cz.AdditionEqual(this.o$u), this.WTe = this.Gce.CharacterMovement
            .MovementMode, this.Gce.CharacterMovement.MovementMode = 1, AiContollerLibrary_1
            .AiControllerLibrary.TurnToTarget(this.Hte, this.cz, TURN_SPEED))
    }
    p$u() {
        this._$u ? this.OPt?.InterruptCondition() && this._Ad(() => {
            0 !== this.Phase && (this.Phase = 6)
        }, SIT_DOWN_TIME, this.mtd) : (this.mtd = Time_1.Time.Now, this._$u = !0, this.CWu())
    }
    v$u() {
        var t;
        this.u$u || (this.fWu(), this.u$u = !0, t = {
            Points: [{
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
            Callback: t => {
                2 === t && this.kgd(this.o$u, "ExecuteMoveAway.移动离开椅子保底"), this.gWu(), this.Phase =
                    7
            },
            ReturnTimeoutFailed: MOVE_TIMEOUT_2,
            ReturnFalseWhenNavigationFailed: !1
        }, this.Gce.MoveAlongPath(t))
    }
    gWu() {
        this.Gce.StopMoveNew(), this.Man.ResetCollision(), this.Man.UnPossess(this.Entity)
    }
    uAd() {
        this.hAd.IsNearlyZero() || this.kgd(this.hAd, "SetCloseChairLocation.移动离开椅子保底")
    }
    kgd(t, i) {
        var e = this.Entity.GetComponent(191)
            .GetMeshTransform();
        this.Hte?.SetActorLocation(t.ToUeVector(), "[NpcSitOnChairComponent]" + i, !1), this.Entity
            .GetComponent(191)
            ?.SetModelBuffer(e, MODEL_BUFFER_TIME)
    }
    _Ad(t, i, e) {
        this.gtd();
        i -= Time_1.Time.Now - e;
        i <= 20 ? t() : this.ftd = TimerSystem_1.TimerSystem.Delay(() => {
            t?.(), this.ftd = void 0
        }, i)
    }
    gtd() {
        this.ftd && TimerSystem_1.TimerSystem.Has(this.ftd) && TimerSystem_1.TimerSystem.Remove(this.ftd), this
            .ftd = void 0
    }
    CWu() {
        this.n$u ? this.M$u() : this.E$u(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BehaviorTree", 42,
            "[NpcSitOnChairComponent] PlaySitDownAnim")
    }
    fWu() {
        this.n$u ? this.y$u() : this.S$u(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BehaviorTree", 42,
            "[NpcSitOnChairComponent] PlayStandUpAnim")
    }
    E$u() {
        this.OPt.MontagePath ? (this.oRe?.SetLocationAndRotatorWithModelBuffer(this.hAd.ToUeVector(), this.Hte
            .ActorRotationProxy.ToUeRotator(), MODEL_BUFFER_TIME,
            "NpcSitOnChairComp.NormalNpcSitOnChair"), this.s$u = this.ph_.VolatileMontagePlayByLoad(3,
            this.OPt.MontagePath, void 0, void 0, t => {
                t ? this.Phase = 6 : this.Finish()
            }, -1, -1)) : Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 42,
            "[NpcSitOnChairComponent] 没有MontagePath")
    }
    S$u() {
        -1 !== this.s$u && (this.ph_?.VolatileMontageStopByLoad(3, this.s$u, 0), this.s$u = -1)
    }
    M$u() {
        var t = this.oRe?.MainAnimInstance;
        UE.KuroStaticLibrary.IsObjectClassByName(t, CharacterNameDefines_1.CharacterNameDefines
            .ABP_BASEROLENPC) ? (this.DoSitDownAction(this.Man.Entity), this.FTe(this.Man.Entity), t.LogicParams
                .SitDownDirect = this.I$u(this.Man.Entity) - 1, t.LogicParams.SitDownType = 1, t.LogicParams
                .bSitDown = !0) : Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 42,
                "[NpcSitOnChairComponent] RoleNpcSitOnChair执行异常", ["instance", void 0 !== t])
    }
    y$u() {
        var t = this.oRe?.MainAnimInstance;
        UE.KuroStaticLibrary.IsObjectClassByName(t, CharacterNameDefines_1.CharacterNameDefines
            .ABP_BASEROLENPC) && UE.KuroStaticLibrary.IsObjectClassByName(t, CharacterNameDefines_1
                .CharacterNameDefines.ABP_BASEROLENPC) ? (this.ResetCollision(this.Man.Entity), t.LogicParams
                .StandUpDirect = this.L2r(this.Man.Entity), t.LogicParams.bSitDown = !1) : Log_1.Log
            .CheckError() && Log_1.Log.Error("BehaviorTree", 42, "[NpcSitOnChairComponent] RoleNpcStandUp执行异常",
                ["instance", void 0 !== t])
    }
    DoSitDownAction(t) {
        var i;
        t && (this.cz.Reset(), this.Gce.SetForceSpeed(this.cz), i = t.GetComponent(218), t = t.GetComponent(
            213), this.cz.DeepCopy(t.GetInteractPoint()), this.cz.Z += this.Hte.HalfHeight, t = this.Entity
            .GetComponent(191)
            .GetMeshTransform(), this.cie.DeepCopy(i.ActorRotationProxy), this.cie.Yaw += 90, this.Hte
            .SetInputRotator(this.cie), this.Hte.SetActorLocationAndRotation(this.cz.ToUeVector(), this.cie
                .ToUeRotator(), "角色坐下", !1), this.Entity.GetComponent(191)
            ?.SetModelBuffer(t, MODEL_BUFFER_TIME))
    }
    L2r(t) {
        if (!t) return 0;
        if (this.Hte.Actor.KuroSetMovementMode({
                Mode: 1,
                Context: "[NpcSitOnChairComponent.CalculateLeaveSitDownIndex]"
            }), this.cz.DeepCopy(this.Hte.InputDirectProxy), this.cz.IsNearlyZero()) return 0;
        this.cz.Normalize();
        t = t.GetComponent(213)
            .GetInteractController()
            .SectorRange;
        return this.cz.DotProduct(this.Hte.ActorForwardProxy) > ZERO_EIGHT || !t ? 0 : (this.cz.CrossProduct(
                this.Hte.ActorForwardProxy, this.fz), 0 <= this.fz.Z ? t.Begin < -FOURTY_FIVE ? 1 : 0 : t
            .End > FOURTY_FIVE ? 2 : 0)
    }
    I$u(t) {
        t = t.GetComponent(218);
        if (!t) return 0;
        this.Hte.ActorLocationProxy.Subtraction(t.ActorLocationProxy, this.cz), this.cz.Z = 0, this.cz
            .Normalize();
        var i = this.cz.DotProduct(t.ActorRightProxy);
        let e = Math.acos(i) * MathUtils_1.MathUtils.RadToDeg;
        return this.cz.CrossProduct(t.ActorRightProxy, this.fz), this.fz.Z < 0 && (e *= -1), e >= -FIVETY &&
            e <= FIVETY ? 1 : e >= FIVETY && e <= ONE_HUNDRED_FOURTY ? 2 : e >= -ONE_HUNDRED_FOURTY && e <= -
            FIVETY ? 3 : (e < 0 && (e += MathUtils_1.PI_DEG_DOUBLE), e >= ONE_HUNDRED_FOURTY && e <=
                TWO_HUNDRED_TWENTY ? 4 : 0)
    }
    ResetCollision(t) {
        this.Hte.Actor.CapsuleComponent.SetCollisionResponseToChannel(2, 2), t && (t = t.GetComponent(218)) && t
            .Entity && this.HTe(t, !1)
    }
    FTe(t) {
        t = t.GetComponent(218);
        t && t.Entity && this.HTe(t, !0), this.Hte.Actor.CapsuleComponent.SetCollisionResponseToChannel(2, 0)
    }
    HTe(t, i) {
        var e = t.Entity.GetComponent(0)
            ?.GetPbDataId() ?? 0,
            e = ModelManager_1.ModelManager.CreatureModel.GetOwnerEntity(e);
        let s = void 0;
        s = e && (e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e))
            ?.Valid ? e.Entity.GetComponent(218) : t;
        var e = (0, puerts_1.$ref)(void 0),
            h = (s.Owner.GetAttachedActors(e), (0, puerts_1.$unref)(e)),
            o = h.Num();
        for (let t = 0; t < o; ++t) {
            var r = h.Get(t),
                a = (0, puerts_1.$ref)(void 0),
                n = (r.GetAttachedActors(a), (0, puerts_1.$unref)(a)),
                _ = n.Num();
            for (let t = 0; t < _; ++t) this.Hte.Actor.CapsuleComponent.IgnoreActorWhenMoving(n.Get(t), i)
        }
    }
};
NpcSitOnChairComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(100)], NpcSitOnChairComponent), exports
    .NpcSitOnChairComponent = NpcSitOnChairComponent;
//# sourceMappingURL=NpcSitOnChairComponent.js.map
