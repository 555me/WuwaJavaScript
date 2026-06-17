"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventTriggerDeadEyeMode = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventTriggerDeadEyeMode extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, r, o) {
        var t;
        e ? (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity) ? t.Entity.GetComponent(246)
            ?.IsDriver ? 5 === r.Type && r.TriggerEntityId ? (t = EntitySystem_1.EntitySystem.Get(r
                .TriggerEntityId)) ? (r = t.GetComponent(0), ControllerHolder_1.ControllerHolder
                .DeadEyeModeController.EnterDeadEyeJumpPlatform(e, r.GetCreatureDataId())) : Log_1.Log
            .CheckError() && Log_1.Log.Error("LevelEvent", 18, "执行行为LevelEventTriggerDeadEyeMode失败，触发器实体不存在") :
            Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                "执行行为LevelEventTriggerDeadEyeMode失败，上下文参数不对") : Log_1.Log.CheckError() && Log_1.Log.Error(
                "LevelEvent", 18, "执行行为LevelEventTriggerDeadEyeMode失败，不在驾驶状态") : Log_1.Log.CheckError() && Log_1
            .Log.Error("LevelEvent", 18, "执行行为LevelEventTriggerDeadEyeMode失败，CurrentEntity为空") : Log_1.Log
            .CheckError() && Log_1.Log.Error("LevelEvent", 18, "执行行为LevelEventTriggerDeadEyeMode失败，参数错误")
    }
}
exports.LevelEventTriggerDeadEyeMode = LevelEventTriggerDeadEyeMode;
//# sourceMappingURL=LevelEventTriggerDeadEyeMode.js.map
