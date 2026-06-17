"use strict";
var __decorate = this && this.__decorate || function (t, i, s, o) {
    var e, h = arguments.length,
        n = h < 3 ? i : null === o ? o = Object.getOwnPropertyDescriptor(i, s) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, i, s, o);
    else
        for (var r = t.length - 1; 0 <= r; r--)(e = t[r]) && (n = (h < 3 ? e(n) : 3 < h ? e(i, s, n) : e(i, s)) ||
            n);
    return 3 < h && n && Object.defineProperty(i, s, n), n
};
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.CharacterCustomActionComponent = exports.CustomSetPlayerControl = exports.CustomWaitMontageEnd = exports
    .CustomPlayMontage = exports.CustomSetActorRotation = exports.CustomMoveToLocation = exports.CustomSetCollision =
    void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    Queue_1 = require("../../../../../../Core/Container/Queue"),
    AbpMontageDataById_1 = require("../../../../../../Core/Define/ConfigQuery/AbpMontageDataById"),
    EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    GravityUtils_1 = require("../../../../../Utils/GravityUtils"),
    PlayMontageUtils_1 = require("../../../Npc/Logics/PlayMontageUtils"),
    CharacterNameDefines_1 = require("../../CharacterNameDefines"),
    CharacterUnifiedStateTypes_1 = require("./CharacterUnifiedStateTypes"),
    MODEL_BUFFER_TIME = 200,
    MAX_ROTATION_TIME = 1e3,
    ROTATION_ANGLE_TOLERANCE = 10,
    playerInputLimitTagList = [-1697149502, -541178966, 1616400338, -469423249, 766688429, -542518289, 581080458, -
        1802431900, -1752099043, -732810197, -2140742267, -1013832153
    ];
