"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowMoveWithSpline = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LevelGameplayActionsDefine_1 = require("../../LevelGamePlay/LevelGameplayActionsDefine"),
    CharacterSplineMoveTask_1 = require("../../LevelGamePlay/SplineMoveTask/CharacterSplineMoveTask"),
    SceneItemSplineMoveTaskUtils_1 = require("../../LevelGamePlay/SplineMoveTask/SceneItemSplineMoveTaskUtils"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowMoveWithSpline extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.sDe = void 0, this.OPt = void 0, this.CXd = !1, this.E0 = 0, this.YLe = !1,
            this.wDe = 0, this.UCl = e => {
                this.CXd || this.FinishExecute(!0)
            }, this.DCl = e => {
                this.CXd || this.FinishExecute(e)
            }, this.cwl = e => {
                this.CXd || this.FinishExecute(e)
            }, this.zpe = (e, t) => {
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 42,
                    "[LevelEventMoveWithSpline]检测到移动实体被销毁，直接设置节点执行成功"), this.FinishExecute(!0)
            }
    }
    Init(e, t) {
        return this.OPt = e, this.CXd = t, this
    }
    OnExecute() {
        if (this.OPt) {
            switch (this.OPt.MoveTarget.Type) {
                case "Entity":
                    this.YLe = !1, this.E0 = this.OPt.MoveTarget.EntityId;
                    break;
                case "Player":
                    return this.YLe = !0, void this.ExecuteWhenEntitiesReady()
            }
            this.E0 ? this.CreateWaitEntityTask(this.E0) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                    "LevelEvent", 7, "[MoveWithSpline]配置的目标Id无效", ["PbDataId", this.E0]), this
                .FinishExecute(!1))
        } else this.FinishExecute(!1)
    }
    ExecuteWhenEntitiesReady() {
        var e, t, i, o, n;
        this.YLe ? this.sDe = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity : this.sDe =
            ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.E0), this.sDe && !EventSystem_1
            .EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.RemoveEntity, this.zpe) &&
            EventSystem_1.EventSystem.AddWithTarget(this.sDe, EventDefine_1.EEventName.RemoveEntity, this.zpe),
            this.sDe?.IsInit ? (e = this.sDe.Entity.GetComponent(52), i = this.sDe.Entity.GetComponent(1), e
                ?.IsAiDriver ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 7,
                    "当前实体正在由行为树AI驱动，请检查需求设计是否合理（沿着样条移动）", ["PbDataId", this.E0], ["Name", i.Owner.GetName()]
                    ), this.FinishExecute(!1)) : (e = this.OPt.SplineEntityId, (i = ModelManager_1.ModelManager
                    .CreatureModel.GetCompleteEntityData(e)) ? (t = (0, IComponent_1.getComponent)(i
                    .ComponentsData, "SplineComponent")) ? (i = Vector_1.Vector.Create(i.Transform?.Pos.X ??
                        0, i.Transform?.Pos.Y ?? 0, i.Transform?.Pos.Z ?? 0), t.Option.Type !== IComponent_1
                    .ESplineType.Patrol && t.Option.Type !== IComponent_1.ESplineType
                    .ContinuesVariableSpeedMovement ? (Log_1.Log.CheckError() && Log_1.Log.Error("Level",
                        31,
                        "[LevelEventMoveWithSpline.ExecuteWhenEntitiesReady] SplineComponent配置类型不是patrol或ContinuesVariableSpeedMovement",
                        ["SplineEntityId", e]), this.FinishExecute(!1)) : (this.wDe = this.sDe.Entity
                        .GetComponent(0)
                        .GetPbDataId(), o = ModelManager_1.ModelManager.GameSplineModel
                        .LoadAndGetSplineComponent(e, this.wDe), (n = ModelManager_1.ModelManager
                            .GameSplineModel.GetSplineActorBySplineId(e))
                        ?.IsValid() ? (n.D_K2_SetActorLocation(i.ToUeVector(), !1, void 0, !1), this.NDe(o,
                            t.Option)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 31,
                            "[LevelEventMoveWithSpline.ExecuteWhenEntitiesReady] 获取的spline actor非法", [
                                "SplineEntityId", e
                            ]), this.FinishExecute(!1)))) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "Level", 31,
                    "[LevelEventMoveWithSpline.ExecuteWhenEntitiesReady] 无法找到SplineComponent配置", [
                        "SplineEntityId", e
                    ]), this.FinishExecute(!1)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 31,
                    "[LevelEventMoveWithSpline.ExecuteWhenEntitiesReady] 无法找到Spline Entity", [
                        "SplineEntityId", e
                    ]), this.FinishExecute(!1)))) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 7,
                "[MoveWithSpline]实体无效", ["PbDataId", this.E0]), this.FinishExecute(!1))
    }
    NDe(t, e) {
        var i = t.GetNumberOfSplinePoints(),
            o = this.OPt.StartPointIndex ? MathUtils_1.MathUtils.Clamp(this.OPt.StartPointIndex, 0, i - 1) : 0,
            n = this.OPt.EndPointIndex ? MathUtils_1.MathUtils.Clamp(this.OPt.EndPointIndex, 0, i - 1) : i - 1,
            s = [];
        for (let e = o; e <= n; ++e) s.push(Vector_1.Vector.Create(t.D_GetLocationAtSplinePoint(e, 1)));
        this.OPt.IsForceToFirstPoint && (i = s[0], o = t.GetRotationAtSplinePoint(o, 1), i = {
                    TelePortConfig: {
                        TargetPos: {
                            X: i.X,
                            Y: i.Y,
                            Z: i.Z,
                            A: o.Yaw
                        },
                        Type: IAction_1.ETeleportType.FixedPos
                    }
                }, (o = new LevelGameplayActionsDefine_1.CommonActionInfo)
                .Name = "SetPlayerPos", o.Params = i, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Level", 31,
                "[LevelEventMoveWithSpline.SetMoveAction] SetPlayerPos已为服务端行为，无法执行", ["ActionInfo", o]), this
            .YLe && (this.sDe.Entity.GetComponent(3)
                .ClearInput(), (i = this.sDe.Entity.GetComponent(69))
                .ClearMoveVectorCache(), i.SetActive(!1), o = this.sDe.Entity.GetComponent(45)) && o
            .EndOwnerAndFollowSkills(), this.ODe(t, e)
    }
    ODe(e, t) {
        switch (this.sDe.Entity.GetComponent(0)
            ?.GetEntityType()) {
            case Protocol_1.Aki.Protocol.kks.Proto_SceneItem:
                this.SceneItemMoveAlongPath(e, t);
                break;
            case Protocol_1.Aki.Protocol.kks.HI_:
                this.VehicleMoveAlongPath(e, t);
                break;
            default:
                this.CharacterMoveAlongPath(e, t)
        }
    }
    SceneItemMoveAlongPath(e, t) {
        var i = this.sDe?.Entity?.GetComponent(142);
        if (i) switch (t?.Type) {
            case IComponent_1.ESplineType.Patrol:
            case IComponent_1.ESplineType.ContinuesVariableSpeedMovement:
                var o = SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
                    .CreateDefaultGeneralConfig();
                SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils.ParseSplineDataToGeneralConfig(
                    t, o), o.IsLookDir = this.OPt?.IsLookDir ?? !1, o.SplineMoveRange = {
                    Type: 0,
                    StartIndex: this.OPt?.StartPointIndex ?? -1,
                    EndIndex: this.OPt?.EndPointIndex ?? -1
                }, i.StartSplineMoveTask({
                    SplineId: this.OPt.SplineEntityId,
                    SplineMoveConfig: o,
                    Callback: this.CXd ? void 0 : this.DCl,
                    EnableSplineMoveSync: !1,
                    EnableMovementSync: !this.CXd,
                    SplineMoveRuntimeData: {},
                    NeedMoveToStartPoint: t.Type === IComponent_1.ESplineType.Patrol
                }), this.CXd && this.FinishExecute(!0);
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39,
                        "[LevelEventMoveWithSpline.SceneItemMoveAlongPath] 场景物件样条移动暂不支持该样条类型"), this
                    .FinishExecute(!1)
        } else this.FinishExecute(!1)
    }
    CharacterMoveAlongPath(e, t) {
        this.sDe?.Valid ? t?.Type !== IComponent_1.ESplineType.Patrol ? (Log_1.Log.CheckError() && Log_1.Log
            .Error("Level", 39, "[LevelEventMoveWithSpline.CharacterMoveAlongPath] 角色样条移动暂不支持该样条类型"), this
            .FinishExecute(!1)) : (ControllerHolder_1.ControllerHolder.SplineMoveTaskController
            .GetEntityCurSplineMoveTask(this.sDe.Id) && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level",
                    39, "CharacterMoveComponent 样条移动任务未结束时开始新任务，清理旧任务", ["EntityId", this.sDe.Id]),
                ControllerHolder_1.ControllerHolder.SplineMoveTaskController.EndEntityTasks(this.sDe.Id)),
            CharacterSplineMoveTask_1.CharacterSplineMoveTask.Create(this.sDe, {
                Spline: e,
                SplineData: t,
                EventParam: this.OPt,
                NoSyncPoint: this.CXd,
                Callback: this.CXd ? void 0 : this.UCl
            })
            .StartTask(), this.CXd && this.FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                "Level", 39, "[LevelEventMoveWithSpline.CharacterMoveAlongPath] EntityHandle非Valid"), this
            .FinishExecute(!1))
    }
    VehicleMoveAlongPath(e, t) {
        var i = this.OPt?.SplineEntityId,
            o = this.sDe?.Entity;
        i && (o = o && o.GetComponent(253)) ? (o.MoveAlongPath({
            SplineId: i,
            SimulateRotation: this.OPt?.IsFollowStrictly,
            ForceToFirstPoint: !!this.OPt?.IsForceToFirstPoint,
            StartFromNearest: !0,
            KeepForward: this.OPt?.IsLookDir,
            OnMoveEndHandle: this.CXd ? void 0 : this.cwl
        }), this.CXd && this.FinishExecute(!0)) : this.FinishExecute(!1)
    }
    OnComplete() {
        this.sDe && EventSystem_1.EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.RemoveEntity,
            this.zpe) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName
            .RemoveEntity, this.zpe);
        var e, t = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataIdByPbDataId(this.E0);
        !this.YLe && t && ((e = Protocol_1.Aki.Protocol.f1s.create())
            .F4n = MathUtils_1.MathUtils.NumberToLong(t), Net_1.Net.Call(29589, e, e => {
                e && e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.BEs, 27365)
            }))
    }
    LogExecuteInfo() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "执行行为", ["ActionId", this.ActionId], [
            "ActionName", this.constructor.name
        ], ["EntityId", this.E0], ["SplineEntityId", this.OPt?.SplineEntityId])
    }
}
exports.LevelFlowMoveWithSpline = LevelFlowMoveWithSpline;
//# sourceMappingURL=LevelFlowMoveWithSpline.js.map
