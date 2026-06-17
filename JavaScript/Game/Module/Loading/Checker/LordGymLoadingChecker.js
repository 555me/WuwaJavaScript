"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LordGymLoadingChecker = void 0;
const LordGymEntranceSetAll_1 = require("../../../../Core/Define/ConfigQuery/LordGymEntranceSetAll"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LordGymDefine_1 = require("../../LordGym/LordGymDefine");
class LordGymLoadingChecker {
    CanHandle(e) {
        return 48 === (ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(e))
            ?.InstSubType
    }
    GetLoadingViewName(r) {
        var e = LordGymEntranceSetAll_1.configLordGymEntranceSetAll.GetConfigList()
            ?.find(e => e.DungeonId === r);
        if (e) return e.Id === LordGymDefine_1.THIRD5_VIES_PARAM ? "LordGymThird5LoadingView" : e.Id !==
            LordGymDefine_1.THIRD_VIES_PARAM && ModelManager_1.ModelManager.LordGymModel
            ?.LastChallengeEntryFromGuide ? void 0 : "LordGymLoadingView"
    }
}
exports.LordGymLoadingChecker = LordGymLoadingChecker;
//# sourceMappingURL=LordGymLoadingChecker.js.map