class CustomActionBase {
    constructor() {
        this.IsStart = !1, this.IsFinish = !1, this.IsSuccessful = !1, this.OnStart = void 0, this.Callback = void 0
    }
    CheckStart() {
        return this.IsStart
    }
    CheckFinish(t) {
        return this.OnCheckFinish(t), this.IsFinish
    }
    CheckSuccessful() {
        return this.IsSuccessful
    }
    RunAction() {
        this.IsStart || (this.IsStart = !0, this.OnStart?.(), this.OnRunAction())
    }
    Abort(t) {
        this.OnAbort(), this.Finish(t)
    }
    OnFinish(t) {}
    OnCheckFinish(t) {}
    OnAbort() {}
    Finish(t) {
        this.IsFinish || (this.IsSuccessful = t, this.IsFinish = !0, this.Callback?.(), this.OnFinish(t))
    }
}
class CustomSetCollision extends CustomActionBase {
    constructor(t, i, s, o) {
        super(), this.Hte = t, this.FPo = i, this.FTe = s, this.Callback = o
    }
    OnRunAction() {
        this.FPo && this.Hte ? (this.FTe ? (this.Hte.Actor.CapsuleComponent.IgnoreActorWhenMoving(this.FPo.Owner, !
                    0), this.Hte.Actor.CapsuleComponent.SetCollisionResponseToChannel(2, 0), Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Character", 42, "[CustomAction][SetCollision] 忽略碰撞", [
                    "EntityId", this.Hte.Entity.Id
                ])) : (this.Hte.Actor.CapsuleComponent.SetCollisionResponseToChannel(2, 2), this.Hte.Actor
                .CapsuleComponent.IgnoreActorWhenMoving(this.FPo.Owner, !1), Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Character", 42, "[CustomAction][SetCollision] 恢复碰撞", ["EntityId", this.Hte.Entity.Id])),
            this.Finish(!0)) : this.Finish(!1)
    }
}
exports.CustomSetCollision = CustomSetCollision;
class CustomMoveToLocation extends CustomActionBase {
    constructor(t, i, s, o, e, h = MODEL_BUFFER_TIME) {
        super(), this.Gce = t, this.oRe = i, this.Due = s, this.Callback = o, this.OnStart = e, this.aHg = h
    }
    OnRunAction() {
        var t;
        this.Gce && this.Due ? (t = {
                Points: {
                    Index: 0,
                    Position: this.Due,
                    MoveState: IComponent_1.EPatrolMoveState.Walk
                },
                Navigation: !0,
                IsFly: !1,
                DebugMode: !0,
                Loop: !1,
                Callback: t => {
                    var i = this.oRe?.GetMeshTransform?.();
                    i && (this.Gce.ActorComp?.SetActorLocation(this.Due.ToUeVector(),
                            "[CharacterCustomActionComponent]", !1), this.oRe?.SetModelBuffer?.(i, this
                            .aHg)), this.Gce.Entity.GetComponent(189)
                        ?.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Stand), this.Finish(!0),
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                            "[CustomAction][MoveToLocation] 向目标点移动完成", ["EntityId", this.Gce.Entity.Id], [
                                "point", this.Due
                            ])
                },
                ReturnTimeoutFailed: 2,
                ReturnFalseWhenNavigationFailed: !1,
                Distance: 10
            }, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                "[CustomAction][MoveToLocation] 开始向目标点移动", ["EntityId", this.Gce.Entity.Id]), this.Gce
            .MoveAlongPath(t, "CustomMoveToLocation.OnStart")) : this.Finish(!1)
    }
    OnAbort() {
        this.Gce.MoveController.StopMoveWithCallback(1, "CustomMoveToLocation.OnAbort")
    }
}
exports.CustomMoveToLocation = CustomMoveToLocation;
class CustomSetActorRotation extends CustomActionBase {
    constructor(t, i, s, o, e, h, n = MODEL_BUFFER_TIME) {
        super(), this.Hte = t, this.Gsn = i, this.oRe = s, this.wco = o, this.SiC = e, this.Callback = h, this.aHg =
            n, this.jye = Vector_1.Vector.Create(), this.RTe = Vector_1.Vector.Create(), this.Gco = Rotator_1
            .Rotator.Create(), this.mie = 0
    }
    OnRunAction() {
        this.Hte && this.oRe && this.Gsn ? (this.mie = 0, this.RTe.DeepCopy(this.Hte.ActorGravityDirectProxy), this
            .RTe.UnaryNegation(this.RTe), this.RTe.Normalize(), 0 === this.SiC ? (this.jye.DeepCopy(this.Gsn
                    .ActorLocationProxy), this.jye.SubtractionEqual(this.Hte.ActorLocationProxy), this.wco &&
                this.jye.RotateAngleAxis(this.wco, this.RTe, this.jye)) : 1 === this.SiC && (this.jye.DeepCopy(
                this.Gsn.ActorForwardProxy), this.wco) && this.jye.RotateAngleAxis(this.wco, this.RTe, this.jye)
            ) : this.Finish(!1)
    }
    OnCheckFinish(t) {
        this.IsFinish || (this.mie += t, t = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(this.Hte,
                this.Hte.ActorForwardProxy, this.jye), this.mie > MAX_ROTATION_TIME || this.jye
        .IsNearlyZero() || Math.abs(t) < ROTATION_ANGLE_TOLERANCE ? (this.jye.IsNearlyZero() ? this.Gco
                .DeepCopy(this.Hte.ActorRotationProxy) : MathUtils_1.MathUtils.LookRotationUpFirst(this.jye,
                    this.RTe, this.Gco), (t = this.oRe?.GetMeshTransform?.()) && (this.Hte.SetActorRotation(this
                        .Gco.ToUeRotator(), "[CharacterCustomActionComponent]", !1), this.Hte.ClearInput(),
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                        "[CustomAction][CustomTurnToTarget]", ["EntityId", this.Hte.Entity.Id], ["currentLoc",
                            this.Hte.ActorLocationProxy
                        ], ["targetLoc", this.Gsn.ActorLocationProxy], ["currentRot", t.GetRotation()], [
                            "targetRot", this.Gco
                        ]), this.oRe?.SetModelBuffer?.(t, this.aHg)), this.Finish(!0)) : (this.Hte
                .SetInputFacing(this.jye, !0), this.Hte.SetOverrideTurnSpeed(180)))
    }
}
exports.CustomSetActorRotation = CustomSetActorRotation;
class CustomPlayMontage extends CustomActionBase {
    constructor(t, i, s, o, e, h, n) {
        super(), this.ph_ = t, this.oRe = i, this.n8 = s, this.ac = o, this.LYo = e, this.DYo = h, this.Callback =
            n, this.hHg = -1
    }
    OnRunAction() {
        if (this.oRe) {
            var t = () => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                    "[CustomAction][CustomPlayMontage] 开始播放Montage", ["EntityId", this.oRe.Entity.Id], [
                        "path", this.n8
                    ]), this.LYo?.()
            };
            const s = this.ph_?.CurAnimState;
            var i = () => {
                this.CheckFinish(0) || (this.DYo?.(), this.Finish(!0), Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("Character", 42, "[CustomAction][CustomPlayMontage] Montage播放结束", ["EntityId",
                        this.oRe.Entity.Id
                    ]), this.ph_ && this.ph_?.SwitchAnimState({
                        TargetStateName: this.ph_.GetAnimStateName(s),
                        Context: "[CustomAction][CustomPlayMontage]切回之前的状态"
                    }))
            };
            this.ph_ ? (this.hHg = this.ph_.VolatileMontagePlayByLoad(2, this.n8, this.ac, t, i), Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Character", 42,
                    "[CustomAction][CustomPlayMontage] VolatileMontagePlayByLoad", ["EntityId", this.oRe.Entity
                        .Id
                    ])) : (this.hHg = PlayMontageUtils_1.PlayMontageUtils.LoadAndPlayMontage(this.oRe, this.n8,
                new PlayMontageUtils_1.PlayMontageConfig, t, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Character", 42, "[CustomAction][CustomPlayMontage] LoadAndPlayMontage", ["EntityId", this
                    .oRe.Entity.Id
                ])), this.hHg < 0 && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                "[CustomAction][CustomPlayMontage] LoadAndPlayMontage失败", ["EntityId", this.oRe.Entity.Id],
                ["path", this.n8]), this.Finish(!1))
        } else this.Finish(!1)
    }
    OnAbort() {
        this.hHg < 0 || (this.ph_ ? this.ph_.VolatileMontageStopByLoad(3, this.hHg, 0) : PlayMontageUtils_1
            .PlayMontageUtils.ClearAndStopMontage(this.hHg, this.oRe))
    }
}
exports.CustomPlayMontage = CustomPlayMontage;
class CustomWaitMontageEnd extends CustomActionBase {
    constructor(t, i, s, o, e) {
        super(), this.ph_ = t, this.oRe = i, this.gdp = s, this.fdp = o, this.Callback = e, this._rC = !1
    }
    OnRunAction() {
        if (this.oRe && this.ph_)
            if (this.fdp || this.gdp) {
                if (this.grC(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION)) {
                    if (this.gdp) {
                        const t = this.Cdp();
                        return void(t || this.Finish(!0))
                    }
                    if (this.fdp) {
                        const t = this.pdp();
                        return void(t || this.Finish(!0))
                    }
                }
                const t = this.vdp();
                t || this.Finish(!0)
            } else this.Finish(!0);
        else this.Finish(!1)
    }
    OnCheckFinish(t) {
        this.IsFinish || this.CrC()
    }
    OnFinish(t) {
        this._rC = !1, this.oRe?.MainAnimInstance?.OnMontageEnded.Clear()
    }
    vdp() {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                "[CustomAction][WaitMontageEnd] 等待播完当次循环后执行行为", ["EntityId", this.oRe.Entity.Id]), this.oRe
            ?.MainAnimInstance?.OnMontageEnded.Add(() => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                    "[CustomAction][WaitMontageEnd] WaitNextEndSection播完，Finish", ["EntityId", this.oRe
                        .Entity.Id
                    ]), this.Finish(!0)
            }), 0 < (this.ph_?.StopPerformMontage(2, {
                Method: 1
            }) ?? 0)
    }
    Cdp() {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                "[CustomAction][WaitMontageEnd] 等待播完当前End片段后执行行为", ["EntityId", this.oRe.Entity.Id]), this.oRe
            ?.MainAnimInstance?.OnMontageEnded.Add(() => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                    "[CustomAction][WaitMontageEnd] WaitLoopToEnd播完End，Finish", ["EntityId", this.oRe.Entity
                        .Id
                    ]), this.Finish(!0)
            }), 0 < (this.ph_?.StopPerformMontage(2, {
                Method: 4
            }) ?? 0)
    }
    pdp() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
            "[CustomAction][WaitMontageEnd] 等待播完当前Loop片段后执行行为", ["EntityId", this.oRe.Entity.Id]);
        var t = this.ph_?.StopPerformMontage(2, {
            Method: 4
        });
        return !(!t || t <= 0) && (this._rC = !0)
    }
    CrC() {
        var t, i;
        this._rC && ((t = this.oRe?.MainAnimInstance) && (i = t.GetCurrentActiveMontage()) && t.Montage_IsPlaying(
            i) ? t.Montage_GetCurrentSection(i)
            .op_Equality(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION) || (Log_1.Log.CheckDebug() &&
                Log_1.Log.Debug("Character", 42, "[CustomAction][WaitMontageEnd] Loop播完了已进入End，Finish", [
                    "EntityId", this.oRe.Entity.Id
                ]), this.Finish(!0)) : this.Finish(!0))
    }
    grC(t) {
        var i = this.oRe?.MainAnimInstance,
            s = i?.GetCurrentActiveMontage();
        return (i?.Montage_GetCurrentSection(s))
            ?.op_Equality(t) ?? !1
    }
}
exports.CustomWaitMontageEnd = CustomWaitMontageEnd;
class CustomSetPlayerControl extends CustomActionBase {
    constructor(t, i, s, o, e, h, n, r) {
        super(), this.h6g = t, this.pLe = i, this.Hte = s, this.cBe = o, this.mBe = e, this.Nce = h, this.Lie = n,
            this.Callback = r
    }
    OnRunAction() {
        var t = this.h6g ? this.IBe() : this.TBe();
        this.Finish(t)
    }
    TBe() {
        return this.Nce?.ClearMoveVectorCache(), this.Nce?.SetActive(!0), this.gBe(!1), ControllerHolder_1
            .ControllerHolder.InputDistributeController.RefreshInputTag(), Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Character", 42, "[CustomAction][SetPlayerControl] RegainActivity", ["EntityId", this.Hte?.Entity
                .Id
            ]), !0
    }
    IBe() {
        return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ForceReleaseInput, this.pLe), !(!this.mBe ||
            !this.Hte || (this.mBe.DirectionState === CharacterUnifiedStateTypes_1.ECharDirectionState
                .AimDirection ? this.mBe.ExitAimStatus() : this.mBe.SetDirectionState(this.mBe.DirectionState),
                this.cBe && this.cBe.CurrentSkill && this.cBe.EndOwnerAndFollowSkills(), this.Hte.ClearInput(),
                this.Nce?.ClearMoveVectorCache(), this.Nce?.SetActive(!1), this.gBe(!0), ControllerHolder_1
                .ControllerHolder.InputDistributeController.RefreshInputTag(), Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("Character", 42, "[CustomAction][SetPlayerControl] StopActivity", ["EntityId", this
                    .Hte?.Entity.Id
                ]), 0))
    }
    gBe(t) {
        if (t)
            for (const i of playerInputLimitTagList) this.Lie?.AddTag(i);
        else
            for (const s of playerInputLimitTagList) this.Lie?.RemoveTag(s)
    }
}
exports.CustomSetPlayerControl = CustomSetPlayerControl;
let CharacterCustomActionComponent = class CharacterCustomActionComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.pLe = "[CharacterCustomActionComponent] Input Limited Action", this.Hte =
            void 0, this.Gce = void 0, this.oRe = void 0, this.cBe = void 0, this.mBe = void 0, this.Nce =
            void 0, this.Lie = void 0, this.Vwm = new Queue_1.Queue
    }
    OnStart() {
        return this.Hte = this.Entity.CheckGetComponent(3), this.oRe = this.Entity.GetComponent(191), this.Gce =
            this.Entity.GetComponent(192), this.cBe = this.Entity.GetComponent(45), this.mBe = this.Entity
            .GetComponent(189), this.Nce = this.Entity.GetComponent(69), this.Lie = this.Entity.GetComponent(
                221), !0
    }
    OnTick(t) {
        for (; !this.Vwm.Empty;) {
            var i = this.Vwm.Front;
            if (i)
                if (i.CheckStart() || i.RunAction(), !i.CheckFinish(t)) break;
            this.Vwm.Pop()
        }
    }
    AbortAllAction(t) {
        for (; !this.Vwm.Empty;) {
            var i = this.Vwm.Front;
            i ? (i.CheckStart() || i.RunAction(), i.Abort(t), this.Vwm.Pop()) : this.Vwm.Pop()
        }
    }
    OnEnd() {
        return !0
    }
    AddCustomMoveToLocation(t, i, s) {
        this.Gce && this.oRe && (t = Vector_1.Vector.Create(t), t = new CustomMoveToLocation(this.Gce, this.oRe,
            t, i, s), this.Vwm.Push(t))
    }
    AddCustomSetCollision(t, i, s) {
        this.Hte && (t = new CustomSetCollision(this.Hte, t, i, s), this.Vwm.Push(t))
    }
    AddCustomSetTurnToTarget(t, i = 0, s = 0, o, e) {
        this.Hte && this.oRe && (t = new CustomSetActorRotation(this.Hte, t, this.oRe, i, s, o, e), this.Vwm
            .Push(t))
    }
    AddCustomPlayMontage(t, i, s = void 0, o = void 0, e) {
        var h;
        this.oRe && (i = (i = i ? AbpMontageDataById_1.configAbpMontageDataById.GetConfig(i) : void 0) && 0 < i
            .InitState.length ? {
                InitStateName: i.InitState
            } : void 0, h = this.Entity.GetComponent(51), h = new CustomPlayMontage(h, this.oRe, t, i, s, o,
                e), this.Vwm.Push(h))
    }
    AddCustomSetPlayerControl(t, i) {
        t = new CustomSetPlayerControl(t, this.pLe, this.Hte, this.cBe, this.mBe, this.Nce, this.Lie, i);
        this.Vwm.Push(t)
    }
    AddCustomWaitMontageEnd(t, i, s) {
        var o = this.Entity.GetComponent(51);
        this.oRe && o && (o = new CustomWaitMontageEnd(o, this.oRe, t, i, s), this.Vwm.Push(o))
    }
};
CharacterCustomActionComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(32)],
    CharacterCustomActionComponent), exports.CharacterCustomActionComponent = CharacterCustomActionComponent;
//# sourceMappingURL=CharacterCustomActionComponent.js.map
