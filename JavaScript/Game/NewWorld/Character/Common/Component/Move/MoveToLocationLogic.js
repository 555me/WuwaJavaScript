"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoveToPointConfig = exports.MoveToLocation = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine"),
    TickProcessSystem_1 = require("../../../../../../Core/Tick/TickProcessSystem"),
    MathCommon_1 = require("../../../../../../Core/Utils/Math/MathCommon"),
    Quat_1 = require("../../../../../../Core/Utils/Math/Quat"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    AiContollerLibrary_1 = require("../../../../../AI/Controller/AiContollerLibrary"),
    GlobalData_1 = require("../../../../../GlobalData"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../../../Utils/GravityUtils"),
    CharacterUnifiedStateTypes_1 = require("../Abilities/CharacterUnifiedStateTypes"),
    MoveToLocationController_1 = require("./MoveToLocationController"),
    MOVE_STATE_CHANGE_SECOND = 1,
    END_DISTANCE = 30,
    DEFAULT_TURN_SPEED = 360,
    RESET_LOCATION_TOLERANCE = 10,
    PER_TICK_MIN_MOVE_SPEED = 30;
class MoveToLocation {
    constructor() {
        this.Jh = void 0, this.Hte = void 0, this.oRe = void 0, this.mBe = void 0, this.mie =
            MOVE_STATE_CHANGE_SECOND, this.nRi = -0, this.WJo = Vector_1.Vector.Create(), this.c6a = Vector_1.Vector
            .Create(), this.wDe = 0, this.KJo = Vector_1.Vector.Create(0, 0, 0), this.aqn = Vector_1.Vector.Create(
                0, 0, 0), this.hqn = void 0, this.lqn = Vector_1.Vector.Create(0, 0, 0), this.dJo = 0, this.B$a = 0,
            this._qn = void 0
    }
    GetCurrentMoveToLocation() {
        return this.hqn?.Position ?? void 0
    }
    UpdateConfigMoveState(t) {
        this.hqn && (this.hqn.MoveState = t)
    }
    GetLastMoveToLocation() {
        let t = this.hqn?.Position;
        return (t = this.hqn?.NextMovePointConfig?.Empty ? t : this.hqn?.NextMovePointConfig?.Get(this.hqn
            .NextMovePointConfig.Size - 1)) ?? void 0
    }
    GetCurrentDistance() {
        if (this.hqn?.HasNextPoint()) {
            var t = this.GetLastMoveToLocation();
            if (t) return this.hqn.IsFly ? Vector_1.Vector.Dist(this.Hte.ActorLocationProxy, t) : Vector_1.Vector
                .Dist2D(this.Hte.ActorLocationProxy, t)
        }
        return this.nRi
    }
    Init(t) {
        this.Jh = t, this.Hte = this.Jh.GetComponent(3), this.mBe = this.Jh.GetComponent(114), this.oRe = this.Jh
            .GetComponent(191), this.wDe = this.Hte.CreatureData.GetPbDataId()
    }
    SetMoveToLocation(t) {
        return !!t && (this.ht(), this.uqn(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "开始移动。", [
            "PbDataId", this.Hte.CreatureData.GetPbDataId()
        ], ["EntityId", this.Hte.Entity.Id], ["Config", t], ["CollisionEnable", this.Hte
            .DisableCollisionHandle?.Empty
        ]), !0)
    }
    UpdateMove(t) {
        var i;
        this.hqn && (MoveToLocationController_1.MoveToLocationController.DebugDraw && GlobalData_1.GlobalData
            .IsPlayInEditor && this.IJo(), this.mie += t, this.mie > MOVE_STATE_CHANGE_SECOND && (this.mie = 0,
                this.yJo()), !(i = this.UpdateMoveToDirection()) && 0 === this.B$a && this.fh0(t) ? this.B$a =
            TickProcessSystem_1.TickProcessSystem.RegisterOnceTickProcess(0, !0, () => {
                this.B$a = 0, this.ResetPullbackLocation()
            }) : i ? (!this.cqn() || this.hqn.ResetCondition && !this.hqn.ResetCondition() || this.mqn(t), this
                .MoveEnd(1)) : this.hqn.ReturnTimeoutFailed && t > MathCommon_1.MathCommon.KindaSmallNumber &&
            this.UJo(t))
    }
    ResetPullbackLocation() {
        this.B$a || (this.hqn.UpdateTargetPosition(), this.KJo.DeepCopy(this.hqn.Position), this.mqn(.001 * Time_1
            .Time.DeltaTime), this.MoveEnd(1))
    }
    Dispose() {
        this.StopMove()
    }
    UJo(t) {
        Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte, this.Hte.ActorLocationProxy, this
            .Hte.LastActorLocation)) / t > PER_TICK_MIN_MOVE_SPEED ? this.dJo = this.hqn.ReturnTimeoutFailed : (
            this.dJo -= t, this.dJo <= 0 && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42,
                "检测到移动行为不符合预期,持续卡住超时,返回移动失败", ["PbDataId", this.wDe], ["EntityId", this.Jh.Id], ["超时时限",
                    this.hqn.ReturnTimeoutFailed
                ]), this.MoveEnd(2)))
    }
    UpdateMoveToDirection() {
        var t;
        return this.ezo(), !!this.tzo() || (this.WJo.Normalize(), this.mBe && this.mBe.PositionState ===
            CharacterUnifiedStateTypes_1.ECharPositionState.Climb ? (MoveToLocation.jJo.DeepCopy(this.Hte
                    .ActorQuatProxy), MoveToLocation.jJo.Inverse(MoveToLocation.jJo), MoveToLocation.jJo
                .RotateVector(this.WJo, this.WJo), t = this.WJo.X, this.WJo.X = this.WJo.Z, this.WJo.Z = t, this
                .Hte.SetInputDirect(this.WJo)) : (t = this.hqn.TurnSpeed * (this.Jh?.GetTickInterval() ?? 1),
                this.Hte.SetOverrideTurnSpeed(t), !this.mBe || this.mBe.MoveState !==
                CharacterUnifiedStateTypes_1.ECharMoveState.Walk || this.hqn?.IsForward ? (AiContollerLibrary_1
                    .AiControllerLibrary.TurnToDirect(this.Hte, this.WJo, t, this.hqn.IsFly), this.Hte
                    .SetInputDirect(this.Hte.ActorForwardProxy)) : (this.hqn.FaceToPosition && (MoveToLocation
                        .sqn.DeepCopy(this.hqn.FaceToPosition), MoveToLocation.sqn.SubtractionEqual(this.Hte
                            .ActorLocationProxy)), AiContollerLibrary_1.AiControllerLibrary
                    .InputNearestDirection(this.Hte, this.WJo, MoveToLocation.jJo, MoveToLocation.RTe, this.hqn
                        .TurnSpeed, this.hqn.UseNearestDirection, this.hqn.FaceToPosition ? MoveToLocation.sqn :
                        void 0))), !1)
    }
    StopMove(t) {
        this.hqn && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "StopMove ClearInput", ["PbDataId", this
                .wDe
            ], ["EntityId", this.Jh.Id], ["Context", t]), this.ht(), this.Hte.ClearInput(), this.hqn?.Clear(),
            this.hqn = void 0)
    }
    MoveEnd(t) {
        var i = this.hqn?.HasNextPoint() ?? !1,
            o = this.hqn?.UpdateNextPoint();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "MoveEnd", ["PbDataId", this.wDe], ["EntityId", this.Jh
            ?.Id
        ], ["State", t], ["HasNextPointBefore", i], ["AdvanceToNextPoint", o ?? !1], ["Target", this.hqn
            ?.Position
        ], ["Current", this.Hte?.ActorLocationProxy]), 1 === t && o ? (this.dJo = this.hqn.ReturnTimeoutFailed,
            this.HAl()) : (this.hqn?.RunCallbackList(t), this.ht(), this.StopMove(), this.hqn?.Clear(), this
            .hqn = void 0)
    }
    uqn(t) {
        this.aqn.DeepCopy(this.Hte.ActorLocationProxy), t instanceof MoveToPointConfig ? this.hqn = t : this.hqn ?
            this.hqn.DeepCopy(t) : this.hqn = new MoveToPointConfig(t, this.lqn), this.dJo = this.hqn
            .ReturnTimeoutFailed
    }
    ht() {
        this.dJo = 0, this.aqn.Reset(), this.KJo.Reset()
    }
    ezo() {
        var t;
        this.hqn.UpdateTargetPosition() && this.aqn.DeepCopy(this.Hte.ActorLocationProxy), this.WJo.DeepCopy(this
                .hqn.Position), this.WJo.SubtractionEqual(this.Hte.ActorLocationProxy), this.c6a.DeepCopy(this.WJo),
            this.mBe?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Climb ? (MoveToLocation.jye
                .DeepCopy(this.WJo), t = MoveToLocation.jye.DotProduct(this.Hte.ActorForwardProxy), MoveToLocation
                .jye.DeepCopy(this.Hte.ActorForwardProxy), MoveToLocation.jye.MultiplyEqual(t), MoveToLocation.jye
                .UnaryNegation(MoveToLocation.jye), MoveToLocation.jye.AdditionEqual(this.WJo), this.WJo.DeepCopy(
                    MoveToLocation.jye)) : this.hqn.IsFly || GravityUtils_1.GravityUtils.SetZnInGravityForActor(this
                .Hte, this.WJo, 0), this.nRi = this.hqn.IsFly ? this.c6a.Size() : Math.sqrt(GravityUtils_1
                .GravityUtils.GetPlanarSizeSquared2dForActor(this.Hte, this.c6a))
    }
    tzo() {
        if (this.nRi <= this.hqn.Distance) return !0;
        this.hqn.Position.Subtraction(this.aqn, MoveToLocation.jye), GravityUtils_1.GravityUtils
            .SetZnInGravityForActor(this.Hte, MoveToLocation.jye, 0), MoveToLocation.RTe.DeepCopy(this.c6a),
            GravityUtils_1.GravityUtils.SetZnInGravityForActor(this.Hte, MoveToLocation.RTe, 0);
        var t = MoveToLocation.RTe.DotProduct(MoveToLocation.jye);
        return t < 0 && (this.dqn(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 42, "经过了目标位置", ["PbDataId",
            this.wDe
        ], ["EntityId", this.Jh.Id], ["distance", this.nRi], ["dotProduct", t]), t < 0
    }
    yJo() {
        var t, i = this.Jh.GetComponent(50);
        i && (t = this.hqn.MoveSpeed, this.hqn.IsFly ? (this.Hte?.Actor.KuroSetMovementMode({
            Mode: 5,
            Context: "[MoveToLocation.UpdateMoveStateAndSpeed]"
        }), t && i.SetMaxSpeed(t)) : (t && i.SetMaxSpeed(t), (i = this.hqn.MoveState) &&
            CharacterUnifiedStateTypes_1.legalMoveStates.get(this.mBe.PositionState)
            .has(i) && this.mBe.SetMoveState(i)))
    }
    dqn() {
        this.hqn.UpdateTargetPosition(), this.KJo.DeepCopy(this.hqn.Position), Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("AI", 42, "经过目标位置，更新拉回点记录", ["PbDataId", this.wDe], ["EntityId", this.Jh.Id], ["LastPatrolPoint",
                this.KJo
            ], ["CurrentPoint", this.Hte.ActorLocationProxy])
    }
    mqn(t) {
        var i;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "Reset目标位置", ["PbDataId", this.wDe], ["EntityId", this
                    .Jh.Id
                ], ["deltaSeconds", t], ["LastPatrolPoint", this.KJo], ["CurrentPoint", this.Hte
                .ActorLocationProxy], ["Distance", Vector_1.Vector.Dist2D(this.KJo, this.Hte.ActorLocationProxy)]),
            this.oRe?.MainAnimInstance?.ConsumeExtractedRootMotion(1), this.Hte.ClearInput(), this.oRe && 1 < this
            .Jh.GetTickInterval() ? (i = this.oRe.GetMeshTransform(), this.rzo(), this.oRe.SetModelBuffer(i, t *
                CommonDefine_1.MILLIONSECOND_PER_SECOND * ModelManager_1.ModelManager.CharacterModel
                .InverseSelfCenteredTimeDilation)) : this.rzo(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
                "Reset目标位置结束", ["PbDataId", this.wDe], ["EntityId", this.Jh.Id], ["ActorLocation", this.Hte
                    .ActorLocationProxy
                ], ["Distance", Vector_1.Vector.Dist2D(this.KJo, this.Hte.ActorLocationProxy)]), this.KJo.Set(0, 0,
                0)
    }
    rzo() {
        this.hqn.IsFly ? this.Hte.SetActorLocation(this.KJo.ToUeVector(), "拉回目标点设置坐标", !1) : this.Hte
            .FixBornLocation("拉回目标点地面修正", !0, this.KJo, !1, !0) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42,
                "未能检测到地面，没设置拉回目标点", ["EntityId", this.Jh.Id], ["PbDataId", this.Hte.CreatureData.GetPbDataId()], [
                    "LastPatrolPoint", this.KJo
                ], ["ActorLocation", this.Hte.ActorLocationProxy])
    }
    cqn() {
        return !(this.KJo.Size() < 1 || GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte, this.KJo,
            this.Hte.ActorLocationProxy) < MathUtils_1.MathUtils.Square(this.hqn.Distance +
            RESET_LOCATION_TOLERANCE) && (this.KJo.Set(0, 0, 0), 1))
    }
    HAl() {
        MoveToLocation.jye.DeepCopy(this.hqn.Position), MoveToLocation.jye.SubtractionEqual(this.Hte
                .ActorLocationProxy), this.hqn?.IsFly || GravityUtils_1.GravityUtils.SetZnInGravityForActor(this
                .Hte, MoveToLocation.jye, 0), MoveToLocation.jye.Normalize(), this.Hte?.ClearInput(), this.Hte
            ?.SetInputDirect(MoveToLocation.jye);
        var t = this.Hte.ActorVelocityProxy.Size();
        MoveToLocation.jye.MultiplyEqual(t), this.Hte.ActorVelocityProxy.Set(MoveToLocation.jye.X, MoveToLocation
            .jye.Y, MoveToLocation.jye.Z)
    }
    fh0(t) {
        var i, o, s = this.hqn;
        return !(!s?.ForceResetOnLargeDelta || !s.ReferencePosition || 1 <= this.KJo.Size() || this.nRi <= s
            .Distance + RESET_LOCATION_TOLERANCE || (i = this.Jh?.GetTickInterval() ?? 1) <= 1 && t < .18 || (
                o = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte, this.Hte
                    .ActorLocationProxy, this.Hte.LastActorLocation))) < s.LargeDeltaResetMinMove || (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("AI", 42, "[MoveToLocation] ForceResetForLargeDelta", [
                    "PbDataId", this.wDe
                ], ["EntityId", this.Jh.Id], ["deltaSeconds", t], ["TickInterval", i], ["MovedDist", o], [
                    "CurrentDistance", this.nRi
                ], ["TargetLocation", s.Position], ["ActorLocation", this.Hte.ActorLocationProxy], [
                    "LastActorLocation", this.Hte.LastActorLocation
                ]), 0))
    }
    IJo() {
        if (this.hqn && GlobalData_1.GlobalData.IsPlayInEditor) {
            this._qn || (this._qn = new UE.LinearColor(.5 < Math.random() ? 0 : 1, .5 < Math.random() ? 0 : 1, .5 <
                Math.random() ? 0 : 1, 0));
            var i = this.hqn;
            if (UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, this.Hte.ActorLocation, 30,
                    10, this._qn), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, this.hqn
                    .Position.ToUeVector(), 30, 10, this._qn), i.NextMovePointConfig)
                for (let t = 0; t < i.NextMovePointConfig.Size; t++) UE.KismetSystemLibrary.D_DrawDebugSphere(
                    GlobalData_1.GlobalData.World, i.NextMovePointConfig.Get(t)
                    .ToUeVector(), 30, 10, this._qn)
        }
    }
}(exports.MoveToLocation = MoveToLocation)
.jye = Vector_1.Vector.Create(), MoveToLocation.RTe = Vector_1.Vector.Create(), MoveToLocation.sqn = Vector_1.Vector
    .Create(), MoveToLocation.jJo = Quat_1.Quat.Create();
