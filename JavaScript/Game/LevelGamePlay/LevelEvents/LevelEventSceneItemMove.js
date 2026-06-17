"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSceneItemMove = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSceneItemMove extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.OPt = void 0, this.CRe = void 0, this.nIn = e => {
            this.CRe?.RemoveStopMoveCallbackWithEntity(this.nIn), EventSystem_1.EventSystem.HasWithTarget(e,
                    EventDefine_1.EEventName.OnSceneItemMoveBroken, this.nIn) && EventSystem_1.EventSystem
                .RemoveWithTarget(e, EventDefine_1.EEventName.OnSceneItemMoveBroken, this.nIn),
                EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.OnSceneItemMoveBroken,
                    ControllerHolder_1.ControllerHolder.SceneItemMoveController.OnStopCallback) &&
                EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName
                    .OnSceneItemMoveBroken, ControllerHolder_1.ControllerHolder.SceneItemMoveController
                    .OnStopCallback), this.FinishExecute(!0)
        }
    }
    ExecuteInGm(e, t, i) {
        if (e) {
            var s = e,
                n = s.EntityId,
                n = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(n);
            if (n?.Valid) {
                var o = n.Entity?.GetComponent(0);
                if (!o?.IsPlayer()) {
                    o = n.Entity?.GetComponent(1);
                    if (o) {
                        var r = Vector_1.Vector.Create();
                        switch (s.MoveConfig.Type) {
                            case IAction_1.EMoveSceneItemType.MoveToPoint:
                                r.FromConfigVector(s.MoveConfig.Point);
                                break;
                            case IAction_1.EMoveSceneItemType.MoveToRelativePosition:
                                var a = ModelManager_1.ModelManager.CreatureModel?.GetEntityData(s.EntityId)
                                    ?.Transform;
                                if (!a) return Log_1.Log.CheckError() && Log_1.Log.Error("Event", 39,
                                        "Entity找不到EntityData配置的Transform", ["PbDataId", s.EntityId]),
                                    void this.FinishExecute(!1);
                                r.FromConfigVector(s.MoveConfig.Point), MathUtils_1.MathUtils.CommonTempRotator
                                    .Set(a.Rot?.Y ?? 0, a.Rot?.Z ?? 0, a.Rot?.X ?? 0), MathUtils_1.MathUtils
                                    .CommonTempRotator.Quaternion(MathUtils_1.MathUtils.CommonTempQuat),
                                    MathUtils_1.MathUtils.CommonTempVector.Set(a.Pos.X ?? 0, a.Pos.Y ?? 0, a.Pos
                                        .Z ?? 0), MathUtils_1.MathUtils.CommonTempQuat.RotateVector(r, r),
                                    MathUtils_1.MathUtils.CommonTempVector.Addition(r, r);
                                break;
                            case IAction_1.EMoveSceneItemType.MoveToEntity:
                                var a = s.MoveConfig.EntityId,
                                    _ = ModelManager_1.ModelManager.CreatureModel.GetEntityData(a)
                                    ?.Transform;
                                if (!_) return Log_1.Log.CheckError() && Log_1.Log.Error("Event", 48,
                                        "找不到EntityData配置的Transform", ["PbDataId", a]), void this
                                    .FinishExecute(!1);
                                r.FromConfigVector(_.Pos);
                                break;
                            case IAction_1.EMoveSceneItemType.CycleMoveToPoints:
                                return void this.ExecuteNew(e, t)
                        }
                        o.SetActorLocation(r.ToUeVector(), "LevelEventSceneItemMove:Gm推进", !1)
                    }
                }
            }
            this.FinishExecute(!0)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 39, "[LevelEventCharacterMove] 参数不合法"),
            this.FinishExecute(!1)
    }
    ExecuteNew(e, t) {
        e ? (this.OPt = e, this.CreateWaitEntityTask(this.OPt.EntityId)) : (Log_1.Log.CheckError() && Log_1.Log
            .Error("Event", 33, "参数配置错误"), this.FinishExecute(!1))
    }
    ExecuteWhenEntitiesReady() {
        if (this.OPt) {
            var e = this.OPt.EntityId,
                t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
            if (t?.Valid) {
                var i = t.Entity.GetComponent(142);
                switch (this.CRe = i, this.OPt.MoveConfig.Type) {
                    case IAction_1.EMoveSceneItemType.MoveToPoint:
                        this.sIn(this.OPt, t);
                        break;
                    case IAction_1.EMoveSceneItemType.MoveToRelativePosition:
                        this.k4l(this.OPt, t);
                        break;
                    case IAction_1.EMoveSceneItemType.CycleMoveToPoints:
                        this.aIn(this.OPt, t);
                        break;
                    case IAction_1.EMoveSceneItemType.MoveToEntity:
                        this.Yhf(this.OPt, t)
                }
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 33, "实体不合法", ["entityId", e]), this
                .FinishExecute(!1)
        }
    }
    sIn(e, t) {
        var i = e.MoveConfig;
        i && this.zhf(e, i.Point, i.MoveMotion, t)
    }
    k4l(e, t) {
        var i, s, n = e.MoveConfig;
        n && ((s = ModelManager_1.ModelManager.CreatureModel?.GetEntityData(e.EntityId)
            ?.Transform) ? (i = Transform_1.Transform.Create(), MathUtils_1.MathUtils.CommonTempVector
            .Set(s.Pos.X ?? 0, s.Pos.Y ?? 0, s.Pos.Z ?? 0), i.SetLocation(MathUtils_1.MathUtils
                .CommonTempVector), MathUtils_1.MathUtils.CommonTempRotator.Set(s.Rot?.Y ?? 0, s.Rot
                ?.Z ?? 0, s.Rot?.X ?? 0), i.SetRotation(MathUtils_1.MathUtils.CommonTempRotator
                .Quaternion()), MathUtils_1.MathUtils.CommonTempVector.Set(s.Scale?.X ?? 1, s.Scale
                ?.Y ?? 1, s.Scale?.Z ?? 1), i.SetScale3D(MathUtils_1.MathUtils.CommonTempVector), s =
            Vector_1.Vector.Create(), MathUtils_1.MathUtils.CommonTempVector.Set(n.Point.X ?? 0, n.Point
                .Y ?? 0, n.Point.Z ?? 0), i.TransformPositionNoScale(MathUtils_1.MathUtils
                .CommonTempVector, s), this.zhf(e, s, n.MoveMotion, t)) : (Log_1.Log.CheckError() &&
            Log_1.Log.Error("Event", 39, "Entity找不到EntityData配置的Transform", ["PbDataId", e.EntityId]),
            this.FinishExecute(!1)))
    }
    aIn(e, t) {
        var i = e.MoveConfig;
        i && (this.CRe?.Valid ? (e.StopBeforeMove && this.CRe.StopMove(), ControllerHolder_1.ControllerHolder
            .SceneItemMoveController.AddSceneItemMove(t.Entity, i.Points, i.IsLoop ?? !1, i.MoveMotion,
                i.StopTime), this.IsAsync ? this.FinishExecute(!0) : (EventSystem_1.EventSystem
                .AddWithTarget(t.Entity, EventDefine_1.EEventName.OnSceneItemMoveBroken, this.nIn), this
                .CRe.ClearStopMoveCallbacksWithEntity(), this.CRe.AddStopMoveCallbackWithEntity(this
                    .nIn))) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 31,
            "Entity找不到SceneItemMoveComponent", ["entityId", e.EntityId]), this.FinishExecute(!1)))
    }
    Yhf(e, t) {
        var i, s, n = e.MoveConfig;
        n && (i = n.EntityId, (s = ModelManager_1.ModelManager.CreatureModel.GetEntityData(i)
            ?.Transform) ? this.zhf(e, s.Pos, n.MoveMotion, t) : (Log_1.Log.CheckError() && Log_1.Log
            .Error("Event", 48, "找不到EntityData配置的Transform", ["PbDataId", i]), this.FinishExecute(!1)))
    }
    zhf(e, t, i, s) {
        this.CRe?.Valid ? (e.StopBeforeMove && this.CRe.StopMove(), t = [Vector_1.Vector.Create(s.Entity
            .GetComponent(1)
            .ActorLocationProxy), t], i = i ?? {
            Type: IAction_1.EMoveMotion.UniformMotion,
            Time: 0
        }, ControllerHolder_1.ControllerHolder.SceneItemMoveController.AddSceneItemMove(s.Entity, t, !1,
            i, 0), this.IsAsync ? this.FinishExecute(!0) : (EventSystem_1.EventSystem.AddWithTarget(s
                .Entity, EventDefine_1.EEventName.OnSceneItemMoveBroken, this.nIn), this.CRe
            .ClearStopMoveCallbacksWithEntity(), this.CRe.AddStopMoveCallbackWithEntity(this.nIn))) : (Log_1
            .Log.CheckError() && Log_1.Log.Error("Event", 31, "Entity找不到SceneItemMoveComponent", [
                "entityId", e.EntityId
            ]), this.FinishExecute(!1))
    }
    OnReset() {
        this.CRe = void 0, this.OPt = void 0
    }
}
exports.LevelEventSceneItemMove = LevelEventSceneItemMove;
//# sourceMappingURL=LevelEventSceneItemMove.js.map
