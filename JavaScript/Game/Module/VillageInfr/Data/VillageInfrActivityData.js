"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrActivityData = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ActivityData_1 = require("../../Activity/ActivityData");
class VillageInfrActivityData extends ActivityData_1.ActivityBaseData {
    OnInit(e) {}
    PhraseEx(e) {}
    GetExDataRedPointShowState() {
        return this.CheckRedDot()
    }
    CheckRedDot() {
        var e;
        return !!this.IsUnLock() && ((e = ModelManager_1.ModelManager.VillageInfrModel)
            .HasTreeCanLevelUp() || e.GetCanVillageLevelUp() || e.HasScoreReward() || e.GetTaskRedDot())
    }
    GetExDataFinishShowState() {
        const t = ModelManager_1.ModelManager.VillageInfrModel;
        var e = ConfigManager_1.ConfigManager.VillageInfrConfig;
        return !t.GetAllTreeData()
            .some(e => e.Status !== Protocol_1.Aki.Protocol.d8C.Proto_InfrV2StatusComplete) && !(t
                .GetVillageLevel() < e.GetInfrMaxLevel() || e.GetScoreReward()
                .some(e => !t.IsScoreRewardReceived(e.Id)) || t.GetActivityTaskDataList()
                .some(e => e.Status !== Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken))
    }
    GetExternalButtonRedPointName() {
        return "VillageInfr"
    }
}
exports.VillageInfrActivityData = VillageInfrActivityData;
//# sourceMappingURL=VillageInfrActivityData.js.map
