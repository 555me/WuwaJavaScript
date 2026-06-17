"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventHonamiStoryInteractPickUp = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventHonamiStoryInteractPickUp extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, t) {
        var o, n;
        t ? (t = EntitySystem_1.EntitySystem.Get(t.EntityId)) ? (o = t.CheckGetComponent(0))
            .HonamiStoryItemInfo ? ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(2) && !
            ModelManager_1.ModelManager.HonamiStoryModel.IsPickUpViewOpened() && ((n = t.CheckGetComponent(
                213)) && n.SetInteractionState(!1, "HonamiStoryPickUp"), n = ModelManager_1.ModelManager
                .HonamiStoryModel.CreateHonamiStoryItemData(o.HonamiStoryItemInfo), ModelManager_1.ModelManager
                .HonamiStoryModel.TryPickUp(n, t)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 58,
                "[LevelEventHonamiStoryInteractPickUp] 非HonamiStoryItem") : Log_1.Log.CheckError() && Log_1.Log
            .Error("LevelEvent", 58, "[LevelEventHonamiStoryInteractPickUp] 实体不存在") : Log_1.Log.CheckError() &&
            Log_1.Log.Error("LevelEvent", 58, "[LevelEventHonamiStoryInteractPickUp] 上下文不存在")
    }
}
exports.LevelEventHonamiStoryInteractPickUp = LevelEventHonamiStoryInteractPickUp;
//# sourceMappingURL=LevelEventHonamiStoryInteractPickUp.js.map
