"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventForceLockOnSpecialTagTarget = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Global_1 = require("../../Global"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    BaseLockOnComponent_1 = require("../../NewWorld/Character/Common/Component/LockOn/BaseLockOnComponent"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventForceLockOnSpecialTagTarget extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, o) {
        var a, n, r;
        e && (e.EntityId || Log_1.Log.CheckError() && Log_1.Log.Error("Level", 22,
                "LevelEventForceLockOnSpecialTagTarget 事件EntityId为空"), (a = Global_1.Global.BaseCharacter
                .CharacterActorComponent.Entity.GetComponent(36))
            ?.Valid ? (n = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.EntityId), (r =
                    new BaseLockOnComponent_1.LockOnInfo)
                .EntityHandle = n, a.ForceLookAt(r, e.IsLocked)) : Log_1.Log.CheckError() && Log_1.Log
            .Error("Level", 22, "LevelEventForceLockOnSpecialTagTarget 获取不到玩家lockon组件"))
    }
}
exports.LevelEventForceLockOnSpecialTagTarget = LevelEventForceLockOnSpecialTagTarget;
//# sourceMappingURL=LevelEventForceLockOnSpecialTagTarget.js.map
