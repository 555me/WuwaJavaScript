"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotVillageInfrTask = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotVillageInfrTask extends RedDotBase_1.RedDotBase {
    OnGetParentName() {
        return "VillageInfr"
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.VillageInfrActivityTaskDataUpdate, EventDefine_1.EEventName
            .VillageInfrScoreRewardDataUpdate
        ]
    }
    OnCheck() {
        return ModelManager_1.ModelManager.VillageInfrModel.GetTaskRedDot() || ModelManager_1.ModelManager
            .VillageInfrModel.HasScoreReward()
    }
}
exports.RedDotVillageInfrTask = RedDotVillageInfrTask;
//# sourceMappingURL=RedDotVillageInfrTask.js.map
