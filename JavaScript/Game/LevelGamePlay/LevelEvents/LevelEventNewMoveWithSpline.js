"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventNewMoveWithSpline = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine"),
    SceneItemSplineMoveTaskUtils_1 = require("../SplineMoveTask/SceneItemSplineMoveTaskUtils");
class LevelEventNewMoveWithSpline extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, t) {
        LevelGeneralContextDefine_1.GeneralContext.ExtractContext(this.BaseContext ?? t, 16) ? this.fF0(e) :
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 39,
                "[LevelEventNewMoveWithSpline] 新样条运动客户端先行: 非样条点触发（目前仅支持到达样条点触发），跳过客户端先行", ["SplineEntityId", e
                    .SplineEntityId
                ]), this.FinishExecute(!0)
    }
    fF0(e) {
        var t, n, o, i, l;
        "SceneItem" !== e.MoveTarget.Type ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 39,
            "[LevelEventNewMoveWithSpline] 新样条运动客户端先行: 非SceneItem目标，跳过客户端先行", ["SplineEntityId", e
                .SplineEntityId
            ]) : this.IsAsync ? (t = e.MoveTarget, (n = (l = ModelManager_1.ModelManager.CreatureModel
                    ?.GetEntityByPbDataId(t.EntityId))
                ?.Entity?.GetComponent(142))
            ?.Valid ? (o = SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
                .CreateDefaultGeneralConfig(), SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
                .ParseNewMoveWithSplineActionToGeneralConfig(e, o) ? (i = SceneItemSplineMoveTaskUtils_1
                    .SceneItemSplineMoveTaskUtils.CreateDefaultGeneralRuntimeData(), e
                    .IsStartFromCurrentPos && (l = l?.Entity?.GetComponent(1)) && (i.CurPos = Vector_1
                        .Vector.Create(l.ActorLocationProxy), i.CurRot = Rotator_1.Rotator.Create(l
                            .ActorRotationProxy)), n.GetCurSplineMoveTask() ? (Log_1.Log.CheckInfo() &&
                        Log_1.Log.Info("SceneItem", 39, "[LevelEventNewMoveWithSpline] 样条运动中，客户端先行切轨", [
                            "PbDataId", t.EntityId
                        ], ["SplineEntityId", e.SplineEntityId]), n.SwitchSplineMoveTask({
                            SplineId: e.SplineEntityId,
                            SplineMoveConfig: o,
                            EnableSplineMoveSync: !0,
                            EnableMovementSync: !1,
                            NeedMoveToStartPoint: !1,
                            SplineMoveRuntimeData: i,
                            Context: this.BaseContext
                        })) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
                        "[LevelEventNewMoveWithSpline] 未在样条运动中，客户端先行启动新样条", ["PbDataId", t.EntityId], [
                            "SplineEntityId", e.SplineEntityId
                        ]), n.StartSplineMoveTask({
                        SplineId: e.SplineEntityId,
                        SplineMoveConfig: o,
                        EnableSplineMoveSync: !0,
                        EnableMovementSync: !1,
                        NeedMoveToStartPoint: !1,
                        SplineMoveRuntimeData: i,
                        Context: this.BaseContext
                    }))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 39,
                    "[LevelEventNewMoveWithSpline] 解析新样条配置失败，跳过客户端先行", ["PbDataId", t.EntityId], [
                        "SplineEntityId", e.SplineEntityId
                    ])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 39,
                "[LevelEventNewMoveWithSpline] SceneItemMoveComponent无效，跳过客户端先行移动", ["PbDataId", t.EntityId]
                )) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 39,
            "[LevelEventNewMoveWithSpline] 新样条运动客户端先行: 不支持同步行为，跳过客户端先行", ["SplineEntityId", e
                .SplineEntityId])
    }
}
exports.LevelEventNewMoveWithSpline = LevelEventNewMoveWithSpline;
//# sourceMappingURL=LevelEventNewMoveWithSpline.js.map
