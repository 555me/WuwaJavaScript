"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventEnableAi = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventEnableAi extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, l) {
        var n = e;
        if (n)
            if (n.EntityIds)
                for (const o of n.EntityIds) {
                    var a = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(o);
                    a ? (a = a.Entity.GetComponent(50)) && a.Valid ? a.StopMove(!n.IsEnable,
                        "LevelEventEnableAi.ExecuteNew") : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "LevelEvent", 18, "LevelEventEnableAi行为执行时,实体不存在CharacterMoveComponent", ["实体Id", o]
                        ) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                        "LevelEventEnableAi行为执行时找不到实体", ["实体Id", o])
                } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                    "LevelEventEnableAi行为执行失败：配置的实体Id列表为空"), this.FinishExecute(!1);
            else this.FinishExecute(!1)
    }
}
exports.LevelEventEnableAi = LevelEventEnableAi;
//# sourceMappingURL=LevelEventEnableAi.js.map
