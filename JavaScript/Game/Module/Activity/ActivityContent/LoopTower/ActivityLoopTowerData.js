"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityLoopTowerData = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    TowerData_1 = require("../../../TowerDetailUi/TowerData"),
    ActivityData_1 = require("../../ActivityData");
class ActivityLoopTowerData extends ActivityData_1.ActivityBaseData {
    GetExDataRedPointShowState() {
        return -1 !== ModelManager_1.ModelManager.TowerModel.CurrentSeason && (ModelManager_1.ModelManager
            .TowerModel.GetLoopTowerIsClickSeason() < ModelManager_1.ModelManager.TowerModel
            .CurrentSeason || ModelManager_1.ModelManager.TowerModel.CanGetRewardByDifficulties(TowerData_1
                .VARIATION_RISK_DIFFICULTY) || !ModelManager_1.ModelManager.TowerModel
            .GetLoopTowerIsClickShop())
    }
    GetExDataFinishShowState() {
        return ModelManager_1.ModelManager.TowerModel.CurrentSeason === ModelManager_1.ModelManager.TowerModel
            .DataSeason && ModelManager_1.ModelManager.TowerModel.IsRewardAllFinished(TowerData_1
                .VARIATION_RISK_DIFFICULTY)
    }
}
exports.ActivityLoopTowerData = ActivityLoopTowerData;
//# sourceMappingURL=ActivityLoopTowerData.js.map
