"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotVillageInfr = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotVillageInfr extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.VillageInfrVillageDataUpdate, EventDefine_1.EEventName
            .VillageInfrActivityTaskDataUpdate, EventDefine_1.EEventName.VillageInfrScoreRewardDataUpdate
        ]
    }
    OnCheck() {
        var e = ModelManager_1.ModelManager.VillageInfrModel;
        return e.HasTreeCanLevelUp() || e.GetCanVillageLevelUp() || e.HasScoreReward() || e.GetTaskRedDot()
    }
}
exports.RedDotVillageInfr = RedDotVillageInfr;
//# sourceMappingURL=RedDotVillageInfr.js.map
