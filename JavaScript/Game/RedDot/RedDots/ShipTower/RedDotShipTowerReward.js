"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotShipTowerReward = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotShipTowerReward extends RedDotBase_1.RedDotBase {
    OnGetParentName() {
        return "ShipTower"
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.RedDotUpdateShipTowerReward]
    }
    OnCheck() {
        var e = ModelManager_1.ModelManager.ShipTowerModel.IsCanReceiveAward();
        return e ? ModelManager_1.ModelManager.AdventureGuideModel?.ReportPeriodicActivityRewardAppear(27) :
            ModelManager_1.ModelManager.AdventureGuideModel?.ReportPeriodicActivityRewardClear(27), e
    }
}
exports.RedDotShipTowerReward = RedDotShipTowerReward;
//# sourceMappingURL=RedDotShipTowerReward.js.map
