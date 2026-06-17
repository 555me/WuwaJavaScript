"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemSplineMoveTask = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    IUtil_1 = require("../../../UniverseEditor/Interface/IUtil"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    SceneItemMoveComponent_1 = require("../../NewWorld/SceneItem/Common/Component/SceneItemMoveComponent"),
    LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine"),
    SceneItemSplineMoveTaskUtils_1 = require("./SceneItemSplineMoveTaskUtils"),
    SplineMoveTaskBase_1 = require("./SplineMoveTaskBase"),
    MIN_SYNC_INTERVAL = 2500;
class SceneItemSplineMoveTask extends SplineMoveTaskBase_1.SplineMoveTaskBase {
    constructor(e, t) {
        super(e), this.SplineId = t, this.SplineComp = void 0, this.SplineData = void 0, this.ci1 = void 0, this
            .ui1 = void 0, this.di1 = !1, this.JHr = !1, this.CF0 = !1, this.pF0 = !1, this.nx = void 0, this
            .mi1 = !1, this.yk1 = !1, this.Sk1 = !1, this.ICl = void 0, this.TCl = void 0, this.enh = void 0,
            this.B7 = void 0, this.aYu = 0, this.hYu = !1, this.fi1 = 0, this.gi1 = () => {
                this.hYu = !0
            }, this.Ci1 = () => {
                5 <= this.aYu || (this.aYu = 5, this.EndTask(!this.hYu))
            }, this.Kd_ = !1, this.$d_ = e => {
                var t;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 42,
                    "[SceneItemSplineMoveTask] OnArrivePointIndexCallback", ["EntityId", this.EntityHandle
                        .Entity?.Id
                    ], ["index", e]), this.Kd_ || (this.Kd_ = !0, this.SplineData?.Type === IComponent_1
                    .ESplineType.ContinuesVariableSpeedMovement && (t = this.SplineData.Points[e]
                        .ConditionActions) && (e = LevelGeneralContextDefine_1.SplinePointArrivalContext
                        .Create(this.EntityHandle.Id, this.SplineId, e), e = this.nx ?
                        LevelGeneralContextDefine_1.CombinationContext.Create(this.nx, e) : e, this.vF0(t,
                            e)), this.Kd_ = !1)
            }
    }
    get IsEnableSplineMoveSync() {
        return this.di1
    }
    get IsEnableMovementSync() {
        return this.JHr
    }
    static Create(e, t) {
        var i = new SceneItemSplineMoveTask(e, t.SplineId);
        return i.ci1 = t.SplineMoveConfig, i.di1 = t.EnableSplineMoveSync, i.JHr = t.EnableMovementSync, i.ui1 =
            t.SplineMoveRuntimeData ?? {}, i.mi1 = t.NeedMoveToStartPoint, i.nx = t.Context ??
            LevelGeneralContextDefine_1.EntityContext.Create(e.Id), i.pF0 = t.UseSplineMoveSyncSwitchOnStart ??
            !1, i.B7 = t.Callback, i.di1 && i.JHr && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 39,
                "[SceneItemSplineMoveTask.Create] 同时开启样条移动协议同步和移动同步可能会发生冲突，关闭移动同步", ["EntityId", i
                    .EntityHandle.Id
                ], ["SplineId", i.SplineId]), i.JHr = !1), i.mi1 && i.di1 && (Log_1.Log.CheckWarn() && Log_1.Log
                .Warn("SceneItem", 39, "[SceneItemSplineMoveTask.Create] 开启缓动到样条起点后无法支持样条移动协议同步，关闭缓动到样条起点", [
                    "EntityId", i.EntityHandle.Id
                ], ["SplineId", i.SplineId]), i.mi1 = !1), i
    }
    CheckSplineMoveConfigEqual(e) {
        var t = this.ci1;
        return (0, IUtil_1.deepEquals)(t, e)
    }
    MarkSuppressSplineMoveSyncOnEnd() {
        this.CF0 = !0
    }
    OnStartTask() {
        var e;
        1 <= this.aYu || (this.aYu = 1, (e = this.EntityHandle.Entity?.GetComponent(142))
            ?.Valid ? this.Oih() && this.pi1() && this.vi1() ? (this.IsEnableSplineMoveSync && e.ActorComp
                ?.IsMoveAutonomousProxy && (this.pF0 ? (e = SceneItemSplineMoveTaskUtils_1
                        .SceneItemSplineMoveTaskUtils.ParseGeneralConfigToProtoConfig(this.ci1),
                        ControllerHolder_1.ControllerHolder.SyncSplineMoveController
                        .SendSyncSceneItemSplineMoveSwitch(this.EntityHandle.CreatureDataId, this.SplineId,
                            e, this.ui1.CurPos, this.ui1.CurRot)) : ControllerHolder_1.ControllerHolder
                    .SyncSplineMoveController.SendSyncSceneItemSplineMoveRunning(this.EntityHandle
                        .CreatureDataId, this.SplineId, this.ui1.DistanceAloneSpline, this.ui1.CurPos, this
                        .ui1.CurRot)), this.yi1()) : this.EndTask(!1) : (Log_1.Log.CheckError() && Log_1.Log
                .Error("LevelEvent", 39,
                    "[SceneItemSplineMoveTask.OnStartTask] 实体SceneItemMoveComponent not valid", ["EntityId",
                        this.EntityHandle.Id
                    ]), this.EndTask(!1)))
    }
    OnEndTask(e) {
        if (!(6 <= this.aYu)) {
            if (this.aYu = 6, this.enh)
                for (var [, t] of this.enh) t !== ResourceSystem_1.ResourceSystem.InvalidId && ResourceSystem_1
                    .ResourceSystem.CancelAsyncLoad(t);
            this.enh?.clear(), EventSystem_1.EventSystem.RemoveAllTargetUseKey(this);
            const i = this.EntityHandle.Entity?.GetComponent(142);
            if (i?.StopMove(), this.IsEnableSplineMoveSync && !this.CF0) {
                const i = this.EntityHandle.Entity?.GetComponent(142);
                i?.ActorComp?.IsMoveAutonomousProxy && this.lYu()
            }
            i?.RemoveOnArrivePointCallback(this.$d_), this.B7?.(e)
        }
    }
    OnTickTask(e) {
        this.IsEnableSplineMoveSync && (this.EntityHandle.Entity?.GetComponent(1))
            ?.IsMoveAutonomousProxy && 4 === this.aYu && (this.fi1 += e, this.fi1 < MIN_SYNC_INTERVAL || (this
                .fi1 = 0, this._Yu()))
    }
    lYu() {
        var e, t = this.EntityHandle.Entity?.GetComponent(1);
        t?.IsMoveAutonomousProxy && (e = t.ActorLocationProxy, t = t.ActorRotationProxy, ControllerHolder_1
            .ControllerHolder.SyncSplineMoveController.SendSyncSceneItemSplineMoveEnd(this.EntityHandle
                .CreatureDataId, this.SplineId, void 0, e, t, this.hYu))
    }
    _Yu() {
        var e = this.EntityHandle.Entity?.GetComponent(142);
        (this.EntityHandle.Entity?.GetComponent(1))
        ?.IsMoveAutonomousProxy && e?.IsSplineMoving() && this.yF0() && ControllerHolder_1.ControllerHolder
            .SyncSplineMoveController.SendSyncSceneItemSplineMoveRunning(this.EntityHandle.CreatureDataId, this
                .SplineId, this.ui1.DistanceAloneSpline, this.ui1.CurPos, this.ui1.CurRot)
    }
    yF0() {
        var e, t = this.EntityHandle.Entity?.GetComponent(142),
            i = this.EntityHandle.Entity?.GetComponent(1);
        return !(!i || !t?.IsSplineMoving() || !this.ui1 || (t = t.GetDistanceAloneSpline(), e = i
            .ActorLocationProxy, i = i.ActorRotationProxy, void 0 !== this.ui1.DistanceAloneSpline &&
            this.ui1.CurPos && this.ui1.CurRot && SceneItemSplineMoveTaskUtils_1
            .SceneItemSplineMoveTaskUtils.CheckSplineMoveDistanceNearlyEqual(this.ui1
                .DistanceAloneSpline, t) && SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
            .CheckSplineMoveLocationNearlyEqual(this.ui1.CurPos, e) && SceneItemSplineMoveTaskUtils_1
            .SceneItemSplineMoveTaskUtils.CheckSplineMoveRotatorNearlyEqual(this.ui1.CurRot, i)) || (
            this.ui1.DistanceAloneSpline = t, this.ui1.CurPos || (this.ui1.CurPos = Vector_1.Vector
                .Create()), this.ui1.CurPos.DeepCopy(e), this.ui1.CurRot || (this.ui1.CurRot = Rotator_1
                .Rotator.Create()), this.ui1.CurRot.DeepCopy(i), 0))
    }
    Si1() {
        EventSystem_1.EventSystem.HasWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName
                .OnSceneItemSplineMoveBroken, this.gi1) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(
                this, this.EntityHandle.Entity, EventDefine_1.EEventName.OnSceneItemSplineMoveBroken, this.gi1),
            EventSystem_1.EventSystem.HasWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName
                .OnSceneItemSplineMoveStopped, this.Ci1) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(
                this, this.EntityHandle.Entity, EventDefine_1.EEventName.OnSceneItemSplineMoveStopped, this.Ci1)
    }
    Oih() {
        var e = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(this.SplineId);
        if (!e) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 39,
            "[SceneItemSplineMoveTask.InitSplineData] 无法找到Spline EntityData", ["EntityId", this
                .EntityHandle.Id
            ], ["SplineId", this.SplineId]), !1;
        var t = (0, IComponent_1.getComponent)(e.ComponentsData, "SplineComponent");
        if (!t) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 39,
            "[SceneItemSplineMoveTask.InitSplineData] 无法找到SplineComponent配置", ["EntityId", this
                .EntityHandle.Id
            ], ["SplineId", this.SplineId]), !1;
        t = t.Option;
        if (t.Type !== IComponent_1.ESplineType.Patrol && t.Type !== IComponent_1.ESplineType
            .ContinuesVariableSpeedMovement) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39,
            "[SceneItemSplineMoveTask.InitSplineData] SplineComp配置类型不是Patrol或ContinuesVariableSpeedMovement",
            ["EntityId", this.EntityHandle.Id], ["SplineId", this.SplineId]), !1;
        this.SplineData = t, this.SplineComp = ModelManager_1.ModelManager.GameSplineModel
            .LoadAndGetSplineComponent(this.SplineId, this.EntityHandle.PbDataId);
        t = ModelManager_1.ModelManager.GameSplineModel.GetSplineActorBySplineId(this.SplineId);
        return t?.IsValid() ? (e = Vector_1.Vector.Create(e.Transform?.Pos.X ?? 0, e.Transform?.Pos.Y ?? 0, e
            .Transform?.Pos.Z ?? 0), t.D_K2_SetActorLocation(e.ToUeVector(), !1, void 0, !1), !0) : (Log_1
            .Log.CheckError() && Log_1.Log.Error("SceneItem", 39,
                "[SceneItemSplineMoveTask.InitSplineData] 获取的spline actor非法", ["EntityId", this.EntityHandle
                    .Id
                ], ["SplineId", this.SplineId]), !1)
    }
    pi1() {
        var e;
        return !!this.SplineComp && (this.ui1 || (this.ui1 = {}), void 0 === this.ui1.DistanceAloneSpline ||
            this.ui1.CurPos ? this.ui1.CurPos && void 0 === this.ui1.DistanceAloneSpline ? (e = this
                .SplineComp.D_FindInputKeyClosestToWorldLocation(this.ui1.CurPos.ToUeVector()), this.ui1
                .DistanceAloneSpline = this.SplineComp.GetDistanceAlongSplineAtSplineInputKey(e)) : (this
                .ui1.DistanceAloneSpline = 0, this.ui1.CurPos = Vector_1.Vector.Create(this.SplineComp
                    .D_GetLocationAtDistanceAlongSpline(0, 1))) : this.ui1.CurPos = Vector_1.Vector.Create(
                this.SplineComp.D_GetLocationAtDistanceAlongSpline(this.ui1.DistanceAloneSpline, 1)), !0)
    }
    yi1() {
        if (!(2 <= this.aYu))
            if (this.aYu = 2, this.EntityHandle?.Valid) {
                const n = this.EntityHandle.Entity.GetComponent(142);
                if (n?.Valid) {
                    if (this.ICl) {
                        this.enh = new Map, this.TCl = new Map;
                        for (const o of this.ICl) {
                            var e;
                            this.TCl.has(o) || (e = ResourceSystem_1.ResourceSystem.LoadAsync(o, UE.CurveFloat,
                                    e => {
                                        this.TCl?.set(o, e), this.enh?.delete(o), this.Mk1()
                                    })) === ResourceSystem_1.ResourceSystem.InvalidId || this.TCl?.has(o) ||
                                this.enh.set(o, e)
                        }
                    }
                    if (this.mi1) {
                        var t = this.SplineData?.Type === IComponent_1.ESplineType.Patrol ? this.SplineData
                            .Points[0].MoveSpeed : 0;
                        if (t <= 0) this.yk1 = !0;
                        else {
                            var i = Vector_1.Vector.Create(this.SplineComp.D_GetLocationAtSplinePoint(0, 1)),
                                s = Vector_1.Vector.Create(this.EntityHandle.Entity.GetComponent(1)
                                    .ActorLocationProxy),
                                s = Vector_1.Vector.Dist(i, s);
                            const h = () => {
                                n.RemoveStopMoveCallback(h), this.yk1 = !0, TimerSystem_1.TimerSystem.Next(
                                () => {
                                    this.Mk1()
                                })
                            };
                            n.AddStopMoveCallback(h), n.AddMoveTarget(new SceneItemMoveComponent_1.MoveTarget(i,
                                s / t))
                        }
                    } else this.yk1 = !0;
                    this.Sk1 = !0, this.Mk1()
                } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 39,
                    "[SceneItemSplineMoveTask.LoadAssetAndStartMove] 实体SceneItemMoveComponent not valid", [
                        "EntityId", this.EntityHandle.Id
                    ]), this.EndTask(!1)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39,
                "[SceneItemSplineMoveTask.LoadAssetAndStartMove 实体不存在"), this.EndTask(!1)
    }
    Mk1() {
        !this.Sk1 || !this.yk1 || this.enh && 0 < this.enh.size || this.TCl?.size !== this.ICl?.size || (this
            .Sk1 = !1, this.Mi1())
    }
    Mi1() {
        var e, t;
        4 <= this.aYu || (this.aYu = 4, (e = this.EntityHandle.Entity.GetComponent(142))
            ?.Valid ? (t = this.Ei1(this.SplineComp, this.ci1, this.ui1)) ? (e.IsMoving && e.StopMove(), e
                .ClearOnArrivePointCallbacks(), e.AddOnArrivePointCallback(this.$d_), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("SceneItem", 39,
                    "[SceneItemSplineMoveTask.StartMoveWithSpline] 样条移动开始", ["EntityId", this.EntityHandle
                        .Id
                    ], ["PbDataId]", this.EntityHandle.PbDataId], ["MoveParam", t]), e
                .StartSplineMoveAtConstantTimeImplement(t, void 0, this.JHr) ? this.Si1() : (Log_1.Log
                    .CheckError() && Log_1.Log.Error("SceneItem", 39,
                        "[SceneItemSplineMoveTask.StartMoveWithSpline] 样条移动开始失败", ["EntityId", this
                            .EntityHandle.Id
                        ], ["PbDataId]", this.EntityHandle.PbDataId], ["MoveParam", t]), this.EndTask(!1))
                ) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 39,
                "[SceneItemSplineMoveTask.StartMoveWithSpline] 创建SplineMoveParam失败", ["EntityId", this
                    .EntityHandle.Id
                ]), this.EndTask(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 31,
                "[SceneItemSplineMoveTask.StartMoveWithSpline] 实体SceneItemMoveComponent not valid", [
                    "EntityId", this.EntityHandle.Id
                ]), this.EndTask(!1)))
    }
    Ei1(e, t, i) {
        var s;
        if (e?.IsValid()) return s = new SceneItemMoveComponent_1.SceneItemSplineMoveAtConstantTimeParam(e),
            SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
            .ParseGeneralConfigAndRuntimeDataToSplineMoveParam(e, t, i, this.TCl, s) ? s : void 0
    }
    vi1() {
        if (this.ICl ? this.ICl.clear() : this.ICl = new Set, this.ci1?.GlobalConfig) 1 === this.ci1
            .GlobalConfig.Type && this.ci1.GlobalConfig.TimeDisCurve && this.ICl.add(this.ci1.GlobalConfig
                .TimeDisCurve);
        else if (this.ci1?.PointConfigs)
            for (const e of this.ci1.PointConfigs) 1 === e.Type && e.TimeDisCurve && this.ICl.add(e
                .TimeDisCurve);
        return !0
    }
    vF0(e, t) {
        for (const i of e) i?.Action && ControllerHolder_1.ControllerHolder.LevelGeneralController
            .CheckConditionNew(i.Condition, void 0, t) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "SceneItem", 39,
                    "[SceneItemSplineMoveTask.HandleSplinePointConditionActions] 满足条件，晚一帧执行样条点条件行为组", [
                        "EntityId", this.EntityHandle.Id
                    ], ["SplineId", this.SplineId], ["Action", i.Action], ["Context", t]), TimerSystem_1
                .TimerSystem.Next(() => {
                    6 <= this.aYu || ControllerHolder_1.ControllerHolder.LevelGeneralController
                        .ExecuteActionsNew(i.Action, t)
                }))
    }
}
exports.SceneItemSplineMoveTask = SceneItemSplineMoveTask;
//# sourceMappingURL=SceneItemSplineMoveTask.js.map