class MoveToPointConfig {
    constructor(t, i) {
        this.Cqn = void 0, this.ReferencePosition = void 0, this.IsFly = !1, this.IsForward = !1, this
            .ReturnTimeoutFailed = 0, this.Distance = MoveToPointConfig.DefaultDistance, this.TurnSpeed =
            MoveToPointConfig.DefaultTurnSpeed, this.MoveState = void 0, this.UseNearestDirection = !1, this
            .MoveSpeed = void 0, this.NextMovePointConfig = void 0, this.FaceToPosition = void 0, this
            .ResetCondition = void 0, this.CallbackList = void 0, this.ForceResetOnLargeDelta = !1, this
            .LargeDeltaResetMinMove = 120, this.Cqn = i || Vector_1.Vector.Create(), this.Cqn.DeepCopy(t.Position),
            this.NextMovePointConfig = t.NextMovePointConfig ?? void 0, this.Distance = t.Distance ??
            MoveToPointConfig.DefaultDistance, this.TurnSpeed = t.TurnSpeed ?? MoveToPointConfig.DefaultTurnSpeed,
            this.MoveState = t.MoveState ?? void 0, this.IsFly = t.IsFly ?? !1, this.IsForward = t.IsForward ?? !1,
            this.ReturnTimeoutFailed = t.ReturnTimeoutFailed ?? 0, this.UseNearestDirection = t
            .UseNearestDirection ?? !1, this.MoveSpeed = t.MoveSpeed ?? void 0, this.FaceToPosition = t
            .FaceToPosition ?? void 0, this.CallbackList = [], t.CallbackList && 0 < t.CallbackList.length && this
            .CallbackList.push(...t.CallbackList), t.ResetCondition && (this.ResetCondition = t.ResetCondition), t
            .ReferencePosition && (this.ReferencePosition = t.ReferencePosition), this.ForceResetOnLargeDelta = t
            .ForceResetOnLargeDelta ?? !1, this.LargeDeltaResetMinMove = t.LargeDeltaResetMinMove ?? 120
    }
    get Position() {
        return this.Cqn
    }
    UpdateTargetPosition() {
        return !(!this.ReferencePosition || this.HasNextPoint() || (this.Cqn.DeepCopy(this.ReferencePosition()), 0))
    }
    DeepCopy(t) {
        this.Cqn.DeepCopy(t.Position), this.Distance = t.Distance ?? MoveToPointConfig.DefaultDistance, this
            .TurnSpeed = t.TurnSpeed ?? MoveToPointConfig.DefaultTurnSpeed, this.MoveState = t.MoveState ?? void 0,
            this.IsFly = t.IsFly ?? !1, this.IsForward = t.IsForward ?? !1, this.ReturnTimeoutFailed = t
            .ReturnTimeoutFailed ?? 0, this.UseNearestDirection = t.UseNearestDirection ?? !1, this.MoveSpeed = t
            .MoveSpeed, this.FaceToPosition = t.FaceToPosition, this.CallbackList = t.CallbackList, this
            .ResetCondition = t.ResetCondition, this.ReferencePosition = t.ReferencePosition, this
            .NextMovePointConfig = t.NextMovePointConfig, this.ForceResetOnLargeDelta = t.ForceResetOnLargeDelta ??
            !1, this.LargeDeltaResetMinMove = t.LargeDeltaResetMinMove ?? 120
    }
    RunCallbackList(t) {
        if (this.CallbackList && 0 !== this.CallbackList.length)
            for (const i of this.CallbackList) i && i(t)
    }
    Clear() {
        this.CallbackList && (this.CallbackList.length = 0), this.ResetCondition = void 0, this
            .NextMovePointConfig = void 0
    }
    UpdateNextPoint() {
        var t;
        return !(!this.NextMovePointConfig || this.NextMovePointConfig.Empty || (t = this.NextMovePointConfig.Pop(),
            this.Cqn.DeepCopy(t), 0))
    }
    HasNextPoint() {
        return (this.NextMovePointConfig && !this.NextMovePointConfig.Empty) ?? !1
    }
}(exports.MoveToPointConfig = MoveToPointConfig)
.DefaultDistance = END_DISTANCE, MoveToPointConfig.DefaultTurnSpeed = DEFAULT_TURN_SPEED;
//# sourceMappingURL=MoveToLocationLogic.js.map
