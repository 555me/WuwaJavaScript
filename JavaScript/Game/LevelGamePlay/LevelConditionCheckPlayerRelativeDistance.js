"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckPlayerRelativeDistance = void 0;
const Log_1 = require("../../Core/Common/Log"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    ModelManager_1 = require("../Manager/ModelManager"),
    LevelGeneralBase_1 = require("./LevelGeneralBase");
class LevelConditionCheckPlayerRelativeDistance extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(e, o) {
        if (!e) return !1;
        var r = e.TargetEntityId,
            t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(r)
            ?.Entity;
        if (!t || !t.Valid) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 31,
            "LevelConditionCheckPlayerRelativeDistance: 未找到目标实体", ["pbDataId", r]), !1;
        t = t.GetComponent(1);
        if (!t) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 31,
                "LevelConditionCheckPlayerRelativeDistance: 目标实体缺少BaseActorComponent组件", ["pbDataId", r]), !
            1;
        r = Vector_1.Vector.Create(t.ActorLocationProxy), t = ModelManager_1.ModelManager.SceneTeamModel
            ?.GetCurrentEntity?.Entity;
        if (!t) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 31,
            "LevelConditionCheckPlayerRelativeDistance: 未找到当前角色实体"), !1;
        t = t.GetComponent(1);
        if (!t) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 31,
            "LevelConditionCheckPlayerRelativeDistance: 当前角色实体缺少BaseActorComponent组件"), !1;
        var t = Vector_1.Vector.Create(t.ActorLocationProxy),
            n = Vector_1.Vector.Distance(t, r);
        for (const i of e.ValidDistanceRanges) {
            if (i.Min && n < i.Min) return !1;
            if (i.Max && n > i.Max) return !1
        }
        return !0
    }
}
exports.LevelConditionCheckPlayerRelativeDistance = LevelConditionCheckPlayerRelativeDistance;
//# sourceMappingURL=LevelConditionCheckPlayerRelativeDistance.js.map
