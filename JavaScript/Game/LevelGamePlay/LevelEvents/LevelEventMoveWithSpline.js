"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventMoveWithSpline = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGameplayActionsDefine_1 = require("../LevelGameplayActionsDefine"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    CharacterSplineMoveTask_1 = require("../SplineMoveTask/CharacterSplineMoveTask"),
    SceneItemSplineMoveTaskUtils_1 = require("../SplineMoveTask/SceneItemSplineMoveTaskUtils");
class LevelEventMoveWithSpline extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.sDe = void 0, this.E0 = 0, this.gLe = void 0, this.YLe = !1, this.wDe = 0,
            this.UCl = e => {
                this.IsAsync || this.FinishExecute(!0)
            }, this.DCl = e => {
                this.IsAsync || this.FinishExecute(e)
            }, this.cwl = e => {
                this.IsAsync || this.FinishExecute(e)
            }, this.zpe = (e, t) => {
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 42,
                    "[LevelEventMoveWithSpline]检测到移动实体被销毁，直接设置节点执行成功"), this.FinishExecute(!0)
            }
    }
    ExecuteInGm(e, t) {
        this.FinishExecute(!0)
    }
    ExecuteNew(e, t) {
        if (e) {
            switch (this.gLe = e, this.gLe.MoveTarget.Type) {
                case "Entity":
                    this.YLe = !1, this.E0 = this.gLe.MoveTarget.EntityId;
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
        var e, t, i, n, o;
        this.YLe ? this.sDe = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity : this.sDe =
            ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.E0), this.sDe && !EventSystem_1
            .EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.RemoveEntity, this.zpe) &&
            EventSystem_1.EventSystem.AddWithTarget(this.sDe, EventDefine_1.EEventName.RemoveEntity, this.zpe),
            this.sDe?.IsInit ? (e = this.gLe.SplineEntityId, (i = ModelManager_1.ModelManager.CreatureModel
                .GetCompleteEntityData(e)) ? (t = (0, IComponent_1.getComponent)(i.ComponentsData,
                "SplineComponent")) ? (i = Vector_1.Vector.Create(i.Transform?.Pos.X ?? 0, i.Transform?.Pos
                    .Y ?? 0, i.Transform?.Pos.Z ?? 0), t.Option.Type !== IComponent_1.ESplineType.Patrol &&
                t.Option.Type !== IComponent_1.ESplineType.ContinuesVariableSpeedMovement ? (Log_1.Log
                    .CheckError() && Log_1.Log.Error("Level", 31,
                        "[LevelEventMoveWithSpline.ExecuteWhenEntitiesReady] SplineComponent配置类型不是patrol或ContinuesVariableSpeedMovement",
                        ["SplineEntityId", e]), this.FinishExecute(!1)) : (this.wDe = this.sDe.Entity
                    .GetComponent(0)
                    .GetPbDataId(), n = ModelManager_1.ModelManager.GameSplineModel
                    .LoadAndGetSplineComponent(e, this.wDe), (o = ModelManager_1.ModelManager
                        .GameSplineModel.GetSplineActorBySplineId(e))
                    ?.IsValid() ? (o.D_K2_SetActorLocation(i.ToUeVector(), !1, void 0, !1), this.NDe(n, t
                        .Option)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 31,
                        "[LevelEventMoveWithSpline.ExecuteWhenEntitiesReady] 获取的spline actor非法", [
                            "SplineEntityId", e
                        ]), this.FinishExecute(!1)))) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level",
                31, "[LevelEventMoveWithSpline.ExecuteWhenEntitiesReady] 无法找到SplineComponent配置", [
                    "SplineEntityId", e
                ]), this.FinishExecute(!1)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 31,
                "[LevelEventMoveWithSpline.ExecuteWhenEntitiesReady] 无法找到Spline Entity", [
                    "SplineEntityId", e
                ]), this.FinishExecute(!1))) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 7,
                "[MoveWithSpline]实体无效", ["PbDataId", this.E0]), this.FinishExecute(!0))
    }
    NDe(t, e) {
        var i = t.GetNumberOfSplinePoints(),
            n = this.gLe.StartPointIndex ? MathUtils_1.MathUtils.Clamp(this.gLe.StartPointIndex, 0, i - 1) : 0,
            o = this.gLe.EndPointIndex ? MathUtils_1.MathUtils.Clamp(this.gLe.EndPointIndex, 0, i - 1) : i - 1,
            s = [];
        for (let e = n; e <= o; ++e) s.push(Vector_1.Vector.Create(t.D_GetLocationAtSplinePoint(e, 1)));
        this.gLe.IsForceToFirstPoint && (i = s[0], n = t.GetRotationAtSplinePoint(n, 1), i = {
                    TelePortConfig: {
                        TargetPos: {
                            X: i.X,
                            Y: i.Y,
                            Z: i.Z,
                            A: n.Yaw
                        },
                        Type: IAction_1.ETeleportType.FixedPos
                    }
                }, (n = new LevelGameplayActionsDefine_1.CommonActionInfo)
                .Name = "SetPlayerPos", n.Params = i, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Level", 31,
                "[LevelEventMoveWithSpline.SetMoveAction] SetPlayerPos已为服务端行为，无法执行", ["ActionInfo", n]), this
            .YLe && (this.sDe.Entity.GetComponent(3)
                .ClearInput(), (i = this.sDe.Entity.GetComponent(69))
                .ClearMoveVectorCache(), i.SetActive(!1), n = this.sDe.Entity.GetComponent(45)) && n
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
                var n = SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
                    .CreateDefaultGeneralConfig();
                SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils.ParseSplineDataToGeneralConfig(
                    t, n), n.IsLookDir = this.gLe?.IsLookDir ?? !1, n.SplineMoveRange = {
                    Type: 0,
                    StartIndex: this.gLe?.StartPointIndex ?? -1,
                    EndIndex: this.gLe?.EndPointIndex ?? -1
                }, i.StartSplineMoveTask({
                    SplineId: this.gLe.SplineEntityId,
                    SplineMoveConfig: n,
                    Callback: this.IsAsync ? void 0 : this.DCl,
                    Context: this.BaseContext,
                    EnableSplineMoveSync: !1,
                    EnableMovementSync: !this.IsAsync,
                    SplineMoveRuntimeData: {},
                    NeedMoveToStartPoint: t.Type === IComponent_1.ESplineType.Patrol
                }), this.IsAsync && this.FinishExecute(!0);
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39,
                        "[LevelEventMoveWithSpline.SceneItemMoveAlongPath] 场景物件样条移动暂不支持该样条类型"), this
                    .FinishExecute(!1)
        } else this.FinishExecute(!1)
    }
    CharacterMoveAlongPath(e, t) {
        this.sDe?.Valid ? t?.Type !== IComponent_1.ESplineType.Patrol && t?.Type !== IComponent_1.ESplineType
            .ContinuesVariableSpeedMovement ? (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39,
                    "[LevelEventMoveWithSpline.CharacterMoveAlongPath] 角色样条移动暂不支持该样条类型"), this.FinishExecute(!
                1)) : t?.Type !== IComponent_1.ESplineType.ContinuesVariableSpeedMovement || "Entity" === this
            .gLe?.MoveTarget.Type && this.gLe?.MoveTarget.MoveDriveMode?.Type === IAction_1.ESplineMoveDriveMode
            .PositionDriven ? (ControllerHolder_1.ControllerHolder.SplineMoveTaskController
                .GetEntityCurSplineMoveTask(this.sDe.Id) && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level",
                        39, "CharacterMoveComponent 样条移动任务未结束时开始新任务，清理旧任务", ["EntityId", this.sDe.Id]),
                    ControllerHolder_1.ControllerHolder.SplineMoveTaskController.EndEntityTasks(this.sDe.Id)),
                CharacterSplineMoveTask_1.CharacterSplineMoveTask.Create(this.sDe, {
                    Spline: e,
                    SplineData: t,
                    EventParam: this.gLe,
                    NoSyncPoint: this.IsAsync,
                    Callback: this.IsAsync ? void 0 : this.UCl
                })
                .StartTask(), this.IsAsync && this.FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log
                .Error("Level", 50,
                    "[LevelEventMoveWithSpline.CharacterMoveAlongPath] 尝试使用变速样条移动角色，但移动驱动模式不为位置驱动"), this
                .FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39,
                "[LevelEventMoveWithSpline.CharacterMoveAlongPath] EntityHandle非Valid"), this.FinishExecute(
                !1))
    }
    VehicleMoveAlongPath(e, t) {
        var i = this.gLe?.SplineEntityId,
            n = this.sDe?.Entity;
        i && (n = n && n.GetComponent(253)) ? (n.MoveAlongPath({
            SplineId: i,
            ForceToFirstPoint: !!this.gLe?.IsForceToFirstPoint,
            StartFromNearest: !0,
            OnMoveEndHandle: this.IsAsync ? void 0 : this.cwl
        }), this.IsAsync && this.FinishExecute(!0)) : this.FinishExecute(!1)
    }
    OnReset() {
        this.gLe && (this.gLe = void 0)
    }
    OnFinish() {
        this.sDe && EventSystem_1.EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.RemoveEntity,
            this.zpe) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName
            .RemoveEntity, this.zpe);
        var e = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataIdByPbDataId(this.E0);
        !this.YLe && e && ControllerHolder_1.ControllerHolder.QuestNewController.RequestQuestNpcMoveOver(e)
    }
}
exports.LevelEventMoveWithSpline = LevelEventMoveWithSpline;
//# sourceMappingURL=LevelEventMoveWithSpline.js.map
