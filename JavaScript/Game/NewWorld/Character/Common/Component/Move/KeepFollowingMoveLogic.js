"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KeepFollowingMoveLogic = exports.KeepFollowingParams = exports.FollowingMoveParams = exports.FollowingRotatorParams = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    Transform_1 = require("../../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../../Core/Utils/TraceElementCommon"),
    AiContollerLibrary_1 = require("../../../../../AI/Controller/AiContollerLibrary"),
    GlobalData_1 = require("../../../../../GlobalData"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    BattleUiDefine_1 = require("../../../../../Module/BattleUi/BattleUiDefine"),
    ColorUtils_1 = require("../../../../../Utils/ColorUtils"),
    GravityUtils_1 = require("../../../../../Utils/GravityUtils"),
    CharacterUnifiedStateTypes_1 = require("../Abilities/CharacterUnifiedStateTypes"),
    DEBUG_RADIUS = 20,
    DEBUG_SEGMENTS = 10,
    ASYNC_INTERVAL = 5,
    ASYNC_RATIO = .01,
    DETECT_HEIGHT = 2,
    PROFILE_KEY = "KeepFollowing",
    CHECK_DIRECTION_ANGLE = 40,
    checkDirectionList = [0, 1, 2, 3, 4, -1],
    MIN_ANGLE = 5,
    STAND_TOLERANCE_RATE = .4,
    COMPENSATE_TOLERANCE_DISTANCE = 5,
    ANGLE_DIRECTION_TOLERANCE = 45,
    DECELERATION_SPEED_RATE = -5,
    ROTATION_STOP_DELAY_STAND = 200,
    MIN_MOVE_SPEED_RATE = .3,
    DEFAULT_WALK_SPEED = 100,
    DEFAULT_RUN_SPEED = 400,
    MODEL_BUFFER_TIME = 100,
    STAND_CHECK_TIME = 800;
class FollowingRotatorParams {
    constructor(t) {
        this.RotatorSpeed = 360, this.ToleranceRotatorAngle = 10, this.MaxRotatorDuration = 400, t && (this.ToleranceRotatorAngle = t.转向角度容差, this.MaxRotatorDuration = t.最大转向持续时间, this.RotatorSpeed = t.转向速度)
    }
}
exports.FollowingRotatorParams = FollowingRotatorParams;
class FollowingMoveParams {
    constructor(i) {
        if (this.KeepStandDistance = 10, this.WalkRunDivideSpeed = 250, this.WalkRunDivideFloat = 30, this.ChangeSpeedAcceleration = 20, this.ToleranceDistance = 20, this.EnableCompensate = !0, this.CompensateDistance = 50, this.CompensateDistanceSquared = 2500, this.CompensateSpeed = 600, this.EnableTimeOutTeleport = !0, this.IllegalDistance = 500, this.TimeOutDuration = 3e3, this.WalkOffsetLocation = {
                X: 0,
                Y: 60
            }, this.RunOffsetLocation = {
                X: 0,
                Y: 80
            }, this.FollowingSpeedRange = {
                X: 50,
                Y: 600
            }, this.MinFollowingSpeed = 50 * MIN_MOVE_SPEED_RATE, this.HeightDifference = 30, this.ObstacleTime = 2e3, this.TeleportEffectBuffId = [], this.WalkOffsetDistance = 0, this.RunOffsetDistance = 0, i) {
            this.KeepStandDistance = i.保持站立距离, this.WalkRunDivideSpeed = i.走跑状态分界速度, this.WalkRunDivideFloat = i.走跑分界速度浮动, this.ChangeSpeedAcceleration = i.变速加速度, this.ToleranceDistance = i.跟随距离容差, this.WalkOffsetLocation = i.步行跟随方位向量, this.RunOffsetLocation = i.跑步跟随方位向量, this.FollowingSpeedRange = i.跟随变速范围, this.EnableCompensate = i.是否启用位移修正, this.CompensateDistance = i.位移修正距离, this.CompensateSpeed = i.位移修正速度, this.EnableTimeOutTeleport = i.是否启用超时传送, this.IllegalDistance = i.异常距离, this.TimeOutDuration = i.超时时间, this.HeightDifference = i.高低差允许范围, this.ObstacleTime = i.被阻挡触发传送时间;
            for (let t = 0; t < i.传送特效buffID.Num(); t++) {
                var s = i.传送特效buffID.Get(t);
                s && !this.TeleportEffectBuffId.includes(s) && this.TeleportEffectBuffId.push(s)
            }
            this.WalkOffsetDistance = Math.sqrt(this.WalkOffsetLocation.X * this.WalkOffsetLocation.X + this.WalkOffsetLocation.Y * this.WalkOffsetLocation.Y), this.RunOffsetDistance = Math.sqrt(this.RunOffsetLocation.X * this.RunOffsetLocation.X + this.RunOffsetLocation.Y * this.RunOffsetLocation.Y), this.CompensateDistanceSquared = this.CompensateDistance * this.CompensateDistance, this.MinFollowingSpeed = this.FollowingSpeedRange.X * MIN_MOVE_SPEED_RATE
        }
    }
}
exports.FollowingMoveParams = FollowingMoveParams;
class KeepFollowingParams {
    constructor(t, i) {
        this.DebugDraw = !1, this.Leader = void 0, this.HandType = void 0, this.FollowingOnce = !1, this.Callback = void 0, this.N5u = void 0, this.V5u = void 0, this.Leader = t, this.HandType = i
    }
    InitWithDataAsset(t) {
        this.DebugDraw = t.DebugDraw, this.N5u = new FollowingMoveParams(t), this.V5u = new FollowingRotatorParams(t)
    }
    InitWithParams(t, i, s) {
        this.DebugDraw = s ?? !1, this.N5u = t, this.V5u = i
    }
    get MoveParams() {
        return this.N5u || (this.N5u = new FollowingMoveParams), this.N5u
    }
    get RotatorParams() {
        return this.V5u || (this.V5u = new FollowingRotatorParams), this.V5u
    }
}
exports.KeepFollowingParams = KeepFollowingParams;
class KeepFollowingMoveLogic {
    constructor() {
        this.cz = Vector_1.Vector.Create(), this.fz = Vector_1.Vector.Create(), this.pz = Vector_1.Vector.Create(), this.tdc = Vector_1.Vector.Create(), this.jye = Vector_1.Vector.Create(), this.RTe = Vector_1.Vector.Create(), this.Jh = void 0, this.Hte = void 0, this.Gce = void 0, this.oRe = void 0, this.rJo = void 0, this.j5u = !1, this.H5u = void 0, this.$5u = !1, this.aO1 = !1, this.fKu = ASYNC_INTERVAL, this.CapsuleHeight = 0, this.W5u = !1, this.lJo = 0, this.K5u = 0, this.X5u = Vector_1.Vector.Create(), this.gKu = void 0, this.CKu = void 0, this.Y5u = !1, this.J5u = 0, this.Z5u = CharacterUnifiedStateTypes_1.ECharMoveState.Walk, this.e6u = CharacterUnifiedStateTypes_1.ECharMoveState.Walk, this.t6u = 0, this.qad = 0, this.JQd = 0, this.kud = 0, this.xgd = Vector_1.Vector.Create(), this.ZQd = !1
    }
    Init(t) {
        this.Jh = t, this.Hte = this.Jh.GetComponent(3), this.rJo = this.Jh.GetComponent(109), this.Gce = this.Jh.GetComponent(46), this.oRe = this.Jh.GetComponent(186);
        t = this.Hte?.CreatureData.GetEntityType();
        this.aO1 = t === Protocol_1.Aki.Protocol.kks.Proto_Player || t === Protocol_1.Aki.Protocol.kks.Proto_Npc, this.CapsuleHeight = 2 * (this.Hte.ScaledHalfHeight - this.Hte.ScaledRadius)
    }
    UpdateMove(t) {
        this.j5u && (this.$5u && !this.W5u ? this.MoveEnd(1) : (this.aO1 && (this.fKu < 0 ? (this.Gce?.MoveController.PushMoveInfo(), this.fKu = ASYNC_INTERVAL) : this.fKu -= t * Math.max(1, this.J5u * ASYNC_RATIO)), this.W5u && this.i6u(t), this.Gad(t)))
    }
    IsMoving() {
        return this.j5u
    }
    MoveEnd(t) {
        var i = this.H5u?.Callback;
        this.StopMove(), i?.(t)
    }
    StopMove() {
        this.$5u = !1, this.j5u = !1, this.H5u = void 0, this.o6u(), this.n6u(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[KeepFollowing] 退出跟随", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()])
    }
    Dispose() {
        this.StopMove()
    }
    StartKeepFollowing(t) {
        this.Gce?.MoveController.StopMove(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[KeepFollowing] 开始跟随", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()]), this.j5u = !0, this.H5u = t
    }
    StartKeepFollowingWithDataAssetPath(t, i, s, e = !1, h, o = void 0) {
        var r = ResourceSystem_1.ResourceSystem.Load(i, UE.BP_KeepFollowingConfig_C);
        r?.IsValid() ? this.StartKeepFollowingWithDataAsset(t, r, s, e, h, o) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42, "[KeepFollowing] 获取跟随参数DA失败，取消跟随", ["DaPath", i], ["PbDataId", this.Hte?.CreatureData.GetPbDataId()])
    }
    StartKeepFollowingWithDataAsset(t, i, s, e = !1, h, o = void 0) {
        t = KeepFollowingMoveLogic.GetKeepFollowingParams(t, i, s);
        t.FollowingOnce = e, t.Callback = h, o && (t.MoveParams.WalkOffsetLocation = o, t.MoveParams.RunOffsetLocation = o), this.StartKeepFollowing(t)
    }
    s6u(t, i, s, e, h) {
        this.W5u && this.n6u(), this.X5u.DeepCopy(t), this.X5u.Normalize();
        var o, r, t = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(this.Hte, this.Hte.ActorForwardProxy, this.X5u);
        Math.abs(t) < Math.max(MIN_ANGLE, this.H5u.RotatorParams.ToleranceRotatorAngle) || (this.jye.DeepCopy(i), this.jye.SubtractionEqual(this.Hte.ActorLocationProxy), i = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(this.Hte, this.Hte.ActorForwardProxy, this.jye), Math.abs(i) > ANGLE_DIRECTION_TOLERANCE ? (o = this.jye.DotProduct(this.X5u), this.jye.CrossProduct(this.Hte.ActorForwardProxy, this.RTe), r = this.RTe.DotProduct(this.Hte.ActorUpProxy), this.K5u = r < 0 ? 1 : -1, this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[KeepFollowing] 移动转向findRotator", ["Clockwise", this.K5u], ["cross", r], ["dot", o])) : this.K5u = 0, r = 0 < this.K5u * t ? 360 - t * this.K5u : t, Math.abs(r) < 90 && (this.K5u = 0), this.lJo = Math.max(s, Math.abs(r) / (.001 * this.H5u.RotatorParams.MaxRotatorDuration)), this.W5u = !0, this.gKu = h, this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[KeepFollowing] 设置移动转向", ["Context", e], ["rotSpeed", this.lJo], ["angle", t], ["faceAngle", i], ["resultAngle", r]))
    }
    i6u(i) {
        if (this.Hte) {
            var s = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(this.Hte, this.Hte.ActorForwardProxy, this.X5u);
            !(this.X5u.IsNearlyZero() || Math.abs(s) < Math.max(MIN_ANGLE, this.H5u.RotatorParams.ToleranceRotatorAngle) || this.gKu?.()) || this.CKu && TimerSystem_1.TimerSystem.Has(this.CKu) || (this.CKu = TimerSystem_1.TimerSystem.Delay(() => {
                this.n6u(), this.rJo?.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Stand)
            }, ROTATION_STOP_DELAY_STAND));
            let t = s;
            Math.abs(s) < ANGLE_DIRECTION_TOLERANCE || 0 === this.K5u ? this.RTe.DeepCopy(this.X5u) : (t = this.lJo * i * this.K5u, t = MathUtils_1.MathUtils.Clamp(t, -ANGLE_DIRECTION_TOLERANCE, ANGLE_DIRECTION_TOLERANCE), this.Hte.ActorForwardProxy.RotateAngleAxis(t, this.Hte.ActorUpProxy, this.RTe)), this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[KeepFollowing] KeepTurningToTarget", ["angle", s], ["changeAngle", t], ["face", this.RTe], ["Clockwise", this.K5u]), this.Hte.SetInputFacing(this.RTe, !0), this.Hte.SetOverrideTurnSpeed(this.lJo)
        }
    }
    n6u(t = !0) {
        this.W5u = !1, this.gKu = void 0, this.Hte && t && (this.Hte.SetOverrideTurnSpeed(0), this.Hte.SetInputFacing(this.Hte.ActorForwardProxy)), this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[KeepFollowing] 停止移动转向")
    }
    Gad(t) {
        var i = this.H5u,
            s = i?.Leader;
        if (i && s && this.Hte && this.Gce) {
            var e = i.RotatorParams.RotatorSpeed;
            if (this.GetTargetFollowingPosition(this.cz, s)) {
                this.fz.DeepCopy(s.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(s, this.fz, -s.ScaledHalfHeight), this.pz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, this.pz, -this.Hte.ScaledHalfHeight), this.tdc.DeepCopy(this.cz), this.tdc.SubtractionEqual(this.pz);
                var h = GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte, this.cz, this.pz),
                    o = Math.sqrt(h),
                    r = Math.min(o, i.MoveParams.CompensateDistance);
                if (this.h6u(t, o, this.cz, s.ActorRotationProxy)) this.Bgd(s, e, "超时传送");
                else {
                    var a = this.Hte.ActorForwardProxy.DotProduct(this.tdc),
                        [_, l, n] = this.Ugd(o),
                        E = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte, this.Hte.ActorLocationProxy, this.Hte.LastActorLocation)) / t,
                        T = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(s, s.ActorLocationProxy, s.LastActorLocation)) / t,
                        c = i.MoveParams.FollowingSpeedRange.X * MIN_MOVE_SPEED_RATE;
                    if (h > i.MoveParams.CompensateDistanceSquared) {
                        if (this.Tzd(), this.Fad(t, this.cz, s.ActorRotationProxy, E, c)) return void this.Bgd(s, e, "障碍传送")
                    } else {
                        if (this.qad = 0, !this.ZQd && this.eKd(t, E, T, c)) return void this.Bgd(s, e, "检测到在范围内位移很小，保持跟随目标面向");
                        if (this.ZQd) return void this.Bgd(s, e, "站立下检测到在范围内位移很小，保持跟随目标面向")
                    }
                    var h = s.Entity.GetComponent(109)?.MoveState,
                        E = this.rJo?.MoveState,
                        g = h === CharacterUnifiedStateTypes_1.ECharMoveState.Stand || T < c,
                        C = Vector_1.Vector.Dist(this.pz, this.fz),
                        c = T < c ? i.MoveParams.WalkOffsetDistance : i.MoveParams.RunOffsetDistance;
                    if (o < n && C < c - COMPENSATE_TOLERANCE_DISTANCE && !g) this.Bgd(s, e, "在跟随臂长半径内，保持跟随目标面向");
                    else if (o < _) this.Y5u && o > COMPENSATE_TOLERANCE_DISTANCE && this.Hte.AddActorWorldOffset(this.tdc.ToUeVector(), "KeepFollowingState.R0站立位置修正", !0), this.Bgd(s, e, "近距离进入保持站立姿态，保持跟随目标面向", !g), i.FollowingOnce && (this.$5u = !0);
                    else {
                        if (o < l) {
                            if (g) return this.Y5u && a < 0 && this.l6u(this.tdc, r, o, i.MoveParams.KeepStandDistance, "站立位置修正", !0), this.Bgd(s, e, "跟随容差范围内，保持跟随目标面向"), void(i.FollowingOnce && (this.$5u = !0))
                        } else n < o && i.MoveParams.EnableCompensate && E === CharacterUnifiedStateTypes_1.ECharMoveState.Run && h !== CharacterUnifiedStateTypes_1.ECharMoveState.Stand && (C = i.MoveParams.CompensateSpeed * t, this.l6u(this.tdc, C, o, i.MoveParams.CompensateDistance, "跑步移动状态修正"));
                        this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[KeepFollowing] 跟随参数", ["Dist", r], ["allDist", o], ["rangeType", this.kud], ["dot", a], ["followerMoveState", E], ["LeaderSpeed", T]), this._6u(t, T, r, o, h), AiContollerLibrary_1.AiControllerLibrary.TurnToDirect(this.Hte, this.tdc, e)
                    }
                }
            } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[KeepFollowing] 计算目标点时，未检测到地面或遇到障碍物"), this.o6u()
        }
    }
    Tzd() {
        this.ZQd && (this.JQd = 0, this.ZQd = !1)
    }
    _6u(t, i, s, e, h) {
        var o, r = this.H5u,
            a = r?.Leader;
        this.j5u && r && a && this.Hte && this.Gce && (this.Y5u = !0, a = this.Z5u === CharacterUnifiedStateTypes_1.ECharMoveState.Walk, o = s - r.MoveParams.ToleranceDistance, s = s < r.MoveParams.ToleranceDistance ? DECELERATION_SPEED_RATE : 1, o = Math.pow(Math.abs(o), 1.5) * s, s = i < r.MoveParams.MinFollowingSpeed ? e > DEFAULT_WALK_SPEED ? DEFAULT_RUN_SPEED : DEFAULT_WALK_SPEED : o + i + e, e = r.MoveParams.ChangeSpeedAcceleration * t, this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[KeepFollowing] 速度变化", ["Speed", s], ["change", o], ["leaderSpeed", i], ["changeSpeed", r.MoveParams.ChangeSpeedAcceleration], ["LastRecordSpeed", this.J5u]), s = MathUtils_1.MathUtils.Clamp(s, Math.max(r.MoveParams.FollowingSpeedRange.X, this.J5u - e), Math.min(r.MoveParams.FollowingSpeedRange.Y, this.J5u + e)), this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[KeepFollowing] 最终速度变化", ["Speed", s]), this.Gce.SetMaxSpeed(s), this.tdc.Normalize(), this.Hte.SetInputDirect(this.tdc), this.J5u = s, h === CharacterUnifiedStateTypes_1.ECharMoveState.Stand ? s > r.MoveParams.WalkRunDivideSpeed ? this.rJo?.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Run) : this.rJo?.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Walk) : s < r.MoveParams.WalkRunDivideSpeed + r.MoveParams.WalkRunDivideFloat * (a ? 1 : -1) ? this.rJo?.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Walk) : this.rJo?.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Run))
    }
    o6u(t = !0) {
        this.Y5u && (this.Y5u = !1, this.J5u = 0, this.e6u = CharacterUnifiedStateTypes_1.ECharMoveState.Walk, this.Z5u = CharacterUnifiedStateTypes_1.ECharMoveState.Walk, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[KeepFollowing] StopFollowingMove"), this.Hte.ClearInput(), t) && this.rJo?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && this.rJo?.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Stand)
    }
    Bgd(t, i, s, e) {
        this.W5u || (this.o6u(e), this.s6u(t.ActorForwardProxy, t.ActorLocationProxy, i, s))
    }
    Ugd(t) {
        var i = this.H5u,
            s = this.kud;
        let e = i.MoveParams.KeepStandDistance,
            h = i.MoveParams.ToleranceDistance,
            o = i.MoveParams.CompensateDistance;
        switch (s) {
            case 0:
                e += (h - e) * STAND_TOLERANCE_RATE;
                break;
            case 1:
                e -= e * (1 - STAND_TOLERANCE_RATE), h += (o - h) * STAND_TOLERANCE_RATE;
                break;
            case 2:
                o += (o - h) * STAND_TOLERANCE_RATE, h -= (h - e) * STAND_TOLERANCE_RATE;
                break;
            case 3:
                o -= (o - h) * STAND_TOLERANCE_RATE
        }
        return this.kud = t < e ? 0 : t < h ? 1 : t < o ? 2 : 3, [e, h, o]
    }
    h6u(t, i, s, e) {
        var h = this.H5u;
        return !(!(h?.MoveParams.EnableTimeOutTeleport && (i > h.MoveParams.IllegalDistance ? this.t6u += t * BattleUiDefine_1.SECOND_TO_MILLISECOND : this.t6u = 0, this.t6u > h.MoveParams.TimeOutDuration)) || (this.Nad(s, e, "跟随模式,异常距离超时传送"), this.t6u = 0))
    }
    Fad(t, i, s, e, h) {
        var o = this.H5u;
        return !!o?.MoveParams.ObstacleTime && (e < h ? this.qad += t * BattleUiDefine_1.SECOND_TO_MILLISECOND : this.qad = 0, this.qad > o.MoveParams.ObstacleTime) && (this.Nad(i, s, "跟随模式,被阻挡传送"), !(this.qad = 0))
    }
    eKd(t, i, s, e) {
        return i < e || s < e ? this.JQd += t * BattleUiDefine_1.SECOND_TO_MILLISECOND : (this.JQd = 0, this.ZQd = !1), this.JQd > STAND_CHECK_TIME && (this.JQd = 0, this.ZQd = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[KeepFollowing] 检测到在范围内位移很小保持站立"), !0)
    }
    Nad(t, i, s) {
        if (this.xgd.Equals(t)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[KeepFollowing] 触发传送位置和上一次传送位置相同，不传送", ["context", s], ["target", t]);
        else {
            this.xgd.DeepCopy(t);
            t = this.H5u;
            if (t.MoveParams.TeleportEffectBuffId.length) {
                var e = this.Jh?.GetComponent(238);
                for (const h of t.MoveParams.TeleportEffectBuffId) e?.AddCue(h, {
                    Instant: !0
                })
            }
            GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, this.xgd, this.Hte.ScaledHalfHeight), this.ZQd = !0, this.Hte?.TeleportTo(this.xgd.ToUeVector(), i.ToUeRotator(), s), this.Gce?.MoveController.PushMoveInfo(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[KeepFollowing] 触发保底传送", ["context", s], ["target", this.xgd])
        }
    }
    l6u(i, s, e, h, o, r = !1) {
        let a = h < e ? e - h : e;
        if (!((a = Math.min(s, a)) < 1)) {
            this.fz.DeepCopy(i), this.fz.Normalize(), this.fz.MultiplyEqual(a);
            let t = void 0;
            r && (t = this.oRe?.GetMeshTransform()), this.Hte.AddActorWorldOffset(this.fz.ToUeVector(), "KeepFollowingState." + o, !0), t && r && this.oRe?.SetModelBuffer(t, MODEL_BUFFER_TIME), this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[KeepFollowing] 跟随位移补偿", ["context", o], ["dist", a], ["maxCompensate", s], ["allDist", e], ["range", h])
        }
    }
    GetTargetFollowingPosition(t, i) {
        var s, e = this.H5u,
            h = (this.e6u === CharacterUnifiedStateTypes_1.ECharMoveState.Walk ? t.FromConfigVector(e.MoveParams.WalkOffsetLocation) : t.FromConfigVector(e.MoveParams.RunOffsetLocation), 1 === e.HandType && 0 < t.Y && (t.Y *= -1), this.cz.DeepCopy(t), KeepFollowingMoveLogic.CalculateFollowingPosition(this.tdc, t, i), e.DebugDraw && KeepFollowingMoveLogic.cKr(this.tdc, ColorUtils_1.ColorUtils.LinearWhite), .6 * this.Hte.ScaledRadius),
            o = this.CapsuleHeight + 2 * h,
            r = this.Hte.ScaledRadius - h,
            a = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
        a.WorldContextObject = this.Hte.Actor, a.Radius = r, e.DebugDraw && a.SetDrawDebugTrace(1), a.ActorsToIgnore.Empty(), a.ActorsToIgnore.Add(i.Actor);
        for (const E of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) a.ActorsToIgnore.Add(E);
        let _ = !1,
            l = !0,
            n = !0;
        for (const T of checkDirectionList) {
            if (_ && !l && !n || (s = CHECK_DIRECTION_ANGLE * T * (t.Y < 0 ? 1 : -1), this.cz.RotateAngleAxis(s, this.Hte.ActorGravityDirectProxy, this.pz), KeepFollowingMoveLogic.CalculateFollowingPosition(this.tdc, this.pz, i), _ = KeepFollowingMoveLogic.IJr(this.Hte, a, this.tdc, e.MoveParams.HeightDifference, h), l = KeepFollowingMoveLogic.Vad(this.Hte, a, this.tdc, o), n = l || KeepFollowingMoveLogic.lPd(this.Hte, a, this.tdc, o, i)), this.Hte.ActorUpProxy.Multiply(r, this.fz), this.tdc.SubtractionEqual(this.fz), _ && !l && !n) return t.DeepCopy(this.tdc), e.DebugDraw && (KeepFollowingMoveLogic.cKr(t), a.SetDrawDebugTrace(0)), !0;
            e.DebugDraw && KeepFollowingMoveLogic.cKr(this.tdc, ColorUtils_1.ColorUtils.LinearRed)
        }
        return e.DebugDraw && a.SetDrawDebugTrace(0), t.DeepCopy(this.tdc), !1
    }
    static IJr(t, i, s, e, h) {
        return this.Lz.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, this.Lz, e - h), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, this.Lz), this.Lz.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, this.Lz, -e + h), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, this.Lz), !!TraceElementCommon_1.TraceElementCommon.ShapeTrace(t.Actor.CapsuleComponent, i, PROFILE_KEY, PROFILE_KEY) && (TraceElementCommon_1.TraceElementCommon.GetHitLocation(i.HitResult, 0, s), !0)
    }
    static Vad(t, i, s, e) {
        return this.Lz.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, this.Lz, e + DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, this.Lz), this.Lz.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, this.Lz, DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, this.Lz), TraceElementCommon_1.TraceElementCommon.ShapeTrace(t.Actor.CapsuleComponent, i, PROFILE_KEY, PROFILE_KEY)
    }
    static lPd(t, i, s, e, h) {
        return this.Lz.DeepCopy(h.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(h, this.Lz, h.ScaledHalfHeight - i.Radius), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, this.Lz), this.Lz.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, this.Lz, e), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, this.Lz), TraceElementCommon_1.TraceElementCommon.ShapeTrace(t.Actor.CapsuleComponent, i, PROFILE_KEY, PROFILE_KEY)
    }
    static GetKeepFollowingParams(t, i, s) {
        t = new KeepFollowingParams(t, s);
        return t.InitWithDataAsset(i), t
    }
    static CalculateFollowingPosition(t, i, s) {
        this.Lz.FromConfigVector(i), this.Z_e.FromUeTransform(s.ActorTransform), this.Z_e.TransformPosition(this.Lz, this.Lz), GravityUtils_1.GravityUtils.AddZnInGravityForActor(s, this.Lz, -s.ScaledHalfHeight), t.DeepCopy(this.Lz)
    }
    static cKr(t, i = ColorUtils_1.ColorUtils.LinearCyan, s) {
        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), DEBUG_RADIUS, DEBUG_SEGMENTS, i, s)
    }
}(exports.KeepFollowingMoveLogic = KeepFollowingMoveLogic).Lz = Vector_1.Vector.Create(), KeepFollowingMoveLogic.Z_e = Transform_1.Transform.Create();
//# sourceMappingURL=KeepFollowingMoveLogic.js.map