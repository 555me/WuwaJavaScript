"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.KeepFollowingMoveLogic = exports.KeepFollowingParams = exports.FollowingMoveParams = exports
    .SplineDistanceParams = exports.FollowingRotatorParams = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    Transform_1 = require("../../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../../Core/Utils/TraceElementCommon"),
    IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent"),
    AiContollerLibrary_1 = require("../../../../../AI/Controller/AiContollerLibrary"),
    Global_1 = require("../../../../../Global"),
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
    checkDistanceList = [0, 100, 200, 300, 400],
    MIN_ANGLE = 5,
    STAND_TOLERANCE_RATE = .4,
    COMPENSATE_TOLERANCE_DISTANCE = 5,
    ANGLE_DIRECTION_TOLERANCE = 45,
    DECELERATION_SPEED_RATE = -5,
    ROTATION_STOP_DELAY_STAND = 200,
    MIN_MOVE_SPEED_RATE = .3,
    HEIGHT_LIMIT = 800,
    MODEL_BUFFER_TIME = 100,
    STAND_CHECK_TIME = 800,
    STAND_ROTATION_INTERVAL = 2e3,
    END_DISTANCE = 80;
class FollowingRotatorParams {
    constructor(t) {
        this.RotatorSpeed = 360, this.ToleranceRotatorAngle = 10, this.MaxRotatorDuration = 400, t && (this
            .ToleranceRotatorAngle = t.转向角度容差, this.MaxRotatorDuration = t.最大转向持续时间, this.RotatorSpeed = t.转向速度)
    }
}
exports.FollowingRotatorParams = FollowingRotatorParams;
class SplineDistanceParams {
    constructor(t, i, s, e, h) {
        this.SplineId = 0, this.SingleLane = !1, this.MinSplineDistanceRange = 300, this.MaxSplineDistanceRange =
            500, this.WaitingSplineDistanceRange = 500, this.SplineId = t, this.MinSplineDistanceRange = i, this
            .MaxSplineDistanceRange = s, this.WaitingSplineDistanceRange = e, this.SingleLane = h
    }
}
exports.SplineDistanceParams = SplineDistanceParams;
class FollowingMoveParams {
    constructor(i) {
        if (this.KeepStandDistance = 10, this.WalkRunDivideSpeed = 250, this.WalkRunDivideFloat = 30, this
            .RunSprintDivideSpeed = 550, this.RunSprintDivideFloat = 50, this.ChangeSpeedAcceleration = 20, this
            .ToleranceDistance = 20, this.EnableCompensate = !0, this.CompensateDistance = 50, this
            .CompensateDistanceSquared = 2500, this.CompensateSpeed = 600, this.EnableTimeOutTeleport = !0, this
            .IllegalDistance = 500, this.TimeOutDuration = 3e3, this.WalkOffsetLocation = {
                X: 0,
                Y: 60
            }, this.RunOffsetLocation = {
                X: 0,
                Y: 80
            }, this.FollowingSpeedRange = {
                X: 50,
                Y: 600
            }, this.MinFollowingSpeed = 50 * MIN_MOVE_SPEED_RATE, this.HeightDifference = 30, this.ObstacleTime =
            2e3, this.TeleportEffectBuffId = [], this.StandardWalkSpeed = 100, this.StandardRunSpeed = 400, this
            .StandardSprintSpeed = 700, this.UseStandardSpeed = !1, this.NotKeepSync = !1, this.StartMoveDelayTime =
            0, this.ChangeRunDelayTime = 0, this.KeepStandDistanceWithTarget = 0, this.WalkOffsetList = [], this
            .RunOffsetList = [], i) {
            this.KeepStandDistance = i.保持站立距离, this.ChangeSpeedAcceleration = i.变速加速度, this.ToleranceDistance = i
                .跟随距离容差, this.WalkRunDivideSpeed = i.走跑状态分界速度, this.WalkRunDivideFloat = i.走跑分界速度浮动, this
                .RunSprintDivideSpeed = i.跑冲刺分界速度, this.RunSprintDivideFloat = i.跑冲刺分界速度浮动, this
                .WalkOffsetLocation = i.步行跟随方位向量, this.RunOffsetLocation = i.跑步跟随方位向量, this.FollowingSpeedRange = i
                .跟随变速范围, this.EnableCompensate = i.是否启用位移修正, this.CompensateDistance = i.位移修正距离, this
                .CompensateSpeed = i.位移修正速度, this.EnableTimeOutTeleport = i.是否启用超时传送, this.IllegalDistance = i.异常距离,
                this.TimeOutDuration = i.超时时间, this.HeightDifference = i.高低差允许范围, this.ObstacleTime = i.被阻挡触发传送时间,
                this.StandardWalkSpeed = i.StandardWalkSpeed, this.StandardRunSpeed = i.StandardRunSpeed, this
                .StandardSprintSpeed = i.StandardSprintSpeed, this.UseStandardSpeed = i.只使用标准速度, this
                .KeepStandDistanceWithTarget = i.保持站立角色距离, this.StartMoveDelayTime = i.移动延迟时间, this
                .ChangeRunDelayTime = i.加速延迟时间, this.NotKeepSync = i.非近距离同步跟随;
            for (let t = 0; t < i.传送特效buffID.Num(); t++) {
                var s = i.传送特效buffID.Get(t);
                s && !this.TeleportEffectBuffId.includes(s) && this.TeleportEffectBuffId.push(s)
            }
            for (let t = 0; t < i.步行跟随方位备选.Num(); t++) {
                var e = i.步行跟随方位备选.Get(t),
                    e = new Vector2D_1.Vector2D(e.X, e.Y);
                e.IsNearlyZero() || this.WalkOffsetList.includes(e) || this.WalkOffsetList.push(e)
            }
            for (let t = 0; t < i.跑步跟随方位备选.Num(); t++) {
                var h = i.跑步跟随方位备选.Get(t),
                    h = new Vector2D_1.Vector2D(h.X, h.Y);
                h.IsNearlyZero() || this.RunOffsetList.includes(h) || this.RunOffsetList.push(h)
            }
            this.CompensateDistanceSquared = this.CompensateDistance * this.CompensateDistance, this
                .MinFollowingSpeed = this.FollowingSpeedRange.X * MIN_MOVE_SPEED_RATE
        }
    }
}
exports.FollowingMoveParams = FollowingMoveParams;
class KeepFollowingParams {
    constructor(t, i) {
        this.DebugDraw = !1, this.Leader = void 0, this.HandType = void 0, this.FollowingOnce = !1, this.Callback =
            void 0, this.N5u = void 0, this.V5u = void 0, this.Leader = t, this.HandType = i
    }
    InitWithDataAsset(t) {
        this.DebugDraw = t.DebugDraw, this.N5u = new FollowingMoveParams(t), this.V5u = new FollowingRotatorParams(
            t)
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
        this.cz = Vector_1.Vector.Create(), this.fz = Vector_1.Vector.Create(), this.pz = Vector_1.Vector.Create(),
            this.tdc = Vector_1.Vector.Create(), this.hPd = Vector_1.Vector.Create(), this.jye = Vector_1.Vector
            .Create(), this.RTe = Vector_1.Vector.Create(), this.Jh = void 0, this.Hte = void 0, this.Gce = void 0,
            this.oRe = void 0, this.rJo = void 0, this.j5u = !1, this.H5u = void 0, this.$5u = !1, this.aO1 = !1,
            this.fKu = ASYNC_INTERVAL, this.CapsuleHeight = 0, this.W5u = !1, this.lJo = 0, this.K5u = 0, this.X5u =
            Vector_1.Vector.Create(), this.gKu = void 0, this.CKu = void 0, this.fEC = 0, this.CEC = !1, this.pEC =
            0, this.J5u = 0, this.Z5u = CharacterUnifiedStateTypes_1.ECharMoveState.Walk, this.e6u =
            CharacterUnifiedStateTypes_1.ECharMoveState.Walk, this.t6u = 0, this.qad = 0, this.JQd = 0, this.kud =
            0, this.vEC = CharacterUnifiedStateTypes_1.ECharMoveState.Walk, this.yEC = 0, this.xgd = Vector_1.Vector
            .Create(), this.ZQd = !1, this.SEC = [], this.MEC = 0, this.EEC = [], this.IEC = 0, this
            .WalkOffsetDistance = 0, this.RunOffsetDistance = 0, this.spu = new Map, this.n9g = !1, this.s9g =
            void 0, this.a9g = Vector_1.Vector.Create(), this.DqC = 0, this.xqC = 0
    }
    Init(t) {
        this.Jh = t, this.Hte = this.Jh.GetComponent(3), this.rJo = this.Jh.GetComponent(114), this.Gce = this.Jh
            .GetComponent(50), this.oRe = this.Jh.GetComponent(191);
        t = this.Hte?.CreatureData.GetEntityType();
        this.aO1 = t === Protocol_1.Aki.Protocol.kks.Proto_Player || t === Protocol_1.Aki.Protocol.kks.Proto_Npc,
            this.CapsuleHeight = 2 * (this.Hte.ScaledHalfHeight - this.Hte.ScaledRadius)
    }
    UpdateMove(t) {
        this.j5u && (this.$5u && !this.W5u ? this.MoveEnd(1) : this.E_0() ? (this.aO1 && (this.fKu < 0 ? (this.Gce
                ?.MoveController.PushMoveInfo(), this.fKu = ASYNC_INTERVAL) : this.fKu -= t * Math.max(
                1, this.J5u * ASYNC_RATIO)), this.W5u && this.i6u(t), this.s9g?.SplineId && this.h9g(t),
            this.Gad(t)) : this.o6u())
    }
    E_0() {
        return !!this.H5u && (!!this.H5u.Leader?.Active || (this.H5u.Leader = Global_1.Global.BaseCharacter
            ?.CharacterActorComponent, this.H5u.Leader?.Active ?? !1))
    }
    IsMoving() {
        return this.j5u
    }
    MoveEnd(t) {
        var i = this.H5u?.Callback;
        this.StopMove(), i?.(t)
    }
    StopMove() {
        this.$5u = !1, this.j5u = !1, this.H5u = void 0, this.o6u(), this.n6u(), this.l9g(), this._9g(), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("AI", 42, "[KeepFollowing] 退出跟随", ["PbDataId", this.Hte?.CreatureData
                .GetPbDataId()
            ])
    }
    Dispose() {
        this.StopMove()
    }
    StartKeepFollowing(t) {
        this.Gce?.MoveController.StopMove("KeepFollowingMoveLogic.StartKeepFollowing"), Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("AI", 42, "[KeepFollowing] 开始跟随", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()]),
            this.j5u = !0, this.H5u = t, this.n9g = !1, this.TEC()
    }
    StartKeepFollowingWithDataAssetPath(t, i, s, e = !1, h, o = void 0) {
        var a = ResourceSystem_1.ResourceSystem.Load(i, UE.BP_KeepFollowingConfig_C);
        a?.IsValid() ? this.StartKeepFollowingWithDataAsset(t, a, s, e, h, o) : Log_1.Log.CheckError() && Log_1.Log
            .Error("Movement", 42, "[KeepFollowing] 获取跟随参数DA失败，取消跟随", ["DaPath", i], ["PbDataId", this.Hte
                ?.CreatureData.GetPbDataId()
            ])
    }
    StartKeepFollowingWithDataAsset(t, i, s, e = !1, h, o = void 0) {
        t = KeepFollowingMoveLogic.GetKeepFollowingParams(t, i, s);
        t.FollowingOnce = e, t.Callback = h, o && (t.MoveParams.WalkOffsetLocation = o, t.MoveParams
            .RunOffsetLocation = o), this.StartKeepFollowing(t)
    }
    s6u(t, i, s, e, h, o) {
        this.W5u && this.n6u(), this.X5u.DeepCopy(t), this.X5u.Normalize();
        var a, t = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(this.Hte, this.Hte.ActorForwardProxy,
            this.X5u);
        Math.abs(t) < Math.max(MIN_ANGLE, this.H5u.RotatorParams.ToleranceRotatorAngle) || h && Math.abs(t) < 90 ||
            (this.jye.DeepCopy(i), this.jye.SubtractionEqual(this.Hte.ActorLocationProxy), i = GravityUtils_1
                .GravityUtils.GetAngleOffsetInGravityForActor(this.Hte, this.Hte.ActorForwardProxy, this.jye), Math
                .abs(i) > ANGLE_DIRECTION_TOLERANCE && !h ? (h = this.jye.DotProduct(this.X5u), this.jye
                    .CrossProduct(this.Hte.ActorForwardProxy, this.RTe), a = this.RTe.DotProduct(this.Hte
                        .ActorUpProxy), this.K5u = a < 0 ? 1 : -1, this.H5u?.DebugDraw && Log_1.Log.CheckDebug() &&
                    Log_1.Log.Debug("AI", 42, "[KeepFollowing] 移动转向findRotator", ["Clockwise", this.K5u], ["cross",
                        a
                    ], ["dot", h])) : this.K5u = 0, a = 0 < this.K5u * t ? 360 - t * this.K5u : t, Math.abs(a) <
                90 && (this.K5u = 0), this.lJo = Math.max(s, Math.abs(a) / (.001 * this.H5u.RotatorParams
                    .MaxRotatorDuration)), this.W5u = !0, this.gKu = o, this.H5u?.DebugDraw && Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("AI", 42, "[KeepFollowing] 设置移动转向", ["Context", e], ["rotSpeed",
                    this.lJo
                ], ["angle", t], ["faceAngle", i], ["resultAngle", a]))
    }
    i6u(i) {
        if (this.Hte) {
            var s = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(this.Hte, this.Hte
                .ActorForwardProxy, this.X5u);
            !(this.X5u.IsNearlyZero() || Math.abs(s) < Math.max(MIN_ANGLE, this.H5u.RotatorParams
                .ToleranceRotatorAngle) || this.gKu?.()) || this.CKu && TimerSystem_1.TimerSystem.Has(this.CKu) || (
                this.CKu = TimerSystem_1.TimerSystem.Delay(() => {
                    this.n6u(), this.rJo?.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Stand)
                }, ROTATION_STOP_DELAY_STAND));
            let t = s;
            Math.abs(s) < ANGLE_DIRECTION_TOLERANCE || 0 === this.K5u ? this.RTe.DeepCopy(this.X5u) : (t = this
                    .lJo * i * this.K5u, t = MathUtils_1.MathUtils.Clamp(t, -ANGLE_DIRECTION_TOLERANCE,
                        ANGLE_DIRECTION_TOLERANCE), this.Hte.ActorForwardProxy.RotateAngleAxis(t, this.Hte
                        .ActorUpProxy, this.RTe)), this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "Character", 42, "[KeepFollowing] KeepTurningToTarget", ["angle", s], ["changeAngle", t], [
                        "face", this.RTe
                    ], ["Clockwise", this.K5u]), this.Hte.SetInputFacing(this.RTe, !0), this.Hte
                .SetOverrideTurnSpeed(this.lJo)
        }
    }
    n6u(t = !0) {
        this.fEC = Time_1.Time.Now, this.W5u = !1, this.gKu = void 0, this.Hte && t && (this.Hte
                .SetOverrideTurnSpeed(0), this.Hte.SetInputFacing(this.Hte.ActorForwardProxy)), this.H5u
            ?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[KeepFollowing] 停止移动转向")
    }
    get Y5u() {
        return this.CEC
    }
    set Y5u(t) {
        this.CEC !== t && (t ? (this.pEC = 0, this.REC(++this.MEC), this.LEC(++this.IEC)) : this.pEC = this.H5u
            ?.MoveParams.StartMoveDelayTime ?? 0, this.CEC = t)
    }
    Gad(t) {
        var i = this.H5u,
            s = i?.Leader;
        if (i && s && this.Hte && this.Gce) {
            var e = i.RotatorParams.RotatorSpeed;
            if (this.GetTargetFollowingPosition(this.cz, s)) {
                this.fz.DeepCopy(s.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(s, this
                        .fz, -s.ScaledHalfHeight), this.pz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1
                    .GravityUtils.AddZnInGravityForActor(this.Hte, this.pz, -this.Hte.ScaledHalfHeight), this.tdc
                    .DeepCopy(this.cz), this.tdc.SubtractionEqual(this.pz);
                var h = GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte, this.cz, this.pz),
                    o = Math.sqrt(h);
                if (i.MoveParams.NotKeepSync && o < i.MoveParams.KeepStandDistanceWithTarget) this.Bgd(s, e,
                    "距离目标一定范围内不跟随", !1);
                else {
                    var a = Math.min(o, i.MoveParams.CompensateDistance);
                    if (this.h6u(t, o, this.cz, s.ActorRotationProxy)) this.Bgd(s, e, "超时传送");
                    else {
                        var r = this.Hte.ActorForwardProxy.DotProduct(this.tdc),
                            [_, l, n] = this.Ugd(o),
                            c = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte, this.Hte
                                .ActorLocationProxy, this.Hte.LastActorLocation)) / t,
                            p = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(s, s
                                .ActorLocationProxy, s.LastActorLocation)) / t,
                            E = i.MoveParams.FollowingSpeedRange.X * MIN_MOVE_SPEED_RATE;
                        if (h > i.MoveParams.CompensateDistanceSquared) {
                            if (this.Tzd(), this.Fad(t, this.cz, s.ActorRotationProxy, c, E)) return void this.Bgd(
                                s, e, "障碍传送")
                        } else {
                            if (this.qad = 0, !this.ZQd && this.eKd(t, c, p, E)) return void this.Bgd(s, e,
                                "检测到在范围内位移很小，保持跟随目标面向");
                            if (this.ZQd) return void this.Bgd(s, e, "站立下检测到在范围内位移很小，保持跟随目标面向")
                        }
                        var h = s.Entity.GetComponent(114)
                            ?.MoveState,
                            c = this.rJo?.MoveState,
                            T = h === CharacterUnifiedStateTypes_1.ECharMoveState.Stand || p < E,
                            g = Vector_1.Vector.Dist(this.pz, this.fz),
                            E = p < E ? this.WalkOffsetDistance : this.RunOffsetDistance;
                        if (o < n && g < E - COMPENSATE_TOLERANCE_DISTANCE && !T) this.Bgd(s, e,
                            "在跟随臂长半径内，保持跟随目标面向");
                        else if (o < _) this.Y5u && o > COMPENSATE_TOLERANCE_DISTANCE && this.Hte
                            .AddActorWorldOffset(this.tdc.ToUeVector(), "KeepFollowingState.R0站立位置修正", !0), this
                            .Bgd(s, e, "近距离进入保持站立姿态，保持跟随目标面向", !T), i.FollowingOnce && (this.$5u = !0);
                        else {
                            if (o < l) {
                                if (T) return this.Y5u && r < 0 && this.l6u(this.tdc, a, o, i.MoveParams
                                        .KeepStandDistance, "站立位置修正", !0), this.Bgd(s, e, "跟随容差范围内，保持跟随目标面向"),
                                    void(i.FollowingOnce && (this.$5u = !0))
                            } else n < o && i.MoveParams.EnableCompensate && c !== CharacterUnifiedStateTypes_1
                                .ECharMoveState.Walk && h !== CharacterUnifiedStateTypes_1.ECharMoveState.Stand && (
                                    g = i.MoveParams.CompensateSpeed * t, this.l6u(this.tdc, g, o, i.MoveParams
                                        .CompensateDistance, "跑步移动状态修正"));
                            this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                                    "[KeepFollowing] 跟随参数", ["Dist", a], ["allDist", o], ["rangeType", this.kud], [
                                        "dot", r
                                    ], ["followerMoveState", c], ["LeaderSpeed", p]), this._6u(t, p, a, o, h),
                                AiContollerLibrary_1.AiControllerLibrary.TurnToDirect(this.Hte, this.tdc, e)
                        }
                    }
                }
            } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                "[KeepFollowing] 计算目标点时，未检测到地面或遇到障碍物"), this.o6u()
        }
    }
    Tzd() {
        this.ZQd && (this.JQd = 0, this.ZQd = !1)
    }
    _6u(t, i, s, e, h) {
        var o = this.H5u,
            a = o?.Leader;
        if (this.j5u && o && a && this.Hte && this.Gce) {
            a = t * BattleUiDefine_1.SECOND_TO_MILLISECOND;
            if (0 < this.pEC) this.pEC -= a;
            else {
                this.Y5u = !0;
                o = e > o.MoveParams.KeepStandDistanceWithTarget ? o.MoveParams.KeepStandDistanceWithTarget : 0, t =
                    this.u9g(t, i, s, e - o), i = this.c9g(t, this.Z5u);
                switch (this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                        "[KeepFollowing] Modify前", ["Speed", t], ["state", i]), [t, i] = this.bEC(a, t, i), this.rJo
                    ?.SetMoveState(i), this.Z5u = i, this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("Character", 42, "[KeepFollowing] 最终速度变化", ["Speed", t], ["state", i]), this.Gce
                    .SetMaxSpeed(t), this.tdc.Normalize(), this.Hte.SetInputDirect(this.tdc), this.J5u = t, h) {
                    case CharacterUnifiedStateTypes_1.ECharMoveState.Walk:
                    case CharacterUnifiedStateTypes_1.ECharMoveState.Run:
                    case CharacterUnifiedStateTypes_1.ECharMoveState.Sprint:
                        this.e6u = h
                }
            }
        }
    }
    o6u(t = !0) {
        this.Y5u && (this.Y5u = !1, this.J5u = 0, this.vEC = CharacterUnifiedStateTypes_1.ECharMoveState.Walk, this
                .Z5u = CharacterUnifiedStateTypes_1.ECharMoveState.Walk, Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "Character", 42, "[KeepFollowing] StopFollowingMove"), this.Hte.ClearInput(), t) && this.rJo
            ?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && this.rJo?.SetMoveState(
                CharacterUnifiedStateTypes_1.ECharMoveState.Stand)
    }
    Bgd(t, i, s, e) {
        this.W5u || (this.o6u(e), this.H5u?.MoveParams?.NotKeepSync && Time_1.Time.Now - this.fEC <
            STAND_ROTATION_INTERVAL) || ((e = this.n9g || this.H5u?.MoveParams.NotKeepSync) ? (this.cz.DeepCopy(
                t.ActorLocationProxy), this.cz.SubtractionEqual(this.Hte.ActorLocationProxy), this.cz
            .Normalize(), this.s6u(this.cz, t.ActorLocationProxy, i, s, e)) : this.s6u(t.ActorForwardProxy,
            t.ActorLocationProxy, i, s, e))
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
    c9g(t, i) {
        var s = this.H5u;
        let e = s.MoveParams.WalkRunDivideSpeed,
            h = s.MoveParams.RunSprintDivideSpeed;
        switch (i) {
            case CharacterUnifiedStateTypes_1.ECharMoveState.Run:
                e -= s.MoveParams.WalkRunDivideFloat, h += s.MoveParams.RunSprintDivideFloat;
                break;
            case CharacterUnifiedStateTypes_1.ECharMoveState.Sprint:
                h -= s.MoveParams.RunSprintDivideFloat;
                break;
            default:
                CharacterUnifiedStateTypes_1.ECharMoveState.Walk;
                e += s.MoveParams.WalkRunDivideFloat
        }
        return t < e ? CharacterUnifiedStateTypes_1.ECharMoveState.Walk : t < h ? CharacterUnifiedStateTypes_1
            .ECharMoveState.Run : CharacterUnifiedStateTypes_1.ECharMoveState.Sprint
    }
    u9g(t, i, s, e) {
        var h = this.H5u,
            o = s - h.MoveParams.ToleranceDistance,
            s = s < h.MoveParams.ToleranceDistance ? DECELERATION_SPEED_RATE : 1,
            o = Math.pow(Math.abs(o), 1.5) * s;
        let a = i < h.MoveParams.MinFollowingSpeed && !h.MoveParams.NotKeepSync ? e > h.MoveParams
            .StandardWalkSpeed ? h.MoveParams.StandardRunSpeed : h.MoveParams.StandardWalkSpeed : o + e + (h
                .MoveParams.NotKeepSync ? 0 : i);
        s = h.MoveParams.ChangeSpeedAcceleration * t;
        return this.H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
            "[KeepFollowing] 速度变化", ["Speed", a], ["change", o], ["leaderSpeed", i], ["changeSpeed", h
                .MoveParams.ChangeSpeedAcceleration
            ], ["LastRecordSpeed", this.J5u]), h.MoveParams.UseStandardSpeed ? (e = this.c9g(a, this.Z5u), a =
            this.wEC(e, a), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                "[KeepFollowing] 最终速度标准化", ["Speed", a])) : a = MathUtils_1.MathUtils.Clamp(a, Math.max(h
            .MoveParams.FollowingSpeedRange.X, this.J5u - s), Math.min(h.MoveParams.FollowingSpeedRange.Y,
            this.J5u + s)), a = Math.min(a, h.MoveParams.StandardSprintSpeed)
    }
    wEC(t, i) {
        var s = this.H5u.MoveParams;
        switch (t) {
            case CharacterUnifiedStateTypes_1.ECharMoveState.Walk:
                return s.StandardWalkSpeed;
            case CharacterUnifiedStateTypes_1.ECharMoveState.Run:
                return s.StandardRunSpeed;
            case CharacterUnifiedStateTypes_1.ECharMoveState.Sprint:
                return s.StandardSprintSpeed;
            default:
                return i
        }
        return i
    }
    bEC(t, i, s) {
        var e = this.H5u.MoveParams;
        let h = i,
            o = s,
            a = o = this.Z5u === CharacterUnifiedStateTypes_1.ECharMoveState.Walk && s ===
            CharacterUnifiedStateTypes_1.ECharMoveState.Sprint ? CharacterUnifiedStateTypes_1.ECharMoveState.Run :
            o;
        return s > this.Z5u && this.vEC !== o && (this.vEC = o, this.yEC = e.ChangeRunDelayTime), 0 < this.yEC && (
            this.Z5u === CharacterUnifiedStateTypes_1.ECharMoveState.Walk && (a = CharacterUnifiedStateTypes_1
                .ECharMoveState.Walk, h = e.StandardWalkSpeed + e.WalkRunDivideFloat), this.Z5u ===
            CharacterUnifiedStateTypes_1.ECharMoveState.Run && (a = CharacterUnifiedStateTypes_1.ECharMoveState
                .Run, h = e.StandardRunSpeed + e.RunSprintDivideFloat), this.yEC -= t), [h, a]
    }
    h6u(t, i, s, e) {
        var h = this.H5u;
        return !(!(h?.MoveParams.EnableTimeOutTeleport && (i > h.MoveParams.IllegalDistance ? this.t6u += t *
            BattleUiDefine_1.SECOND_TO_MILLISECOND : this.t6u = 0, this.t6u > h.MoveParams
            .TimeOutDuration)) || (this.Nad(s, e, "跟随模式,异常距离超时传送"), this.t6u = 0))
    }
    Fad(t, i, s, e, h) {
        var o = this.H5u;
        return !!o?.MoveParams.ObstacleTime && (e < h ? this.qad += t * BattleUiDefine_1.SECOND_TO_MILLISECOND :
            this.qad = 0, this.qad > o.MoveParams.ObstacleTime) && (this.Nad(i, s, "跟随模式,被阻挡传送"), !(this.qad =
            0))
    }
    eKd(t, i, s, e) {
        return i < e || s < e ? this.JQd += t * BattleUiDefine_1.SECOND_TO_MILLISECOND : (this.JQd = 0, this.ZQd = !
            1), this.JQd > STAND_CHECK_TIME && (this.JQd = 0, this.ZQd = !0, Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Character", 42, "[KeepFollowing] 检测到在范围内位移很小保持站立"), !0)
    }
    Nad(t, i, s) {
        if (this.xgd.Equals(t)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
            "[KeepFollowing] 触发传送位置和上一次传送位置相同，不传送", ["context", s], ["target", t]);
        else {
            this.xgd.DeepCopy(t);
            t = this.H5u;
            if (t.MoveParams.TeleportEffectBuffId.length) {
                var e = this.Jh?.GetComponent(242);
                for (const h of t.MoveParams.TeleportEffectBuffId) e?.AddCue(h, {
                    Instant: !0
                })
            }
            GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, this.xgd, this.Hte.ScaledHalfHeight), this
                .ZQd = !0, this.Hte?.TeleportTo(this.xgd.ToUeVector(), i.ToUeRotator(), s), this.Gce?.MoveController
                .PushMoveInfo(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                    "[KeepFollowing] 触发保底传送", ["context", s], ["target", this.xgd])
        }
    }
    l6u(i, s, e, h, o, a = !1) {
        let r = h < e ? e - h : e;
        if (!((r = Math.min(s, r)) < 1)) {
            this.fz.DeepCopy(i), this.fz.Normalize(), this.fz.MultiplyEqual(r);
            let t = void 0;
            a && (t = this.oRe?.GetMeshTransform()), this.Hte.AddActorWorldOffset(this.fz.ToUeVector(),
                    "KeepFollowingState." + o, !0), t && a && this.oRe?.SetModelBuffer(t, MODEL_BUFFER_TIME), this
                .H5u?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[KeepFollowing] 跟随位移补偿", [
                    "context", o
                ], ["dist", r], ["maxCompensate", s], ["allDist", e], ["range", h])
        }
    }
    PEC(t, i) {
        t ? i.FromConfigVector(this.SEC[this.MEC]) : i.FromConfigVector(this.EEC[this.IEC])
    }
    TEC() {
        var t = this.H5u;
        this.SEC = [], this.EEC = [], this.SEC.push(t.MoveParams.WalkOffsetLocation), this.EEC.push(t.MoveParams
            .RunOffsetLocation), this.SEC.push(...t.MoveParams.WalkOffsetList), this.EEC.push(...t.MoveParams
            .RunOffsetList), this.REC(0), this.LEC(0)
    }
    REC(t) {
        this.MEC = t % this.SEC.length;
        t = this.SEC[this.MEC];
        this.WalkOffsetDistance = Math.sqrt(t.X * t.X + t.Y * t.Y), this.H5u?.DebugDraw && Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("AI", 42, "[KeepFollowing] 切换跟随目标点", ["walk", t], ["dist", this.WalkOffsetDistance], [
                "index", this.MEC
            ])
    }
    LEC(t) {
        this.IEC = t % this.SEC.length;
        t = this.EEC[this.IEC];
        this.RunOffsetDistance = Math.sqrt(t.X * t.X + t.Y * t.Y), this.H5u?.DebugDraw && Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("AI", 42, "[KeepFollowing] 切换跟随目标点", ["run", t], ["dist", this.RunOffsetDistance], [
                "index", this.IEC
            ])
    }
    GetTargetFollowingPosition(t, i) {
        var s = this.H5u,
            e = .6 * this.Hte.ScaledRadius,
            h = this.CapsuleHeight + 2 * e,
            e = this.Hte.ScaledRadius - e,
            o = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
        o.WorldContextObject = this.Hte.Actor, o.Radius = e, s.DebugDraw && o.SetDrawDebugTrace(1), o.ActorsToIgnore
            .Empty(), o.ActorsToIgnore.Add(i.Actor);
        for (const a of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) o.ActorsToIgnore.Add(a);
        return this.PEC(this.e6u === CharacterUnifiedStateTypes_1.ECharMoveState.Walk, this.hPd), 1 === s
            .HandType && 0 < this.hPd.Y && (this.hPd.Y *= -1), KeepFollowingMoveLogic.CalculateFollowingPosition(
                this.tdc, this.hPd, i), s.DebugDraw && KeepFollowingMoveLogic.cKr(this.tdc, ColorUtils_1.ColorUtils
                .LinearWhite), this.n9g ? !!this.d9g(t, o, this.tdc, e, h) || (t.DeepCopy(this.tdc), !1) : this.m9g(
                t, i, o, this.hPd, e, h)
    }
    f9g(t, i, s, e, h) {
        var o = this.H5u,
            a = KeepFollowingMoveLogic.IJr(this.Hte, s, i, o.MoveParams.HeightDifference, e);
        return o.DebugDraw && KeepFollowingMoveLogic.cKr(i, ColorUtils_1.ColorUtils.LinearWhite), !!a && (o =
            KeepFollowingMoveLogic.Vad(this.Hte, s, i, h), this.Hte.ActorUpProxy.Multiply(e, this.fz), i
            .SubtractionEqual(this.fz), !o) && (t.DeepCopy(i), !0)
    }
    m9g(t, i, s, e, h, o) {
        var a = this.H5u;
        for (const _ of checkDirectionList) {
            var r = CHECK_DIRECTION_ANGLE * _ * (e.Y < 0 ? 1 : -1),
                r = (e.RotateAngleAxis(r, this.Hte.ActorGravityDirectProxy, this.pz), KeepFollowingMoveLogic
                    .CalculateFollowingPosition(this.tdc, this.pz, i), this.f9g(t, this.tdc, s, h, o) && !
                    KeepFollowingMoveLogic.lPd(this.Hte, s, this.tdc, o, i));
            if (r) return a.DebugDraw && s.SetDrawDebugTrace(0), !0;
            a.DebugDraw && KeepFollowingMoveLogic.cKr(this.tdc, ColorUtils_1.ColorUtils.LinearRed)
        }
        return t.DeepCopy(this.tdc), a.DebugDraw && s.SetDrawDebugTrace(0), !1
    }
    d9g(t, i, s, e, h) {
        var o = this.s9g.MaxSplineDistanceRange,
            a = this.H5u,
            r = this.a9g,
            _ = (this.cz.DeepCopy(s), this.cz.SubtractionEqual(r), Math.min(o, this.cz.Size()));
        if (_ < 1) t.DeepCopy(r);
        else {
            this.cz.Normalize();
            for (const n of checkDistanceList) {
                var l = _ - n;
                if (l < 0) return t.DeepCopy(s), a.DebugDraw && i.SetDrawDebugTrace(0), !0;
                if (this.pz.DeepCopy(this.cz), this.pz.MultiplyEqual(l), this.pz.AdditionEqual(r), a.DebugDraw &&
                    KeepFollowingMoveLogic.cKr(this.pz, ColorUtils_1.ColorUtils.LinearYellow), this.f9g(t, this.pz,
                        i, e, h) && !KeepFollowingMoveLogic.g9g(this.Hte, i, this.pz, h, r)) return a.DebugDraw && i
                    .SetDrawDebugTrace(0), !0;
                a.DebugDraw && KeepFollowingMoveLogic.cKr(t, ColorUtils_1.ColorUtils.LinearRed)
            }
            t.DeepCopy(r), a.DebugDraw && i.SetDrawDebugTrace(0)
        }
        return !0
    }
    static IJr(t, i, s, e, h) {
        return this.Lz.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, this.Lz, e + h -
                DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, this.Lz), this.Lz
            .DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, this.Lz, -e + h - DETECT_HEIGHT),
            TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, this.Lz), !(!TraceElementCommon_1
                .TraceElementCommon.ShapeTrace(t.Actor.CapsuleComponent, i, PROFILE_KEY, PROFILE_KEY) || i.HitResult
                ?.bStartPenetrating || (TraceElementCommon_1.TraceElementCommon.GetHitLocation(i.HitResult, 0, s),
                    0))
    }
    static Vad(t, i, s, e) {
        return this.Lz.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, this.Lz, e +
                DETECT_HEIGHT), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, this.Lz), this.Lz
            .DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, this.Lz, DETECT_HEIGHT),
            TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, this.Lz), TraceElementCommon_1
            .TraceElementCommon.ShapeTrace(t.Actor.CapsuleComponent, i, PROFILE_KEY, PROFILE_KEY)
    }
    static lPd(t, i, s, e, h) {
        return this.Lz.DeepCopy(h.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(h, this
                .Lz, h.ScaledHalfHeight - i.Radius), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i,
                this.Lz), this.Lz.DeepCopy(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, this.Lz, e),
            TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, this.Lz), TraceElementCommon_1
            .TraceElementCommon.ShapeTrace(t.Actor.CapsuleComponent, i, PROFILE_KEY, PROFILE_KEY)
    }
    static g9g(t, i, s, e, h) {
        return this.Lz.DeepCopy(h), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, this.Lz, e),
            TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, this.Lz), this.Lz.DeepCopy(s),
            GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, this.Lz, e), TraceElementCommon_1
            .TraceElementCommon.SetEndLocation(i, this.Lz), TraceElementCommon_1.TraceElementCommon.ShapeTrace(t
                .Actor.CapsuleComponent, i, PROFILE_KEY, PROFILE_KEY)
    }
    static GetKeepFollowingParams(t, i, s) {
        t = new KeepFollowingParams(t, s);
        return t.InitWithDataAsset(i), t
    }
    static CalculateFollowingPosition(t, i, s) {
        this.Lz.FromConfigVector(i), this.Z_e.FromUeTransform(s.ActorTransform), this.Z_e.TransformPosition(this.Lz,
                this.Lz), GravityUtils_1.GravityUtils.AddZnInGravityForActor(s, this.Lz, -s.ScaledHalfHeight), t
            .DeepCopy(this.Lz)
    }
    static cKr(t, i = ColorUtils_1.ColorUtils.LinearCyan, s) {
        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), DEBUG_RADIUS,
            DEBUG_SEGMENTS, i, s)
    }
    LoadSplineAsset(t) {
        if (this.spu.has(t)) return this.spu.get(t);
        var i = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        if (i) {
            i = (0, IComponent_1.getComponent)(i.ComponentsData, "SplineComponent");
            if (i && i.Option.Points) {
                if (!(i.Option.Points.length < 2)) return this.spu.set(t, ModelManager_1.ModelManager
                        .GameSplineModel.LoadAndGetSplineComponent(t, this.Jh.Id, 1)), Log_1.Log.CheckDebug() &&
                    Log_1.Log.Debug("AI", 42, "[RailSlide] LoadAndGetSplineAsset", ["SplineEntityId", t]), this
                    .spu.get(t);
                Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "[RailSlide] 样条点数量小于2", ["SplineEntityId", t])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "[RailSlide] 无法找到样条组件配置", ["SplineEntityId",
                t
            ])
        } else Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "[RailSlide] 无法找到SplineEntityData", [
            "SplineEntityId", t
        ])
    }
    _9g() {
        for (const t of this.spu) ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(t[0], this.Jh.Id, 1),
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[RailSlide] ReleaseSplineAsset", ["SplineEntityId",
                t[0]
            ]);
        this.spu.clear()
    }
    C9g(t, i, s, e) {
        s = i.D_FindInputKeyClosestToWorldLocationInGravity(s.ActorLocationProxy.ToUeVector(), s
                .ActorGravityDirectProxy.ToUeVectorOld(), HEIGHT_LIMIT), s = Math.min(i.GetSplineLength() - 1, i
                .GetDistanceAlongSplineAtSplineInputKey(s)), s = MathUtils_1.MathUtils.Clamp(s - this.DqC, -2 * this
                .s9g.WaitingSplineDistanceRange, this.s9g.WaitingSplineDistanceRange) + this.DqC + this.s9g
            .WaitingSplineDistanceRange, t *= this.H5u.MoveParams.StandardSprintSpeed;
        this.xqC = MathUtils_1.MathUtils.Clamp(s, this.xqC - t, this.xqC + t), e.FromUeVector(i
            .D_GetLocationAtDistanceAlongSpline(this.xqC, 1))
    }
    h9g(t) {
        var i, s;
        this.Hte && this.H5u?.Leader && (this.s9g && !(this.s9g.SplineId <= 0) && (i = this.LoadSplineAsset(this.s9g
            .SplineId)) && i.IsValid() ? (s = i.D_FindInputKeyClosestToWorldLocationInGravity(this.Hte
            .ActorLocationProxy.ToUeVector(), this.Hte.ActorGravityDirectProxy.ToUeVectorOld(),
            HEIGHT_LIMIT), s = Math.min(i.GetSplineLength() - 1, i
            .GetDistanceAlongSplineAtSplineInputKey(s)), this.s9g?.SingleLane ? this.DqC = Math.max(s,
            this.DqC) : this.DqC = s, Math.abs(this.DqC - i.GetSplineLength()) < END_DISTANCE ? (this
            .Ssp(t, i), this.MoveEnd(1)) : (s = this.H5u.Leader, this.C9g(t, i, s, this.a9g), this.H5u
            .DebugDraw && KeepFollowingMoveLogic.cKr(this.a9g, ColorUtils_1.ColorUtils.LinearYellow),
            t = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(s, s.ActorLocationProxy,
                this.a9g)), !this.n9g && t > this.s9g.MaxSplineDistanceRange ? this.n9g = !0 : this
            .n9g && t < this.s9g.MinSplineDistanceRange && (this.n9g = !1))) : this.n9g = !1)
    }
    Ssp(t, i) {
        this.Hte.ClearInput(), this.a9g.FromUeVector(i.D_GetLocationAtDistanceAlongSpline(this.DqC, 1)), this.oRe &&
            1 < this.Jh.GetTickInterval() ? (i = this.oRe.GetMeshTransform(), this.Hte.FixBornLocation("拉回样条终点修正", !
                0, this.a9g, !1, !0), this.oRe.SetModelBuffer(i, t * CommonDefine_1.MILLIONSECOND_PER_SECOND *
                ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation)) : this.Hte
            .FixBornLocation("拉回样条终点修正", !0, this.a9g, !1, !0)
    }
    SetSplineDistanceParam(t) {
        this.s9g = t
    }
    l9g() {
        this.n9g = !1, this.s9g = void 0, this.DqC = 0, this.xqC = 0
    }
}(exports.KeepFollowingMoveLogic = KeepFollowingMoveLogic)
.Lz = Vector_1.Vector.Create(), KeepFollowingMoveLogic.Z_e = Transform_1.Transform.Create();
//# sourceMappingURL=KeepFollowingMoveLogic.js.map
