"use strict";
var __decorate = this && this.__decorate || function (e, t, i, n) {
    var o, s = arguments.length,
        h = s < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(e, t, i, n);
    else
        for (var a = e.length - 1; 0 <= a; a--)(o = e[a]) && (h = (s < 3 ? o(h) : 3 < s ? o(t, i, h) : o(t, i)) ||
            h);
    return 3 < s && h && Object.defineProperty(t, i, h), h
};
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.SceneItemMoveComponent = exports.SceneItemSplineMoveAtDynamicSpeedEditableParam = exports
    .SceneItemSplineMoveAtDynamicSpeedParam = exports.SceneItemSplineMoveAtConstantTimeParam = exports.MoveTarget =
    void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../../Core/Net/Net"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    IAction_1 = require("../../../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    SceneItemSplineMoveTask_1 = require("../../../../LevelGamePlay/SplineMoveTask/SceneItemSplineMoveTask"),
    SceneItemSplineMoveTaskDefine_1 = require("../../../../LevelGamePlay/SplineMoveTask/SceneItemSplineMoveTaskDefine"),
    SceneItemSplineMoveTaskUtils_1 = require("../../../../LevelGamePlay/SplineMoveTask/SceneItemSplineMoveTaskUtils"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SCENEITEM_MOVE_DEBUG_KEY = "SCENEITEM_MOVE_DEBUG",
    OFFSET = 100;
class MoveTarget {
    constructor(e, t, i = 0, n = -1, o = -1) {
        this.TargetPosData = e, this.MoveTime = t, this.StayTime = i, this.MaxSpeed = n, this.Acceleration = o
    }
}
exports.MoveTarget = MoveTarget;
class SceneItemSplineMoveBaseParam {
    constructor(e) {
        this.Spline = e, this.IsCycle = !1, this.IsKeepLookAt = !1, this.StartDis = -1, this.EndDis = -1
    }
}
class SceneItemSplineMoveAtConstantTimeParam extends SceneItemSplineMoveBaseParam {
    constructor() {
        super(...arguments), this.IsRepeat = !1, this.TimeSec = 0, this.TimeDisCurve = void 0, this
            .StartTimeOffset = 0
    }
}
exports.SceneItemSplineMoveAtConstantTimeParam = SceneItemSplineMoveAtConstantTimeParam;
class SceneItemSplineMoveAtDynamicSpeedParam extends SceneItemSplineMoveBaseParam {
    constructor() {
        super(...arguments), this.MaxMoveTimes = -1, this.InitSpeed = 0, this.TargetSpeed = 0, this.Acceleration = 0
    }
}
exports.SceneItemSplineMoveAtDynamicSpeedParam = SceneItemSplineMoveAtDynamicSpeedParam;
class SceneItemSplineMoveAtDynamicSpeedEditableParam {
    constructor() {
        this.CurrentSpeed = void 0, this.TargetSpeed = void 0, this.Acceleration = void 0
    }
    Clear() {
        this.CurrentSpeed = void 0, this.TargetSpeed = void 0, this.Acceleration = void 0
    }
    Equals(e) {
        return !!e && this.CurrentSpeed === e.CurrentSpeed && this.TargetSpeed === e.TargetSpeed && this
            .Acceleration === e.Acceleration
    }
}
exports.SceneItemSplineMoveAtDynamicSpeedEditableParam = SceneItemSplineMoveAtDynamicSpeedEditableParam;
let SceneItemMoveComponent = class SceneItemMoveComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.o4o = void 0, this.Nln = void 0, this.Oln = void 0,
            this.EIe = void 0, this.Lie = void 0, this.U4u = void 0, this.CZu = 0, this.kln = !1, this.ZPl = !1,
            this.Anr = Vector_1.Vector.Create(), this.Fln = [], this._ii = 1, this._ae = Vector_1.Vector
            .Create(), this.Due = Vector_1.Vector.Create(), this.Vln = Vector_1.Vector.Create(), this.Hln = -0,
            this.jln = !1, this.Wln = !1, this.H7u = !1, this.ued = () => {
                this.o4o?.IsValid() && this.o4o.IsMoving(!0) && (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "SceneItem", 39, "当前SceneItem移动时被删除，保底停止移动", ["EntityId", this.Entity.Id], [
                        "PbDataId", this.EIe?.GetPbDataId()
                    ]), this.StopMove(!0))
            }, this.pZu = e => {
                this.vZu(e)
            }, this.Xd_ = [], this.yZu = () => {
                var e = this.CZu;
                this.CZu = 0, this.Lie?.RemoveTag(-1837945403), 1 === e ? this.SZu() : 2 === e && this.MZu()
            }, this.SZu = () => {
                this.ActorComp?.ResetAllCachedTime(), this.EZu(), this.IZu(), EventSystem_1.EventSystem
                    .EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemMoveStopped, this.Entity)
            }, this.MZu = () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39, "SceneItemMoveComponent 样条移动停止", [
                        "EntityId", this.Entity.Id
                    ]), this.ActorComp?.ResetAllCachedTime(), this.jln = !1, this.EZu(), this.IZu(),
                    EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName
                        .OnSceneItemMoveStopped, this.Entity), EventSystem_1.EventSystem.EmitWithTarget(this
                        .Entity, EventDefine_1.EEventName.OnSceneItemSplineMoveStopped, this.Entity)
            }, this.Nbu = [], this.Fbu = []
    }
    static get Dependencies() {
        return [218, 0]
    }
    get IsMovingPrepareCompleted() {
        return this.Wln
    }
    get IsMoving() {
        return Info_1.Info.EnableForceTick ? 0 < this.Fln.length || 0 === this._ii : this
            .IsMovingPrepareCompleted ? this.o4o.IsMoving() : 0 < this.Fln.length
    }
    get ForceSyncing() {
        return this.ZPl
    }
    set ForceSyncing(e) {
        this.ZPl = e, this.ZPl && this.Nln?.SetEnableMovementSync(!0, "SceneItemMoveComponent ForceSyncing")
    }
    IsSplineMoving() {
        return !!this.IsMovingPrepareCompleted && !!this.o4o?.IsValid() && 0 !== this.o4o.GetSplineRunState()
    }
    GetDistanceAloneSpline() {
        return this.IsMovingPrepareCompleted ? this.o4o.GetDistanceAlongSpline() : 0
    }
    OnInitData() {
        return this.EIe = this.Entity.GetComponent(0), !0
    }
    OnStart() {
        var e;
        return this.ActorComp = this.Entity.GetComponent(218), this.Nln = this.Entity.GetComponent(172), this
            .Oln = this.Entity.GetComponent(144), this.Lie = this.Entity.GetComponent(221), this.U4u = this
            .Entity.GetComponent(333), this.Nln?.SetEnableMovementSync(!1, "SceneItemMoveComponent OnStart"),
            this.EIe && this.EIe.GetPbEntityInitData() && (this.Entity.GameBudgetConfig.GroupName.op_Equality(
                    FNameUtil_1.FNameUtil.GetDynamicFName("MoveSceneItemEntity")) && (this.H7u = !0), Info_1
                .Info.EnableForceTick || (this.o4o = this.ActorComp.Owner.GetComponentByClass(UE
                        .KuroSceneItemMoveComponent.StaticClass()), this.o4o?.IsValid() || (this.o4o = this
                        .ActorComp.Owner.AddComponentByClass(UE.KuroSceneItemMoveComponent.StaticClass(), !1,
                            new UE.Transform, !1)), this.o4o.Kuro_SetGravityDirect(this.ActorComp
                        .ActorGravityDirectProxy.ToUeVectorOld()), this.o4o.SetTickingMoveEnable(!1), this.TZu(
                        this.pZu), this.Qbu(this.yZu), this.H7u && this.o4o.SetKuroOnlyTickOutside(!0), (e =
                        ModelManager_1.ModelManager.CreatureModel?.GetEntityById(this.Entity.Id)) && !
                    EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity, this
                    .ued) && EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, e, EventDefine_1.EEventName
                        .RemoveEntity, this.ued), ModelManager_1.ModelManager.AvoidanceModel.UseRVOAvoidance &&
                    (this.o4o.SetAvoidanceGroupMask(ModelManager_1.ModelManager.AvoidanceModel
                            .SceneItemAvoidanceGroupMask), this.o4o.SetGroupsToAvoidMask(ModelManager_1
                            .ModelManager.AvoidanceModel.SceneItemGroupsToAvoidMask), this.o4o.AvoidanceRadius =
                        ModelManager_1.ModelManager.AvoidanceModel.SceneItemAvoidanceRadius, this.o4o
                        .SetAvoidanceEnabled(!0)))), !0
    }
    OnEnd() {
        return this.o4o?.IsValid() && (this.bZu(this.pZu), this.jbu(this.yZu)), EventSystem_1.EventSystem
            .RemoveAllTargetUseKey(this), !0
    }
    OnActivate() {
        if (!Info_1.Info.EnableForceTick && 0 < this.Fln.length) {
            for (const e of this.Fln) this.o4o.AddMoveTarget(new UE.VectorDouble(e.TargetPosData.X ?? 0, e
                .TargetPosData.Y ?? 0, e.TargetPosData.Z ?? 0), e.MoveTime, e.StayTime);
            this.CZu = 1, this.Fln = [], this.o4o.SetTickingMoveEnable(!0), this.Oln.IsMoving = !0
        }
        this.Wln = !0, this.EIe?.PbMoveSplineId && this.OnRecvSyncSplineMoving(this.EIe.PbMoveSplineId, this.EIe
            .PbMoveSplineConfig, this.EIe.PbMoveSplineSceneItemRuntimeData)
    }
    Kln() {
        return Vector_1.Vector.DistSquared(this._ae, this.Vln) >= this.Hln
    }
    OnTick(e) {
        this.H7u && this.U4u?.TickMovement(e), this.Oln.IsMoving ? this.IsMoving && 2 !== this.o4o
            .GetSimpleRunState() || (this.Oln.IsMoving = !1) : this.IsMoving && 1 === this.o4o
            .GetSimpleRunState() && (this.Oln.IsMoving = !0), !this.kln || this.IsMoving || this.ForceSyncing ||
            (this.kln = !1, this.Nln?.GetEnableMovementSync() && this.Nln?.SetEnableMovementSync(!1,
                "SceneItemMoveComponent MoveStop"))
    }
    OnForceTick(e) {
        var t, i;
        super.OnTick(e), 0 === this._ii ? (this.Anr.Addition(this.ActorComp.ActorLocationProxy, this.Vln), this
            .Kln() ? (this.ActorComp.SetActorLocation(this.Due.ToUeVector()), this._ii = 1) : this.ActorComp
            .SetActorLocation(this.Vln.ToUeVector())) : this.Fln && 0 !== this.Fln.length && (t = this.Fln[
                0], this.Fln.splice(0, 1), this.Due = Vector_1.Vector.Create(t.TargetPosData.X, t
                .TargetPosData.Y, t.TargetPosData.Z), t.MoveTime <= MathUtils_1.MathUtils.KindaSmallNumber ?
            this.ActorComp.SetActorLocation(this.Due.ToUeVector()) : (this._ae.DeepCopy(this.ActorComp
                    .ActorLocationProxy), this.Hln = Vector_1.Vector.DistSquared(this._ae, this.Due), i =
                Vector_1.Vector.Create(), this.Due.Subtraction(this._ae, i), i.Division(t.MoveTime *
                    TimeUtil_1.TimeUtil.InverseMillisecond / e, i), this.Anr = i, this._ii = 0))
    }
    AddSimpleRotation(e, t, i, n) {
        this.o4o.InitRotationData(e, !1), this.o4o.AddRotationStep(t.ToUeRotator(), i.ToUeRotator(), n, 0,
            void 0), this.o4o.StartRotate()
    }
    bSa(e) {
        var t;
        !Info_1.Info.EnableForceTick && this.IsMovingPrepareCompleted ? (t = Vector_1.Vector.Create(e
                .TargetPosData.X ?? 0, e.TargetPosData.Y ?? 0, e.TargetPosData.Z ?? 0), this.o4o
            .AddMoveTarget(t.ToUeVector(), e.MoveTime, e.StayTime, e.MaxSpeed, e.Acceleration), this.CZu =
            1, this.o4o.SetTickingMoveEnable(!0), t = Vector_1.Vector.Dist(t, this.ActorComp
                .ActorLocationProxy), 0 === this.o4o.GetSimpleRunState() && t > OFFSET && (this.Oln
                .IsMoving = !0)) : this.Fln.push(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 31,
            "添加路径点", ["moveTargetX", e.TargetPosData.X], ["moveTargetY", e.TargetPosData.Y], ["moveTargetZ",
                e.TargetPosData.Z
            ], ["Time", e.MoveTime])
    }
    AddMoveTarget(t) {
        if (this.jln) Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31, "当前SceneItem正在巡逻中,不可再添加目标点", [
            "PbDataId", this.EIe?.GetPbDataId()
        ]);
        else {
            let e = void 0;
            var i;
            e = t instanceof MoveTarget ? t : (i = t.MoveMotion?.Type === IAction_1.EMoveMotion.VariableMotion ?
                    -1 : t.MoveMotion?.Time ?? 0, new MoveTarget(t.Point, i)), this.bSa(e), ModelManager_1
                .ModelManager.GameModeModel.IsMulti && this.RequestMoveToTarget(e)
        }
    }
    GetNextTarget() {
        var e, t;
        return this.o4o?.IsValid() ? (e = (0, puerts_1.$ref)(new UE.VectorDouble), t = (0, puerts_1.$ref)(new UE
            .VectorDouble), {
            HasTarget: this.o4o.GetNextMoveTarget(e, t),
            Target: (0, puerts_1.$unref)(e),
            Velocity: (0, puerts_1.$unref)(t)
        }) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31, "SceneItemMoveComponent不存在", [
            "PbDataId", this.EIe?.GetPbDataId()
        ], ["IsEntityInit", this.Entity.IsInit]), {
            HasTarget: !1,
            Target: new UE.VectorDouble,
            Velocity: new UE.VectorDouble
        })
    }
    RequestMoveToTarget(e) {
        var t = Protocol_1.Aki.Protocol.d0a.create();
        t.M0a = Protocol_1.Aki.Protocol.E0a.create(), t.M0a.F4n = this.ActorComp.CreatureData
            .GetCreatureDataId(), t.M0a.P5n = {
                X: e.TargetPosData.X,
                Y: e.TargetPosData.Y,
                Z: e.TargetPosData.Z
            }, t.M0a.g0a = e.MoveTime, t.M0a.f0a = e.StayTime, t.M0a.v0a = e.MaxSpeed, t.M0a.p0a = e
            .Acceleration, Net_1.Net.Call(16737, t, e => {})
    }
    HandleMoveToTarget(e) {
        e = new MoveTarget({
            X: e.M0a.P5n.X,
            Y: e.M0a.P5n.Y,
            Z: e.M0a.P5n.Z
        }, e.M0a.g0a, e.M0a.f0a, e.M0a.v0a, e.M0a.p0a);
        this.bSa(e)
    }
    StartSplineMoveTask(e) {
        this.GetCurSplineMoveTask() && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 39,
                "SceneItemMoveComponent 样条移动任务未结束时开始新任务，清除旧任务", ["EntityId", this.Entity.Id]),
            ControllerHolder_1.ControllerHolder.SplineMoveTaskController.EndEntityTasks(this.Entity.Id));
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.Entity.Id);
        SceneItemSplineMoveTask_1.SceneItemSplineMoveTask.Create(t, e)
            .StartTask()
    }
    SwitchSplineMoveTask(e) {
        var t = this.GetCurSplineMoveTask(),
            i = t?.IsEnableSplineMoveSync ?? !1,
            n = e?.EnableSplineMoveSync ?? !1;
        i && n ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
            "[SceneItemMoveComponent.SwitchSplineMoveTask] 切换样条移动,新旧task都需要走样条协议同步，将使用Switch协议切换样条移动", [
                "EntityId", this.Entity.Id
            ]), t.MarkSuppressSplineMoveSyncOnEnd(), t.EndTask(!1), this.StartSplineMoveTask({
            ...e,
            UseSplineMoveSyncSwitchOnStart: !0
        })) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
            "[SceneItemMoveComponent.SwitchSplineMoveTask] 切换样条移动,新旧task至少有一个不走样条协议同步，将使用Stop+Start的方式切换样条移动",
            ["EntityId", this.Entity.Id]), t && t.EndTask(!1), this.StartSplineMoveTask({
            ...e,
            UseSplineMoveSyncSwitchOnStart: !1
        }))
    }
    GetCurSplineMoveTask() {
        var e = ControllerHolder_1.ControllerHolder.SplineMoveTaskController.GetEntityCurSplineMoveTask(this
            .Entity.Id);
        if (e) return e
    }
    StartSplineMoveAtConstantTimeImplement(e, t, i = !0) {
        if (this.EIe?.GetRemoveState()) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39,
            "SceneItemMoveComponent 样条移动(ConstantTime)开始失败，Entity已删除", ["EntityId", this.Entity.Id], [
                "PbDataId", this.EIe.GetPbDataId()
            ]), !1;
        if (!this.o4o.StartMoveWithSplineAtConstantTime(e.Spline, e.IsRepeat, e.IsCycle, e.IsKeepLookAt, e
                .TimeSec, e.TimeDisCurve, e.StartTimeOffset, e.StartDis, e.EndDis)) return Log_1.Log
        .CheckError() && Log_1.Log.Error("SceneItem", 39,
            "SceneItemMoveComponent 样条移动(ConstantTime)开始失败", ["EntityId", this.Entity.Id], ["PbDataId",
                this.EIe?.GetPbDataId()
            ]), !1;
        if (this.jln = !0, this.kln = i, this.Nln?.SetEnableMovementSync(i,
                "SceneItemMoveComponent StartPatrolAtConstantTime"), this.CZu = 2, this.Lie?.AddTag(-
            1837945403), t) {
            const n = () => {
                this.RemoveStopMoveCallback(n), t()
            };
            this.AddStopMoveCallback(n)
        }
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
            "SceneItemMoveComponent 样条移动(ConstantTime)开始", ["EntityId", this.Entity.Id], ["PbDataId", this
                .EIe?.GetPbDataId()
            ]), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName
            .OnSceneItemSplineMoveStarted, this.Entity), !0
    }
    StartSplineMoveAtDynamicSpeedImplement(e, t, i = !0) {
        if (this.EIe?.GetRemoveState()) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39,
            "SceneItemMoveComponent 样条移动(DynamicSpeed)开始失败，Entity已删除", ["EntityId", this.Entity.Id], [
                "PbDataId", this.EIe.GetPbDataId()
            ]), !1;
        if (!this.o4o.StartMoveWithSplineAtDynamicSpeed(e.Spline, e.MaxMoveTimes, e.IsCycle, e.IsKeepLookAt, e
                .InitSpeed, e.Acceleration, e.TargetSpeed, e.StartDis, e.EndDis)) return Log_1.Log
        .CheckError() && Log_1.Log.Error("SceneItem", 39, "SceneItemMoveComponent 样条移动(DynamicSpeed)开始失败", [
                "EntityId", this.Entity.Id
            ], ["PbDataId", this.EIe?.GetPbDataId()]), !1;
        if (this.jln = !0, this.kln = i, this.Nln?.SetEnableMovementSync(i,
                "SceneItemMoveComponent StartPatrolAtDynamicSpeed"), this.CZu = 2, this.Lie?.AddTag(-
            1837945403), t) {
            const n = () => {
                this.RemoveStopMoveCallback(n), t()
            };
            this.AddStopMoveCallback(n)
        }
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
            "SceneItemMoveComponent 样条移动(DynamicSpeed)开始", ["EntityId", this.Entity.Id], ["PbDataId", this
                .EIe?.GetPbDataId()
            ]), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName
            .OnSceneItemSplineMoveStarted, this.Entity), !0
    }
    UpdatePatrolAtDynamicSpeedEditableParam(e) {
        var t, i, n;
        return !(!this.IsSplineMoving() || !this.o4o) && (n = this.o4o.SplineMoveData.DynamicSpeedData, t = e
            .CurrentSpeed ?? n.CurrentSpeed, i = e.Acceleration ?? n.Acceleration, e = e.TargetSpeed ?? n
            .TargetSpeed, (n = this.o4o.UpdateDynamicSpeedSplineMoveParams(t, i, e)) ? (ModelManager_1
                .ModelManager.SundryModel?.GetModuleDebugLevel(SCENEITEM_MOVE_DEBUG_KEY) && Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("SceneItem", 39, "SceneItemMoveComponent 更新样条移动参数", [
                    "EntityId", this.Entity.Id
                ], ["PbDataId", this.EIe?.GetPbDataId()], ["当前速度", t], ["加速度", i], ["目标速度", e]), n) : (Log_1
                .Log.CheckError() && Log_1.Log.Error("SceneItem", 39, "SceneItemMoveComponent 更新样条移动动态参数失败",
                    ["EntityId", this.Entity.Id], ["PbDataId", this.EIe?.GetPbDataId()]), !1))
    }
    UpdateSplineMoveDistance(e) {
        return !(!this.IsSplineMoving() || !this.o4o) && this.o4o.UpdateSplineMoveDistance(e)
    }
    UpdateSplineMoveDistanceByPos(e) {
        return !(!this.IsSplineMoving() || !this.o4o) && this.o4o.UpdateSplineMoveDistanceByPosition(e
            .ToUeVector())
    }
    UpdateSplineMoveDistanceByRuntimeData(e, t = SceneItemSplineMoveTaskDefine_1
        .SCENEITEM_SPLINEMOVE_SYNC_DIST_DEVIATION_TOLERANCE) {
        if (this.IsSplineMoving() && this.o4o) {
            if (void 0 !== e.DistanceAloneSpline && 0 <= e.DistanceAloneSpline)
            return SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
                .CheckSplineMoveDistanceNearlyEqual(e.DistanceAloneSpline, this.o4o
                .GetDistanceAlongSpline(), t) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
                    "[SceneItemMoveComponent.UpdateSplineMoveDistanceByRuntimeData] 样条移动进度相差过小，不更新", [
                        "EntityId", this.Entity.Id
                    ], ["PbDataId", this.EIe?.GetPbDataId()], ["OldDistanceAlongSpline", this.o4o
                        .GetDistanceAlongSpline()
                    ], ["NewDistanceAlongSpline", e.DistanceAloneSpline]), !1) : (Log_1.Log.CheckInfo() &&
                    Log_1.Log.Info("SceneItem", 39,
                        "[SceneItemMoveComponent.UpdateSplineMoveDistanceByRuntimeData] 更新样条移动进度", [
                            "EntityId", this.Entity.Id
                        ], ["PbDataId", this.EIe?.GetPbDataId()], ["OldDistanceAlongSpline", this.o4o
                            .GetDistanceAlongSpline()
                        ], ["NewDistanceAlongSpline", e.DistanceAloneSpline]), this
                    .UpdateSplineMoveDistance(e.DistanceAloneSpline), !0);
            if (e.CurPos) {
                if (!SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
                    .CheckSplineMoveLocationNearlyEqual(this.ActorComp.ActorLocationProxy, e.CurPos, t))
                return Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
                        "[SceneItemMoveComponent.UpdateSplineMoveDistanceByRuntimeData] 更新样条移动进度", [
                            "EntityId", this.Entity.Id
                        ], ["PbDataId", this.EIe?.GetPbDataId()], ["OldPos", this.ActorComp
                            .ActorLocationProxy
                        ], ["NewPos", e.CurPos]), this.UpdateSplineMoveDistanceByPos(e.CurPos), !0;
                Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
                    "[SceneItemMoveComponent.UpdateSplineMoveDistanceByRuntimeData] 样条移动进度相差过小，不更新", [
                        "EntityId", this.Entity.Id
                    ], ["PbDataId", this.EIe?.GetPbDataId()], ["OldPos", this.ActorComp.ActorLocationProxy],
                    ["NewPos", e.CurPos])
            }
        }
        return !1
    }
    UpdateSplineMoveRotationByRuntimeData(e, t = SceneItemSplineMoveTaskDefine_1
        .SCENEITEM_SPLINEMOVE_SYNC_ROT_RAD_DEVIATION_TOLERANCE) {
        if (this.IsSplineMoving() && this.o4o && e.CurRot) {
            if (MathUtils_1.MathUtils.CommonTempRotator.DeepCopy(e.CurRot), !SceneItemSplineMoveTaskUtils_1
                .SceneItemSplineMoveTaskUtils.CheckSplineMoveRotatorNearlyEqual(MathUtils_1.MathUtils
                    .CommonTempRotator, this.ActorComp.ActorRotationProxy, t)) return Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("SceneItem", 39,
                    "[SceneItemMoveComponent.UpdateSplineMoveRotationByRuntimeData] 更新样条移动旋转", ["EntityId",
                        this.Entity.Id
                    ], ["PbDataId", this.EIe?.GetPbDataId()], ["OldRot", this.ActorComp.ActorRotationProxy],
                    ["NewRot", e.CurRot]), this.o4o.GetOwner()
                ?.K2_SetActorRotation(MathUtils_1.MathUtils.CommonTempRotator.ToUeRotator(), !1), !0;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
                "[SceneItemMoveComponent.UpdateSplineMoveRotationByRuntimeData] 样条移动旋转相差过小，不更新", [
                    "EntityId", this.Entity.Id
                ], ["PbDataId", this.EIe?.GetPbDataId()], ["OldRot", this.ActorComp.ActorRotationProxy], [
                    "NewRot", e.CurRot
                ])
        }
        return !1
    }
    GetSplineMoveDynamicSpeedData() {
        if (this.o4o?.IsMoving()) return this.o4o.SplineMoveData.DynamicSpeedData
    }
    OnRecvSyncSplineMoving(e, t, i) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 39,
            "[SceneItemMoveComponent.OnRecvSyncSplineMoving] 更新样条移动task", ["EntityId", this.Entity.Id], [
                "PbDataId", this.EIe?.GetPbDataId()
            ], ["SplineEntityId", e]);
        var n, o = SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils.CreateDefaultGeneralConfig();
        SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils.ParseProtoSplineMoveConfigToGeneralConfig(e,
                t, o) ? (t = SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
                .CreateDefaultGeneralRuntimeData(), SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
                .ParseProtoSplineMoveRuntimeDataToGeneralRuntimeData(i, t) ? (i = this.GetCurSplineMoveTask()) ?
                i.CheckSplineMoveConfigEqual(o) ? this.IsSplineMoving() ? (Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("SceneItem", 39,
                        "[SceneItemMoveComponent.OnRecvSyncSplineMoving] 当前样条移动task参数与同步信息相同，更新样条运行时数据", [
                            "EntityId", this.Entity.Id
                        ], ["PbDataId", this.EIe?.GetPbDataId()], ["SplineEntityId", e], [
                            "SplineMoveRuntimeData", t
                        ], ["SplineMoveConfig", o]), n = !1, (n = (n ||= this
                            .UpdateSplineMoveDistanceByRuntimeData(t)) || this
                        .UpdateSplineMoveRotationByRuntimeData(t)) && this.U4u?.TickMovement(0, !0)) : (Log_1
                    .Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
                        "[SceneItemMoveComponent.OnRecvSyncSplineMoving] 当前样条移动task未在进行样条移动，中断并开始新的样条移动task", [
                            "EntityId", this.Entity.Id
                        ], ["SplineEntityId", e], ["SplineMoveRuntimeData", t], ["SplineMoveConfig", o]), i
                    .EndTask(!1), this.StartSplineMoveTask({
                        SplineId: e,
                        SplineMoveConfig: o,
                        EnableSplineMoveSync: !0,
                        EnableMovementSync: !1,
                        NeedMoveToStartPoint: !1,
                        SplineMoveRuntimeData: t
                    })) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
                    "[SceneItemMoveComponent.OnRecvSyncSplineMoving] 当前样条移动task参数与同步信息不同，中断并开始新的样条移动task", [
                        "EntityId", this.Entity.Id
                    ], ["PbDataId", this.EIe?.GetPbDataId()], ["SplineEntityId", e], [
                        "SplineMoveRuntimeData", t
                    ], ["SplineMoveConfig", o]), i.EndTask(!1), this.StartSplineMoveTask({
                    SplineId: e,
                    SplineMoveConfig: o,
                    EnableSplineMoveSync: !0,
                    EnableMovementSync: !1,
                    NeedMoveToStartPoint: !1,
                    SplineMoveRuntimeData: t
                })) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
                    "[SceneItemMoveComponent.OnRecvSyncSplineMoving] 当前没有样条移动task，直接开始新的样条移动task", [
                        "EntityId", this.Entity.Id
                    ], ["PbDataId", this.EIe?.GetPbDataId()], ["SplineEntityId", e], [
                        "SplineMoveRuntimeData", t
                    ], ["SplineMoveConfig", o]), this.StartSplineMoveTask({
                    SplineId: e,
                    SplineMoveConfig: o,
                    EnableSplineMoveSync: !0,
                    EnableMovementSync: !1,
                    NeedMoveToStartPoint: !1,
                    SplineMoveRuntimeData: t
                })) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39,
                    "[SceneItemMoveComponent.OnRecvSyncSplineMoving] 解析样条移动协议中的样条移动运行时数据失败", ["EntityId", this
                        .Entity.Id
                    ], ["PbDataId", this.EIe?.GetPbDataId()], ["SplineEntityId", e])) : Log_1.Log
        .CheckError() && Log_1.Log.Error("SceneItem", 39,
                "[SceneItemMoveComponent.OnRecvSyncSplineMoving] 解析样条移动协议中的样条移动配置失败", ["EntityId", this.Entity
                    .Id
                ], ["PbDataId", this.EIe?.GetPbDataId()], ["SplineEntityId", e])
    }
    OnRecvSyncSplineStop(e, t, i) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
            "[SceneItemMoveComponent.OnRecvSyncSplineStop] 停止样条移动task", ["EntityId", this.Entity.Id], [
                "PbDataId", this.EIe?.GetPbDataId()
            ], ["SplineEntityId", e]);
        var n, o = SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils.CreateDefaultGeneralConfig();
        SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils.ParseProtoSplineMoveConfigToGeneralConfig(e,
                t, o) ? (t = SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
                .CreateDefaultGeneralRuntimeData(), SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
                .ParseProtoSplineMoveRuntimeDataToGeneralRuntimeData(i, t) ? (i = this.GetCurSplineMoveTask()) ?
                i.CheckSplineMoveConfigEqual(o) ? (this.o4o && this.IsSplineMoving() && (n = !1, n = (n ||= this
                            .UpdateSplineMoveDistanceByRuntimeData(t, 0)) || this
                        .UpdateSplineMoveRotationByRuntimeData(t, 0)) && this.U4u?.TickMovement(0, !0), i
                    .EndTask(!0)) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39,
                    "[SceneItemMoveComponent.OnRecvSyncSplineStop] 当前样条移动task参数与同步信息不同，不处理停止", ["EntityId", this
                        .Entity.Id
                    ], ["PbDataId", this.EIe?.GetPbDataId()], ["SplineEntityId", e], ["SplineMoveRuntimeData",
                        t], ["SplineMoveConfig", o]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
                    "[SceneItemMoveComponent.OnRecvSyncSplineStop] 当前没有样条移动task，不需要处理停止", ["EntityId", this
                        .Entity.Id
                    ], ["PbDataId", this.EIe?.GetPbDataId()], ["SplineEntityId", e], ["SplineMoveRuntimeData",
                        t], ["SplineMoveConfig", o]) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem",
                    39, "[SceneItemMoveComponent.OnRecvSyncSplineStop] 解析样条移动协议中的样条移动运行时数据失败", ["EntityId", this
                        .Entity.Id
                    ], ["PbDataId", this.EIe?.GetPbDataId()], ["SplineEntityId", e])) : Log_1.Log
        .CheckError() && Log_1.Log.Error("SceneItem", 39,
                "[SceneItemMoveComponent.OnRecvSyncSplineStop] 解析样条移动协议中的样条移动配置失败", ["EntityId", this.Entity
                .Id], ["PbDataId", this.EIe?.GetPbDataId()], ["SplineEntityId", e])
    }
    OnRecvSyncSplineInterrupt(e, t, i) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
            "[SceneItemMoveComponent.OnRecvSyncSplineInterrupt] 中断样条移动task", ["EntityId", this.Entity.Id], [
                "PbDataId", this.EIe?.GetPbDataId()
            ], ["SplineEntityId", e]);
        var n, o = SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils.CreateDefaultGeneralConfig();
        SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils.ParseProtoSplineMoveConfigToGeneralConfig(e,
                t, o) ? (t = SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
                .CreateDefaultGeneralRuntimeData(), SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
                .ParseProtoSplineMoveRuntimeDataToGeneralRuntimeData(i, t) ? (i = this.GetCurSplineMoveTask()) ?
                i.CheckSplineMoveConfigEqual(o) ? (this.o4o && this.IsSplineMoving() && (n = !1, n = (n ||= this
                            .UpdateSplineMoveDistanceByRuntimeData(t, 0)) || this
                        .UpdateSplineMoveRotationByRuntimeData(t, 0)) && this.U4u?.TickMovement(0, !0), i
                    ?.EndTask(!1)) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39,
                    "[SceneItemMoveComponent.OnRecvSyncSplineInterrupt] 当前样条移动task参数与同步信息不同，不处理中断", ["EntityId",
                        this.Entity.Id
                    ], ["PbDataId", this.EIe?.GetPbDataId()], ["SplineEntityId", e], ["SplineMoveRuntimeData",
                        t], ["SplineMoveConfig", o]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
                    "[SceneItemMoveComponent.OnRecvSyncSplineInterrupt] 当前没有样条移动task，不需要处理中断", ["EntityId", this
                        .Entity.Id
                    ], ["PbDataId", this.EIe?.GetPbDataId()], ["SplineEntityId", e], ["SplineMoveRuntimeData",
                        t], ["SplineMoveConfig", o]) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem",
                    39, "[SceneItemMoveComponent.OnRecvSyncSplineInterrupt] 解析样条移动协议中的样条移动运行时数据失败", ["EntityId",
                        this.Entity.Id
                    ], ["PbDataId", this.EIe?.GetPbDataId()], ["SplineEntityId", e])) : Log_1.Log
        .CheckError() && Log_1.Log.Error("SceneItem", 39,
                "[SceneItemMoveComponent.OnRecvSyncSplineInterrupt] 解析样条移动协议中的样条移动配置失败", ["EntityId", this
                    .Entity.Id
                ], ["PbDataId", this.EIe?.GetPbDataId()], ["SplineEntityId", e])
    }
    OnRecvSyncSplineSwitch(e, t, i) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
            "[SceneItemMoveComponent.OnRecvSyncSplineSwitch] 接收切换样条移动", ["EntityId", this.Entity.Id], [
                "PbDataId", this.EIe?.GetPbDataId()
            ], ["NewSplineEntityId", e]);
        var n = SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils.CreateDefaultGeneralConfig();
        SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils.ParseProtoSplineMoveConfigToGeneralConfig(e,
            t, n) ? (t = SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
            .CreateDefaultGeneralRuntimeData(), SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
            .ParseProtoSplineMoveRuntimeDataToGeneralRuntimeData(i, t) ? this.SwitchSplineMoveTask({
                SplineId: e,
                SplineMoveConfig: n,
                EnableSplineMoveSync: !0,
                EnableMovementSync: !1,
                NeedMoveToStartPoint: !1,
                SplineMoveRuntimeData: t
            }) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39,
                "[SceneItemMoveComponent.OnRecvSyncSplineSwitch] 解析样条移动协议中的运行时数据失败", ["EntityId", this
                    .Entity.Id
                ], ["PbDataId", this.EIe?.GetPbDataId()], ["NewSplineEntityId", e])) : Log_1.Log
        .CheckError() && Log_1.Log.Error("SceneItem", 39,
            "[SceneItemMoveComponent.OnRecvSyncSplineSwitch] 解析样条移动协议中的新样条配置失败", ["EntityId", this.Entity
                .Id], ["PbDataId", this.EIe?.GetPbDataId()], ["NewSplineEntityId", e])
    }
    StopMove(e = !0, t = !0) {
        var i, n;
        Info_1.Info.EnableForceTick ? (this.Fln = [], this._ii = 1) : this.IsMovingPrepareCompleted ? (n = !!(
            i = this.o4o?.IsMoving(!0)) && 0 !== this.o4o?.GetSimpleRunState(), i && (n ? (Log_1.Log
            .CheckInfo() && Log_1.Log.Info("SceneItem", 39, "SceneItemMoveComponent 简单移动中断", [
                "EntityId", this.Entity.Id
            ], ["PbDataId", this.EIe?.GetPbDataId()]), EventSystem_1.EventSystem.EmitWithTarget(this
                .Entity, EventDefine_1.EEventName.OnSceneItemMoveBroken, this.Entity)) : (Log_1.Log
            .CheckInfo() && Log_1.Log.Info("SceneItem", 39, "SceneItemMoveComponent 样条移动中断", [
                "EntityId", this.Entity.Id
            ], ["PbDataId", this.EIe?.GetPbDataId()]), EventSystem_1.EventSystem.EmitWithTarget(this
                .Entity, EventDefine_1.EEventName.OnSceneItemMoveBroken, this.Entity), EventSystem_1
            .EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName
                .OnSceneItemSplineMoveBroken, this.Entity))), this.o4o.StopAllMove(e, t)) : this.Fln = []
    }
    TZu(e) {
        this.o4o.OnArrivePointCallback.Add(e)
    }
    bZu(e) {
        this.o4o.OnArrivePointCallback.Remove(e)
    }
    AddOnArrivePointCallback(e) {
        this.Xd_.includes(e) || this.Xd_.push(e)
    }
    RemoveOnArrivePointCallback(e) {
        e = this.Xd_.indexOf(e); - 1 !== e && this.Xd_.splice(e, 1)
    }
    ClearOnArrivePointCallbacks() {
        this.Xd_.length = 0
    }
    vZu(e) {
        for (const t of Array.from(this.Xd_)) t(e)
    }
    Qbu(e) {
        this.o4o.OnMoveStopCallback.Add(e)
    }
    jbu(e) {
        this.o4o.OnMoveStopCallback.Remove(e)
    }
    AddStopMoveCallback(e) {
        this.Nbu.includes(e) || this.Nbu.push(e)
    }
    RemoveStopMoveCallback(e) {
        e = this.Nbu.indexOf(e); - 1 !== e && this.Nbu.splice(e, 1)
    }
    ClearStopMoveCallback() {
        this.Nbu.length = 0
    }
    IZu() {
        for (const e of Array.from(this.Nbu)) e()
    }
    AddStopMoveCallbackWithEntity(e) {
        this.Fbu.includes(e) || this.Fbu.push(e)
    }
    RemoveStopMoveCallbackWithEntity(e) {
        e = this.Fbu.indexOf(e); - 1 !== e && this.Fbu.splice(e, 1)
    }
    ClearStopMoveCallbacksWithEntity() {
        this.Fbu.length = 0
    }
    EZu() {
        for (const e of Array.from(this.Fbu)) e(this.Entity)
    }
    GetDebugString() {
        let e = "";
        var t;
        return this.o4o?.IsValid() && (t = this.o4o.IsMoving(!0), e += `移动中: ${t}
`, t) && (t = this.o4o.GetSimpleRunState(), e += `简单移动状态: ${t}
`, t = this.o4o.GetSplineRunState(), e += `样条移动状态: ${t}
`, 0 !== t) && (t = this.o4o.SplineMoveData.DynamicSpeedData, e = (e = (e = (e = (e += `动态速度参数:
`) + `	CurrentSpeed: ${t.CurrentSpeed.toFixed(2)}
`) + `	TargetSpeed: ${t.TargetSpeed.toFixed(2)}
`) + `	Acceleration: ${t.Acceleration.toFixed(2)}
`) + `	EndDis: ${t.EndDis.toFixed(2)}
`, t = this.o4o.SplineMoveData.StaticTimeDisData, e = (e += `固定时间参数:
`) + `	TimeDisCurveValid: ${!!t.TimeDisCurve?.IsValid()}
`), e
    }
};
SceneItemMoveComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(142)], SceneItemMoveComponent), exports
    .SceneItemMoveComponent = SceneItemMoveComponent;
//# sourceMappingURL=SceneItemMoveComponent.js.map
